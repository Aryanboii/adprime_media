import { runChat } from "./chat.js";
import { fallbackReply } from "./fallback.js";
import { saveLead, ValidationError } from "./leads.js";

/** Route handlers are plain (req,res) functions so they are easy to unit-test. */
export function createRoutes(config) {
  return {
    health: (_req, res) => res.json({ ok: true, ai: config.geminiKey ? config.geminiModel : "fallback" }),

    chat: async (req, res) => {
      const messages = req.body?.messages;
      if (!Array.isArray(messages) || !messages.length || messages.length > 60) {
        return res.status(400).json({ error: "Send { messages: [{ role, text }] }." });
      }
      const lastUser = [...messages].reverse().find((m) => m?.role === "user")?.text || "";

      if (!config.geminiKey) return res.json({ reply: fallbackReply(lastUser), leadSaved: false, mode: "fallback" });

      try {
        const result = await runChat(messages, config);
        return res.json({ ...result, mode: "gemini" });
      } catch (err) {
        console.error("[chat]", err.message);
        // Never leave the visitor with an error bubble: degrade to the rule-based answer.
        return res.json({ reply: fallbackReply(lastUser), leadSaved: false, mode: "fallback" });
      }
    },

    lead: async (req, res) => {
      try {
        const lead = await saveLead(req.body || {}, config, { requireConsent: true });
        console.log(`[lead] ${lead.id} ${lead.name} ${lead.phone} (${lead.source})`);
        return res.status(201).json({ ok: true, id: lead.id });
      } catch (err) {
        if (err instanceof ValidationError) return res.status(400).json({ ok: false, error: err.message });
        console.error("[lead]", err);
        return res.status(500).json({ ok: false, error: "Could not save your request. Please call +91 7982834876." });
      }
    },
  };
}
