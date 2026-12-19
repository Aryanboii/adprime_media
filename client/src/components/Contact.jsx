import { useState } from "react";
import { LeadFields, useLeadForm } from "./LeadForm.jsx";

export default function Contact({ onSuccess }) {
  const [gone, setGone] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const { status, error, submit, reset } = useLeadForm("contact", () => {
    onSuccess?.();
    setGone(true); // form fades out right away...
    setTimeout(() => { setGone(false); setFormKey((k) => k + 1); reset(); }, 3200); // ...and comes back blank after the thank-you pop
  });
  return (
    <section id="contact">
      <div className="ct">
        <div>
          <span className="lab"><b>11</b> Contact</span>
          <h2>Ready to Take Your Brand to the Next Level?</h2>
          <p style={{ maxWidth: 460 }}>Start with a free marketing audit. Thirty minutes — we review your Instagram, Google listing, ads, website and storefront, and hand you a clear list of what to fix first. No obligation.</p>
          <div className="pills"><span>Instagram</span><span>Google</span><span>Ads</span><span>Website</span><span>Storefront</span></div>
          <ul style={{ marginTop: 24 }}>
            <li>📞 +91 7982834876</li>
            <li>✉ business@adprimemedia.in</li>
            <li>🌐 www.adprimemedia.in</li>
          </ul>
        </div>
        <form key={formKey} className={"card" + (gone ? " form-leave" : "")} onSubmit={submit}>
          <div className="fm" id="cf2"><LeadFields status={status} error={error} /></div>
        </form>
      </div>
      <div className="card" id="privacy" style={{ marginTop: 56 }}>
        <h3 style={{ fontSize: 20, marginBottom: 8 }}>Privacy Policy</h3>
        <p>We use the information you share only to respond to your enquiry, review your growth needs, and discuss the services most relevant to your business. We do not sell your data or use it for unrelated marketing purposes.</p>
      </div>
    </section>
  );
}
