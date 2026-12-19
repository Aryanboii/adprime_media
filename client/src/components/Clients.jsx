import SectionHead from "./SectionHead.jsx";
import { CLIENTS } from "../data/clients.js";

const PAL = ["#fff1e8", "#fff7d6", "#eaf7ef", "#eef0ff", "#ffeef3", "#e8f4ff", "#fff"];
const TILT = [-3, 2, -1.5, 3, -2, 1.5];

/** Two marquee rows of pastel sticker cards; each list is doubled so the loop is seamless. */
function Row({ items, offset = 0, reverse }) {
  const list = [...items, ...items];
  return (
    <div className="lm">
      <div className={"rw" + (reverse ? " r" : "")}>
        {list.map((c, i) => {
          const k = (i % items.length) + offset;
          return (
            <div key={i} className="lc" style={{ "--bg": PAL[k % 7], "--r": `${TILT[k % 6]}deg` }}>
              <img alt={c.name} loading="lazy" src={c.src} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Clients() {
  return (
    <section id="clients">
      <SectionHead num="09" label="Clients" title="Brands we have worked with." desc="A snapshot from our existing brand portfolio." />
      <div id="lg">
        <Row items={CLIENTS.slice(0, 12)} />
        <Row items={CLIENTS.slice(12)} offset={3} reverse />
        <div className="n5"><b>50+</b><p style={{ fontWeight: 700, letterSpacing: ".14em" }}>BRANDS AND COUNTING</p></div>
      </div>
    </section>
  );
}
