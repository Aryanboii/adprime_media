import { useState } from "react";
import SectionHead from "./SectionHead.jsx";
import { SERVICES } from "../data/content.js";

/** "Tracklist" of services: hover/tap a row and the "now playing" panel updates. */
export default function Services() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];
  return (
    <section id="services" className="dks">
      <SectionHead num="03" label="Services" title="A Complete Marketing Ecosystem for Your Brand." desc="Five in-house capabilities, one accountable team." />
      <div className="tk">
        <div id="sv" className="trk">
          {SERVICES.map((x, i) => (
            <div key={x.name} className={"row" + (i === active ? " on" : "")} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
              <span>0{i + 1}</span><h3>{x.name}</h3><i style={{ fontStyle: "normal" }}>▶</i>
            </div>
          ))}
        </div>
        <aside id="np">
          <div className="fr2" key={active}>
            <small>NOW PLAYING · 0{active + 1}/05</small>
            <div className="eqb">{[0, 1, 2, 3, 4, 5, 6].map((k) => <i key={k} style={{ animationDelay: `${k * 0.11}s` }} />)}</div>
            <h4>{s.name}</h4>
            <p style={{ color: "#cfcfcf" }}>{s.desc}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <a className="btn" href={"https://wa.me/919354159729?text=" + encodeURIComponent(`Hi Ad Prime Media, I'd like to discuss ${s.name}.`)} target="_blank" rel="noopener noreferrer">Discuss this service →</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
