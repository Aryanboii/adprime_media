import SectionHead from "./SectionHead.jsx";
import { FAQ } from "../data/content.js";

// accordion: opening one closes the others
function closeOthers(e) {
  const d = e.currentTarget;
  if (!d.open) return;
  d.parentElement.querySelectorAll("details[open]").forEach((o) => { if (o !== d) o.open = false; });
}

export default function Faq() {
  return (
    <section id="faq" className="bgb">
      <SectionHead num="10" label="FAQ" title="Good questions. Clear answers." desc="Straight answers before the first call." />
      <div id="fq" style={{ maxWidth: 900 }}>
        {FAQ.map(([q, a], i) => (
          <details key={q} name="faq" open={i === 0 ? true : undefined} onToggle={closeOthers}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}
