import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { readFile, mkdtemp } from "node:fs/promises";
import { loadConfig } from "../src/config.js";
import { toGeminiContents, runChat } from "../src/chat.js";
import { createRoutes } from "../src/routes.js";

/** Tiny fake of the Gemini REST API. `script` is a list of responders, one per call. */
function mockGemini(script) {
  const calls = [];
  const server = http.createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const parsed = JSON.parse(body || "{}");
      calls.push({ url: req.url, key: req.headers["x-goog-api-key"], body: parsed });
      const next = script[Math.min(calls.length - 1, script.length - 1)];
      const out = typeof next === "function" ? next(parsed) : next;
      res.writeHead(out.status || 200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(out.json ?? {}));
    });
  });
  return new Promise((resolve) =>
    server.listen(0, () => resolve({ calls, url: `http://127.0.0.1:${server.address().port}/v1beta`, close: () => server.close() }))
  );
}

const text = (t) => ({ json: { candidates: [{ content: { role: "model", parts: [{ text: t }] }, finishReason: "STOP" }] } });
async function cfg(over = {}) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "adprime-"));
  return { ...loadConfig({}), geminiKey: "TEST_KEY", geminiModel: "gemini-test", leadsFile: path.join(dir, "leads.jsonl"), ...over };
}
function fakeRes() {
  return { code: 200, body: null, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
}

test("toGeminiContents maps roles, merges repeats, starts and ends with the user", () => {
  const out = toGeminiContents([
    { role: "assistant", text: "Hi, I'm Prime AI" },
    { role: "user", text: "hello" },
    { role: "user", text: "what do you do?" },
    { role: "assistant", text: "We do ads" },
    { role: "user", text: "pricing?" },
  ]);
  assert.deepEqual(out.map((c) => c.role), ["user", "model", "user"]);
  assert.equal(out[0].parts[0].text, "hello\nwhat do you do?");
});

test("runChat returns the model text and sends key, model and system prompt", async () => {
  const g = await mockGemini([text("Hello! How can I help?")]);
  const c = await cfg({ geminiBaseUrl: g.url });
  const r = await runChat([{ role: "user", text: "hi" }], c);
  assert.equal(r.reply, "Hello! How can I help?");
  assert.equal(r.leadSaved, false);
  assert.equal(g.calls[0].key, "TEST_KEY");
  assert.match(g.calls[0].url, /models\/gemini-test:generateContent/);
  assert.match(g.calls[0].body.systemInstruction.parts[0].text, /Prime AI/);
  assert.equal(g.calls[0].body.tools[0].functionDeclarations[0].name, "save_lead");
  g.close();
});

test("function calling: save_lead is executed, the result is fed back, final text returned", async () => {
  const call = { json: { candidates: [{ content: { role: "model", parts: [{ functionCall: { name: "save_lead", args: { name: "Aarav Sharma", phone: "+91 98765 43210", service: "Websites" } }, thoughtSignature: "sig123" }] } }] } };
  const g = await mockGemini([call, text("Thanks Aarav! Our team will call you within 30 minutes.")]);
  const c = await cfg({ geminiBaseUrl: g.url });
  const r = await runChat([{ role: "user", text: "I am Aarav, 98765 43210" }], c);
  assert.equal(r.leadSaved, true);
  assert.match(r.reply, /Aarav/);
  const second = g.calls[1].body.contents;
  assert.equal(second.at(-2).parts[0].thoughtSignature, "sig123"); // model turn passed back untouched
  assert.equal(second.at(-1).parts[0].functionResponse.response.status, "saved");
  const saved = JSON.parse((await readFile(c.leadsFile, "utf8")).trim());
  assert.equal(saved.name, "Aarav Sharma");
  assert.equal(saved.source, "chatbot");
  g.close();
});

test("POST /api/chat: validation, fallback without key, fallback when Gemini errors", async () => {
  let res = fakeRes();
  await createRoutes(await cfg()).chat({ body: {} }, res);
  assert.equal(res.code, 400);

  res = fakeRes();
  await createRoutes(await cfg({ geminiKey: "" })).chat({ body: { messages: [{ role: "user", text: "pricing?" }] } }, res);
  assert.equal(res.body.mode, "fallback");
  assert.match(res.body.reply, /audit/i);

  const g = await mockGemini([{ status: 500, json: { error: "boom" } }]);
  res = fakeRes();
  const orig = console.error; console.error = () => {};
  await createRoutes(await cfg({ geminiBaseUrl: g.url })).chat({ body: { messages: [{ role: "user", text: "hello" }] } }, res);
  console.error = orig;
  assert.equal(res.body.mode, "fallback");
  g.close();

  const g2 = await mockGemini([text("Sure!")]);
  res = fakeRes();
  await createRoutes(await cfg({ geminiBaseUrl: g2.url })).chat({ body: { messages: [{ role: "user", text: "hello" }] } }, res);
  assert.deepEqual([res.body.mode, res.body.reply], ["gemini", "Sure!"]);
  g2.close();
});

test("POST /api/lead: validates, requires consent, stores the lead", async () => {
  const c = await cfg();
  const r = createRoutes(c);
  let res = fakeRes();
  await r.lead({ body: { name: "A", phone: "123" } }, res);
  assert.equal(res.code, 400);

  res = fakeRes();
  await r.lead({ body: { name: "Meera Kapoor", phone: "9876543210", email: "meera@brand.in", consent: false } }, res);
  assert.equal(res.code, 400);
  assert.match(res.body.error, /privacy/i);

  res = fakeRes();
  await r.lead({ body: { name: "Meera Kapoor", company: "Brand Co", email: "Meera@Brand.in", phone: "98765 43210", service: "Performance Marketing", budget: "₹50k - ₹1L", message: "Need ads", consent: true, source: "contact" } }, res);
  assert.equal(res.code, 201);
  const saved = JSON.parse((await readFile(c.leadsFile, "utf8")).trim());
  assert.equal(saved.email, "meera@brand.in");
  assert.equal(saved.source, "contact");
});
