import { useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead.jsx";
import { PROCESS } from "../data/content.js";

const THRESHOLDS = [0.05, 0.33, 0.58, 0.85];

/** Orange squiggle that draws itself as you scroll; each week's card lights up along the way. */
export default function Process() {
  const wrap = useRef(null);
  const path = useRef(null);
  const pathM = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ps = [path.current, pathM.current].map((el) => ({ el, len: el.getTotalLength() }));
    ps.forEach(({ el, len }) => { el.style.strokeDasharray = len; el.style.strokeDashoffset = len; });
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = wrap.current.getBoundingClientRect();
      const u = Math.max(0, Math.min(1, (innerHeight * 0.8 - r.top) / (r.height * 0.9)));
      ps.forEach(({ el, len }) => { el.style.strokeDashoffset = len * (1 - u); });
      setProgress((prev) => (THRESHOLDS.some((t) => (prev > t) !== (u > t)) ? u : prev));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="process" className="bgb">
      <SectionHead num="07" label="Process" title="A Simple 30-Day Process to Get Started." desc="From first audit to first review in four weeks." />
      <div className="sq" id="pw" ref={wrap}>
        <svg className="sd" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path ref={path} d="M500 0C900 90 900 230 500 280S100 420 500 500S900 650 500 720S100 850 500 940" />
        </svg>
        <svg className="sm" viewBox="0 0 360 1150" preserveAspectRatio="xMidYMid meet">
          <path ref={pathM} d="M180 0C345 70 345 200 180 285S15 420 180 565S345 710 180 850S15 1000 180 1140" />
        </svg>
        {PROCESS.map((s, i) => (
          <div key={s.title} className={"sn" + (progress > THRESHOLDS[i] ? " on" : "")} style={s.pos}>
            <span className="tg" style={{ background: "var(--o)", color: "#fff" }}>WEEK {i + 1}</span>
            <h3>{s.title}<span className="stk">{s.icon}</span></h3>
            <span className="bub">{s.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
