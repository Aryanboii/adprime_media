import { useEffect, useState } from "react";
import { MENU_LINKS, SECTIONS } from "../data/content.js";
import { currentSectionId } from "../hooks/useScrollSpy.js";
import logo from "../assets/gallery/logo.webp";

const IDS = SECTIONS.map(([id]) => id);

/** Dark pill navbar (logo · tagline · menu/CTA) + full-screen menu overlay. */
export default function Nav({ menuOpen, setMenuOpen }) {
  const [active, setActive] = useState("home");
  useEffect(() => { if (menuOpen) setActive(currentSectionId(IDS)); }, [menuOpen]);
  useEffect(() => {
    const on = () => setActive(currentSectionId(IDS));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <nav>
        <div className="tgn" aria-label="From vision to viral, we build brands">
          <span>From</span><i>✦</i><span>Vision</span><i>✦</i><span>to</span><i>✦</i><span>Viral,</span><span>We Build Brands</span>
        </div>
        <a className="lgo" href="#home"><img src={logo} alt="Ad Prime Media" /></a>
        <div className="nl">
          {MENU_LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
          ))}
        </div>
        <div className="r">
          <button id="mb" className="btn w" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen}>Menu ☰</button>
          <a className="btn" href="#contact">Get a Free Audit →</a>
        </div>
      </nav>

      <div id="menu" className={menuOpen ? "on" : ""} aria-hidden={!menuOpen}>
        <button id="mx" className="btn w" onClick={() => setMenuOpen(false)}>✕ Close</button>
        <div className="mi">
          <div id="nv">
            {MENU_LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
          <div className="mc2">
            <span className="lab">Let's talk</span>
            <p>Start with a free marketing audit. Thirty minutes. No obligation.</p>
            <a className="btn" href="#contact" onClick={() => setMenuOpen(false)}>Get a Free Audit →</a>
            <ul>
              <li>📞 +91 7982834876</li>
              <li>✉ business@adprimemedia.in</li>
              <li>🌐 www.adprimemedia.in</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
