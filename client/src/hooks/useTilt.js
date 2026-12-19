import { useEffect } from "react";

/** Subtle 3D tilt on any element with a `data-t` attribute (desktop / fine pointers only). */
export function useTilt() {
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    let current = null, raf = 0, ev;
    const move = (e) => {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const t = ev.target.closest?.("[data-t]");
        if (t !== current) { if (current) current.style.transform = ""; current = t; }
        if (!t) return;
        const r = t.getBoundingClientRect();
        const a = (ev.clientX - r.left) / r.width - 0.5;
        const b = (ev.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(800px) rotateY(${a * 12}deg) rotateX(${-b * 12}deg) translateZ(6px)`;
      });
    };
    document.addEventListener("mousemove", move, { passive: true });
    return () => document.removeEventListener("mousemove", move);
  }, []);
}
