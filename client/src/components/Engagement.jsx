import SectionHead from "./SectionHead.jsx";
import { ENGAGEMENT } from "../data/content.js";

export default function Engagement() {
  return (
    <section id="engagement">
      <SectionHead num="06" label="Engagement" title="Three Ways to Work With Us." desc="Pick the model that fits your stage." />
      <div className="grid" id="eg">
        {ENGAGEMENT.map((e) => (
          <div key={e.tag} className={"card eg rv" + (e.dark ? " dk" : "")} data-t>
            <span className="tg">{e.tag}</span>
            <h3>{e.title}</h3>
            {e.sub && <p>{e.sub}</p>}
            <ul style={{ marginTop: 12 }}>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}><a className="btn" href="#contact">Find the Right Engagement Model →</a></div>
    </section>
  );
}
