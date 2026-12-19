/** Thin wrappers around the Express API (proxied to :3001 in dev, same origin in production). */
async function post(path, body) {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

/** messages: [{ role: "user" | "assistant", text }] -> { reply, leadSaved, mode } */
export const sendChat = (messages) => post("/api/chat", { messages });

/** payload: { name, company, email, phone, service, budget, message, consent, source } */
export const submitLead = (payload) => post("/api/lead", payload);
