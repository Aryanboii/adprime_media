import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** Reads environment variables once and returns a plain config object. */
export function loadConfig(env = process.env) {
  return {
    port: Number(env.PORT) || 3001,
    isProd: env.NODE_ENV === "production",
    clientOrigin: env.CLIENT_ORIGIN || "http://localhost:5173",
    clientDist: path.resolve(here, "../../client/dist"),

    // --- Gemini ---
    geminiKey: env.GEMINI_API_KEY || "",
    geminiModel: env.GEMINI_MODEL || "gemini-2.5-flash",
    geminiBaseUrl: env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta",

    // --- Leads ---
    leadsFile: env.LEADS_FILE ? path.resolve(env.LEADS_FILE) : path.resolve(here, "../data/leads.jsonl"),
    leadWebhookUrl: env.LEAD_WEBHOOK_URL || "", // optional: Zapier / Make / Google Apps Script / CRM

    // --- Email (each lead is mailed to MAIL_TO; for Gmail use an App Password) ---
    mailHost: env.MAIL_HOST || "smtp.gmail.com",
    mailPort: Number(env.MAIL_PORT) || 465,
    mailUser: env.MAIL_USER || "",
    mailPass: (env.MAIL_PASS || "").replace(/\s+/g, ""),
    mailTo: env.MAIL_TO || "dhaagastudio8@gmail.com",
  };
}
