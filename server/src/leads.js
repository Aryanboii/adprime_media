import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { sendLeadEmail } from "./mailer.js";

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

/** Validates + normalises a lead payload (used by both the forms and the chatbot tool). */
export function normaliseLead(input = {}, { requireConsent = false } = {}) {
  const lead = {
    name: clean(input.name, 80),
    company: clean(input.company, 120),
    email: clean(input.email, 120).toLowerCase(),
    phone: clean(input.phone, 30),
    service: clean(input.service, 80),
    budget: clean(input.budget, 40),
    message: clean(input.message ?? input.notes, 1000),
    source: clean(input.source || "website", 30),
  };
  if (lead.name.length < 2) throw new ValidationError("Please enter your name.");
  if (lead.phone.replace(/\D/g, "").length < 8) throw new ValidationError("Please enter a valid phone number.");
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) throw new ValidationError("Please enter a valid email address.");
  if (requireConsent && input.consent !== true) throw new ValidationError("Please accept the privacy policy so we can contact you.");

  return lead;
}

/** Appends the lead to a JSONL file and (optionally) forwards it to a webhook. */
export async function saveLead(input, config, opts) {
  const lead = { id: randomUUID(), createdAt: new Date().toISOString(), ...normaliseLead(input, opts) };

  await mkdir(path.dirname(config.leadsFile), { recursive: true });
  await appendFile(config.leadsFile, JSON.stringify(lead) + "\n", "utf8");

  if (config.leadWebhookUrl) {
    // fire-and-forget: a slow webhook must never block the visitor
    fetch(config.leadWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(5000),
    }).catch((e) => console.error("[lead webhook]", e.message));
  }

  // fire-and-forget email to the business inbox (failure is logged, lead is already saved)
  sendLeadEmail(lead, config);
  return lead;
}
