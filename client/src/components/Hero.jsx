import planner from "../assets/gallery/planner.webp";
import market from "../assets/gallery/market.webp";
import handshake from "../assets/gallery/handshake.webp";
import phone from "../assets/gallery/phone.webp";
import boutique from "../assets/gallery/boutique.webp";
import stationery from "../assets/gallery/stationery.webp";
import { CLIENTS } from "../data/clients.js";

const COL_A = [[planner, "3/4"], [stationery, "16/9"], [boutique, "3/4"]];
const COL_B = [[handshake, "3/4"], [market, "16/9"], [phone, "16/9"]];
const TRUST = ["Zomato", "Dominos", "Burger King", "Swiggy", "Moti Mahal", "Nathus"];

/** Two photo columns scrolling in opposite directions; the list is doubled for a seamless loop. */
function Column({ items, reverse }) {
  return (
    <div className={"cl" + (reverse ? " r" : "")}>
      <div className="cin">
        {[...items, ...items].map(([src, ratio], i) => (
          <img key={i} alt="" decoding="async" style={{ aspectRatio: ratio }} src={src} />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <div className="chips"><span className="chip y">FULL STACK MARKETING AGENCY</span><span className="chip">ONLINE ✦ OFFLINE</span></div>
        <h1>
          <span><b>From the feed</b></span>
          <span><b className="hl" style={{ animationDelay: ".1s" }}>to the</b></span>
          <span><b className="or" style={{ animationDelay: ".2s" }}>storefront.</b></span>
        </h1>
        <h3><mark>Online se offline tak.</mark></h3>
        <p style={{ maxWidth: 480, fontSize: 17 }}>A full-stack marketing partner for growing Indian brands — ads, content, design, print and signage, under one roof.</p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 24 }}>
          <a className="btn" href="#contact">Get a Free Marketing Audit →</a>
          <a className="btn w" href="#services">Explore Services</a>
        </div>
        <div className="fine">Free 30-minute audit · No obligation</div>
        <div className="trust">
          <small>TRUSTED BY 50+ BRANDS</small>
          <div id="tr">
            {TRUST.map((n) => {
              const c = CLIENTS.find((x) => x.name === n);
              return <span key={n}><img alt={n} src={c.src} /></span>;
            })}
          </div>
        </div>
      </div>

      <div className="hv2">
        <div className="cols" id="cols">
          <Column items={COL_A} />
          <Column items={COL_B} reverse />
        </div>
        <div className="fcard fc1">
          <small>RETURN ON AD SPEND</small><b>4.8x</b>
          <svg viewBox="0 0 70 30"><path d="M2 26L16 18L28 22L44 9L56 14L68 3" fill="none" stroke="#ff5a1f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="fcard fc2"><b>50+</b><small>BRANDS SERVED</small></div>
        <div className="fcard fc3"><i>🔔</i><div><b>New enquiry</b><small>WEBSITE PROJECT · JUST NOW</small></div></div>
        <div className="rb">
          <svg className="rbs" viewBox="0 0 120 120">
            <defs><path id="cp" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
            <text><textPath href="#cp" textLength="278" lengthAdjust="spacing">FROM VISION TO VIRAL ✦ FROM VISION</textPath></text>
          </svg>
          <i>↗</i>
        </div>
      </div>
    </section>
  );
}
