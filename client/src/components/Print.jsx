import SectionHead from "./SectionHead.jsx";
import planner from "../assets/gallery/planner.webp";
import market from "../assets/gallery/market.webp";
import handshake from "../assets/gallery/handshake.webp";
import phone from "../assets/gallery/phone.webp";
import boutique from "../assets/gallery/boutique.webp";
import stationery from "../assets/gallery/stationery.webp";

/** One image can be zoomed/cropped into different tiles with `zoom` (CSS class) + `pos` (object-position). */
const BRAND_TILES = [
  { label: "Brand Identity", src: stationery, pos: "50% 50%" },
  { label: "Marketing Creatives", src: planner, pos: "50% 14%" },
  { label: "Brochures & Catalogues", src: stationery, pos: "0% 55%", zoom: "zl" },
  { label: "Menus & Packaging", src: stationery, pos: "100% 55%", zoom: "zr" },
  { label: "Print-Ready Assets", src: boutique, pos: "50% 12%", zoom: "zs" },
  { label: "Mobile-First Websites", src: phone, pos: "30% 50%" },
];

// `t2` = tall tile (spans two grid rows)
const GALLERY = [[planner, "t2"], [market, ""], [boutique, "t2"], [handshake, "t2"], [stationery, ""], [phone, ""]];

export default function Print() {
  return (
    <section id="print" className="bgb">
      <SectionHead num="05" label="Print & Signage" title="Your signboard works 24 hours a day." desc="Lit and non-lit signages, printing and on-ground brand promotion that work as hard as your digital campaigns." />

      <div className="pr rv">
        <div>
          <span className="eb">Print &amp; Signage</span>
          <h3 style={{ font: "400 clamp(32px,4vw,56px)/.95 Arial", textTransform: "uppercase", margin: "12px 0 14px" }}>Be seen from the feed to the footpath.</h3>
          <p>Signage, flyers, standees, banners, office branding and launch activations — built in-house, delivered on time.</p>
          <a className="btn" href="#contact" style={{ marginTop: 20 }}>Transform Your Storefront →</a>
        </div>
        <div className="pi">
          <img src={market} alt="Lit storefront signage at night" />
          <img src={boutique} alt="Boutique with branded signboard" />
        </div>
      </div>

      <div className="sub"><h3>Brand System</h3><span>EVERY TOUCHPOINT, ONE BRAND</span></div>
      <div className="bs dk">
        <div id="bs" className="bgr">
          {BRAND_TILES.map((t) => (
            <figure key={t.label} className={"bt " + (t.zoom || "")}>
              <img loading="lazy" alt={t.label} style={{ objectPosition: t.pos }} src={t.src} />
              <figcaption>{t.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="sub"><h3>Project Gallery</h3><span>CAMPAIGN + STOREFRONT PORTFOLIO</span></div>
      <div id="gl" className="gal">
        {GALLERY.map(([src, tall], i) => (
          <figure key={i} className={"gi " + tall}><img loading="lazy" alt="Ad Prime Media project" src={src} /></figure>
        ))}
      </div>
    </section>
  );
}
