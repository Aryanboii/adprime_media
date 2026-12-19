import { useEffect, useRef } from "react";

/** Orange ring that follows the mouse (desktop only, hidden on touch via CSS). */
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    let mx = 0, my = 0, cx = 0, cy = 0, raf = 0;
    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const over = (e) => ref.current?.classList.toggle("h", !!e.target.closest?.("a,button,summary,[data-t]"));
    const loop = () => {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); cancelAnimationFrame(raf); };
  }, []);
  return <div id="cur" ref={ref} style={{ left: 0, top: 0 }} />;
}
