import { useEffect, useMemo, useRef } from "react";
import SectionHead from "./SectionHead.jsx";
import Counter from "./Counter.jsx";
import { ABOUT_TEXT, STATS } from "../data/content.js";

const HIGHLIGHT = /^(online|offline|growth|brand|sales|touchpoint|front|door|scroll)/i;

/** Paragraph whose words fill in (grey -> black) as you scroll through it. */
function ScrubText({ text }) {
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const wrap = useRef(null);
  useEffect(() => {
    const spans = wrap.current.querySelectorAll("span");
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = wrap.current.getBoundingClientRect();
      const q = Math.max(0, Math.min(1, (innerHeight * 0.9 - r.top) / (r.height + innerHeight * 0.35)));
      const n = Math.floor(q * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={wrap}>
      {words.map((w, i) => <span key={i} className={HIGHLIGHT.test(w) ? "h" : undefined}>{w}{" "}</span>)}
    </p>
  );
}

export default function About() {
  return (
    <section id="about">
      <SectionHead num="02" label="Founders Desk" title="One Partner for Every Growth Stage." desc="Strategy, creative and on-ground execution — one consistent presence at every touchpoint." />
      <div className="ab2">
        <div className="ab"><ScrubText text={ABOUT_TEXT} /></div>
        <div className="stats" id="st">
          {STATS.map(([n, suffix, label]) => (
            <div key={label} className="card rv">
              <Counter to={n} suffix={suffix} /><small>{label}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="why dk rv">
        <span className="eb" style={{ color: "#fff" }}>WHY AD PRIME MEDIA EXISTS</span>
        <h3>Why Ad Prime Media exists.</h3>
        <p>For years we ran Meta and Google ads for more than 50 businesses. The ads were rarely the problem — a good campaign would send people to a weak page, a tired logo or a shop board you couldn't read from the road, and the sale was lost.</p>
        <p>Ad Prime Media exists to close that gap. We own the whole journey, from the first scroll to the front door.</p>
        <p style={{ textAlign: "right", fontSize: 11, letterSpacing: ".14em", color: "#fff" }}>TEAM AD PRIME MEDIA</p>
      </div>
    </section>
  );
}
