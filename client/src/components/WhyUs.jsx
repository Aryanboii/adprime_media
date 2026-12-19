import SectionHead from "./SectionHead.jsx";
import { WHY } from "../data/content.js";

export default function WhyUs() {
  return (
    <section id="whyus" className="dks">
      <SectionHead num="08" label="Why us" title="One team. One plan. One voice, everywhere." desc="Six reasons brands stay with us." />
      <div className="grid" id="wy">
        {WHY.map(([title, text]) => (
          <div key={title} className="card rv" data-t>
            <div className="ck2">✓</div>
            <h3 style={{ fontSize: 20, marginBottom: 6 }}>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
