import { useEffect, useState } from "react";

/** rAF-throttled scroll position: current section index (for the HUD) + progress. */
export function useScrollSpy(ids) {
  const [s, setS] = useState({ idx: 0, pct: 0, ratio: 0 });
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / max));
      let idx = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) idx = i;
      });
      const pct = Math.round(ratio * 100);
      setS((p) => (p.idx === idx && p.pct === pct && Math.abs(p.ratio - ratio) < 0.002 ? p : { idx, pct, ratio: +ratio.toFixed(3) }));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ids]);
  return s;
}

/** Id of the section currently under the header (used to highlight the menu link). */
export function currentSectionId(ids) {
  let active = ids[0];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 200) active = id;
  });
  return active;
}
