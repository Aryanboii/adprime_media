import logo from "../assets/gallery/logo.webp";

const QUICK = [["home", "Home"], ["about", "Founders Desk"], ["services", "Services"], ["work", "Work"], ["print", "Print & Signage"], ["engagement", "Engagement"], ["process", "Process"], ["contact", "Contact"], ["privacy", "Privacy Policy"]];
const CAPS = ["Performance Marketing", "Content & Social Media", "Branding & Design", "Websites & E-commerce", "Print & Signage"];

export default function Footer() {
  return (
    <footer>
      <div className="grid">
        <div>
          <span className="lb"><img src={logo} alt="Ad Prime Media" /></span>
          <p style={{ marginTop: 12, color: "#ccc" }}>Full-stack growth partner for Indian brands.</p>
        </div>
        <div><h4>Quick Links</h4><div id="fl1">{QUICK.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div></div>
        <div><h4>Capabilities</h4><div id="fl2">{CAPS.map((c) => <a key={c} href="#services">{c}</a>)}</div></div>
        <div>
          <h4>Contact</h4>
          <a href="#contact">Ad Prime Media</a>
          <a href="mailto:business@adprimemedia.in">business@adprimemedia.in</a>
          <a href="tel:+917982834876">+91 7982834876</a>
          <a href="https://www.adprimemedia.in">www.adprimemedia.in</a>
        </div>
      </div>
      <div className="wm">AdPrime Media</div>
      <p style={{ marginTop: 20, fontSize: 12, color: "#888" }}>© {new Date().getFullYear()} Ad Prime Media. All Rights Reserved.</p>
    </footer>
  );
}
