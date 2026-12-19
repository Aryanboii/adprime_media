import { useCallback, useEffect, useState } from "react";
import { LeadFields, useLeadForm } from "./LeadForm.jsx";

/** Simple modal that opens shortly after the page loads. Closes via ✕, backdrop, Esc or a successful submit. */
export default function LeadPopup({ onClose, onSuccess }) {
  const [show, setShow] = useState(false);
  const [out, setOut] = useState(false);

  useEffect(() => { const t = setTimeout(() => setShow(true), 700); return () => clearTimeout(t); }, []);

  const close = useCallback(() => {
    if (out) return;
    setOut(true);
    setShow(false);
    setTimeout(onClose, 240);
  }, [out, onClose]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [close]);

  const { status, error, submit } = useLeadForm("popup", () => {
    onSuccess?.();
    close();
  });

  return (
    <div id="gate" className={(show ? "show" : "") + (out ? " out" : "")}>
      <div id="bd" onClick={close} />
      <form id="pop" onSubmit={submit} role="dialog" aria-modal="true" aria-label="Free marketing audit">
        <button type="button" className="x" id="skip" aria-label="Close" onClick={close}>✕</button>
        <span className="lab">Free · 30 minutes · No obligation</span>
        <h3>Get your free marketing audit.</h3>
        <p>We review your Instagram, Google listing, ads, website and storefront — and hand you a clear list of what to fix first.</p>
        <div className="fm" id="pf"><LeadFields status={status} error={error} /></div>
      </form>
    </div>
  );
}
