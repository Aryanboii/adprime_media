import nodemailer from "nodemailer";

let transport;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** Emails a new lead to the business inbox. Resolves false (never throws) so a mail problem can't break the form. */
export async function sendLeadEmail(lead, config) {
  if (!config.mailUser || !config.mailPass) {
    console.warn("[mail] MAIL_USER / MAIL_PASS not set — lead saved to file only, no email sent.");
    return false;
  }
  try {
    transport ||= nodemailer.createTransport({
      host: config.mailHost,
      port: config.mailPort,
      secure: config.mailPort === 465,
      auth: { user: config.mailUser, pass: config.mailPass },
    });
    const rows = [
      ["Name", lead.name], ["Company", lead.company], ["Email", lead.email], ["Phone", lead.phone],
      ["Service", lead.service], ["Budget", lead.budget], ["Message", lead.message], ["Source", lead.source], ["Received", lead.createdAt],
    ].filter(([, v]) => v);
    await transport.sendMail({
      from: `"Ad Prime Media Website" <${config.mailUser}>`,
      to: config.mailTo,
      replyTo: lead.email || undefined,
      subject: `New website enquiry — ${lead.name}${lead.company ? " (" + lead.company + ")" : ""}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2>New website enquiry</h2><table cellpadding="6" style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
    });
    return true;
  } catch (e) {
    console.error("[mail]", e.message);
    return false;
  }
}
