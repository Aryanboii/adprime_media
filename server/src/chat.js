import { generateContent, GeminiError } from "./ai/gemini.js";
import { SYSTEM_PROMPT } from "./prompts.js";
import { saveLead } from "./leads.js";

/** Tool the model can call once it has collected a visitor's details. */
export const TOOLS = [
  {
    functionDeclarations: [
      {
        name: "save_lead",
        description:
          "Save a visitor's contact details so the Ad Prime Media team can call them about the free audit. Call only after the visitor has given a name and phone number and agreed to be contacted.",
        parameters: {
          type: "OBJECT",
          properties: {
            name: { type: "STRING", description: "Visitor's name" },
            phone: { type: "STRING", description: "Phone number (digits, may include +91)" },
            service: { type: "STRING", description: "Service they are interested in" },
            budget: { type: "STRING", description: "Monthly marketing budget, if shared" },
            notes: { type: "STRING", description: "Anything else useful for the team" },
          },
          required: ["name", "phone"],
        },
      },
    ],
  },
];

/** [{role:'user'|'assistant', text}] -> Gemini `contents` (must start and end with a user turn). */
export function toGeminiContents(messages) {
  const out = [];
  for (const m of (messages || []).slice(-20)) {
    const role = m?.role === "assistant" ? "model" : "user";
    const text = String(m?.text ?? "").trim().slice(0, 1000);
    if (!text) continue;
    if (!out.length && role !== "user") continue; // history must start with the visitor
    const last = out[out.length - 1];
    if (last && last.role === role) last.parts[0].text += "\n" + text;
    else out.push({ role, parts: [{ text }] });
  }
  return out;
}

export async function runChat(messages, config) {
  const contents = toGeminiContents(messages);
  if (!contents.length || contents[contents.length - 1].role !== "user") {
    throw new Error("The conversation must end with a visitor message.");
  }

  let leadSaved = false;
  for (let step = 0; step < 3; step++) {
    const data = await generateContent({
      apiKey: config.geminiKey,
      model: config.geminiModel,
      baseUrl: config.geminiBaseUrl,
      system: SYSTEM_PROMPT,
      contents,
      tools: TOOLS,
    });

    const candidate = data.candidates?.[0];
    const parts = (candidate?.content?.parts || []).filter((p) => !p.thought);
    const calls = parts.filter((p) => p.functionCall);

    if (calls.length) {
      contents.push(candidate.content); // keep the model turn untouched (thought signatures etc.)
      const responses = [];
      for (const p of calls) {
        const { name, args } = p.functionCall;
        let response;
        if (name === "save_lead") {
          try {
            await saveLead({ ...args, source: "chatbot" }, config);
            leadSaved = true;
            response = { status: "saved" };
          } catch (e) {
            response = { status: "error", error: e.message };
          }
        } else {
          response = { status: "unknown_tool" };
        }
        responses.push({ functionResponse: { name, response } });
      }
      contents.push({ role: "user", parts: responses });
      continue;
    }

    const reply = parts.map((p) => p.text || "").join("").trim();
    if (reply) return { reply, leadSaved };
    throw new GeminiError(`Empty reply (${candidate?.finishReason || data.promptFeedback?.blockReason || "unknown"})`);
  }
  throw new Error("Too many tool-call rounds.");
}
