import { SECTIONS } from "../data/content.js";
import { useScrollSpy } from "../hooks/useScrollSpy.js";

const IDS = SECTIONS.map(([id]) => id);

/** Top progress bar + bottom-left "03 / 11 SERVICES 042%" HUD. */
export default function ScrollUi() {
  const { idx, pct, ratio } = useScrollSpy(IDS);
  return (
    <>
      <div id="bar" style={{ transform: `scaleX(${ratio})` }} />
      <div id="hud">{String(idx + 1).padStart(2, "0")} / {SECTIONS.length}  {SECTIONS[idx][1]}  {String(pct).padStart(3, "0")}%</div>
    </>
  );
}
