import SectionHead from "./SectionHead.jsx";

const dot = (extra) => ({ width: 46, height: 46, borderRadius: "50%", ...extra });

const CARDS = [
  {
    title: "On the Feed",
    text: "Ads, SEO, WhatsApp funnels and content — every enquiry tracked to its source.",
    art: (
      <div className="art" style={{ background: "var(--o)" }}>
        <div style={{ background: "#fff", borderRadius: 16, width: "62%", padding: 14, boxShadow: "0 20px 40px #0005", transform: "rotate(-5deg)", color: "var(--k)" }}>
          <small style={{ fontWeight: 700 }}>● adprimemedia · Sponsored</small>
          <div style={{ height: 130, margin: "10px 0", borderRadius: 10, background: "linear-gradient(160deg,#ffd23f,var(--o))", display: "grid", placeItems: "center", font: "400 44px Arial", color: "#fff" }}>50% OFF</div>
          <b>♥ 12,480</b>
        </div>
        <b style={{ position: "absolute", right: 14, top: 14, background: "var(--k)", color: "#fff", borderRadius: 99, padding: "6px 14px" }}>ROAS 4.8x</b>
      </div>
    ),
  },
  {
    title: "The Brand",
    text: "Identity, everyday design and mobile-first websites built for enquiries.",
    art: (
      <div className="art" style={{ background: "var(--k)", color: "#fff" }}>
        <div style={{ font: "400 170px/1 Arial", color: "var(--o)" }}>Aa</div>
        <div style={{ position: "absolute", bottom: 24, display: "flex", gap: 10 }}>
          <i style={dot({ background: "var(--o)" })} /><i style={dot({ background: "var(--c)" })} /><i style={dot({ border: "2px solid #fff" })} />
        </div>
      </div>
    ),
  },
  {
    title: "On the Street",
    text: "Signage, print and on-ground promotion that keep your presence visible 24/7.",
    art: (
      <div className="art" style={{ background: "linear-gradient(#1b2b3c,#0b0f14)" }}>
        <div className="neon">OPEN<br />24/7</div>
      </div>
    ),
  },
];

export default function Work() {
  return (
    <section id="work">
      <SectionHead num="04" label="Work" title="From the first scroll to the front door." desc="Where your brand shows up — on the feed, in the brand, on the street." />
      <div className="grid" id="wk0">
        {CARDS.map((c) => (
          <div key={c.title} className="card wc rv" data-t>
            {c.art}
            <div className="ft"><h3>{c.title}</h3><i>→</i></div>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
