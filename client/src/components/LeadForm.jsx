import { useState } from "react";
import { submitLead } from "../api.js";
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "../data/content.js";

/** Submit logic shared by the popup and the contact form. */
export function useLeadForm(source, onSuccess) {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    payload.consent = fd.get("consent") === "on";
    payload.source = source;
    setStatus("sending");
    setError("");
    try {
      await submitLead(payload);
      setStatus("done");
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setError(err.message + " You can also call +91 7982834876.");
    }
  };
  const reset = () => { setStatus("idle"); setError(""); };
  return { status, error, submit, reset };
}

const LABEL = { idle: "Request My Free Audit →", sending: "Sending…", error: "Request My Free Audit →", done: "✓ Submitted" };

/** The grid of fields (rendered inside a `.fm` container). */
export function LeadFields({ status, error }) {
  return (
    <>
      <div><label>Full Name<input name="name" required placeholder="Your full name" autoComplete="name" /></label></div>
      <div><label>Company Name<input name="company" placeholder="Your company" autoComplete="organization" /></label></div>
      <div><label>Email<input name="email" type="email" required placeholder="name@email.com" autoComplete="email" /></label></div>
      <div><label>Phone<input name="phone" type="tel" required placeholder="+91 00000 00000" autoComplete="tel" /></label></div>
      <div>
        <label>Service Required
          <select name="service" defaultValue={SERVICE_OPTIONS[0]}>{SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
      </div>
      <div>
        <label>Monthly Marketing Budget or Project Budget
          <select name="budget" defaultValue="₹50k - ₹1L">{BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
      </div>
      <div className="f"><label>Message<textarea name="message" placeholder="Tell us about your brand and goals" /></label></div>
      <div className="f">
        <label className="ck">
          <input type="checkbox" name="consent" required /> <span>I agree to be contacted and I have read the <a href="#privacy">Privacy Policy</a>.</span>
        </label>
      </div>
      <div className="f">
        <button className="btn" disabled={status === "sending" || status === "done"}>{LABEL[status]}</button>
        {status === "error" && <p className="form-msg err" role="alert">{error}</p>}
      </div>
    </>
  );
}
