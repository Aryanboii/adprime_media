import { useEffect, useRef } from "react";

/** Prime AI robot. On desktop its eyes follow the cursor and the head tilts toward it. */
export default function Mascot() {
  const svg = useRef(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    let raf = 0, ev;
    const move = (e) => {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = svg.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (ev.clientX - r.x - r.width / 2) / 400));
        const dy = Math.max(-1, Math.min(1, (ev.clientY - r.y - r.height / 2) / 400));
        el.querySelectorAll(".e").forEach((n) => (n.style.transform = `translate(${dx * 5}px,${dy * 4}px)`));
        el.style.transform = `rotateY(${dx * 26}deg) rotateX(${-dy * 18}deg)`;
      });
    };
    addEventListener("mousemove", move, { passive: true });
    return () => { removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <svg className="mc" viewBox="0 0 150 160" ref={svg} aria-hidden="true">
      <defs>
        <radialGradient id="gh" cx="30%" cy="25%" r="85%"><stop offset="0" stopColor="#ffb184" /><stop offset=".45" stopColor="#ff5a1f" /><stop offset="1" stopColor="#c63a08" /></radialGradient>
        <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a31" /><stop offset="1" stopColor="#050506" /></linearGradient>
      </defs>
      <ellipse cx="75" cy="153" rx="36" ry="5" fill="#0006" />
      <path d="M44 112Q44 98 58 98H92Q106 98 106 112V138Q106 148 96 148H54Q44 148 44 138Z" fill="url(#gh)" stroke="#0b0b0b" strokeWidth="4" />
      <rect x="58" y="110" width="34" height="26" rx="8" fill="#0b0b0b" />
      <path d="M63 130L71 122L78 127L87 116" stroke="#ffd23f" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 108Q30 116 32 132" stroke="#0b0b0b" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="32" cy="134" r="7" fill="#ff5a1f" stroke="#0b0b0b" strokeWidth="3.5" />
      <g className="wv">
        <path d="M106 108Q126 104 128 86" stroke="#0b0b0b" strokeWidth="9" fill="none" strokeLinecap="round" />
        <circle cx="128" cy="82" r="8" fill="#ff5a1f" stroke="#0b0b0b" strokeWidth="3.5" />
      </g>
      <g className="hd">
        <path d="M38 66C34 20 116 20 112 66" stroke="#0b0b0b" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path className="ant" d="M64 26L75 8L86 26" stroke="#ffd23f" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="20" y="48" width="16" height="34" rx="7" fill="#0b0b0b" /><rect x="114" y="48" width="16" height="34" rx="7" fill="#0b0b0b" />
        <rect x="30" y="28" width="90" height="76" rx="28" fill="url(#gh)" stroke="#0b0b0b" strokeWidth="4" />
        <rect x="38" y="38" width="74" height="46" rx="20" fill="url(#gv)" />
        <ellipse cx="58" cy="45" rx="16" ry="5" fill="#fff" opacity=".18" transform="rotate(-12 58 45)" />
        <g className="eyes"><rect className="e" x="50" y="52" width="14" height="20" rx="7" fill="#fff" /><rect className="e" x="86" y="52" width="14" height="20" rx="7" fill="#fff" /></g>
        <g className="hp"><path d="M50 66Q57 54 64 66M86 66Q93 54 100 66" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
        <g className="mo" fill="#0b0b0b">
          <rect x="58" y="90" width="6" height="10" rx="3" />
          <rect x="67" y="90" width="6" height="10" rx="3" style={{ animationDelay: ".15s" }} />
          <rect x="76" y="90" width="6" height="10" rx="3" style={{ animationDelay: ".3s" }} />
          <rect x="85" y="90" width="6" height="10" rx="3" style={{ animationDelay: ".1s" }} />
        </g>
        <path d="M122 78Q128 106 100 106" stroke="#0b0b0b" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="98" cy="106" r="5" fill="#fff" stroke="#0b0b0b" strokeWidth="3" />
      </g>
    </svg>
  );
}
