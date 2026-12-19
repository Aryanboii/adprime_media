import { useEffect, useState } from "react";
import { TICKER_A, TICKER_B } from "./data/content.js";
import { useReveal } from "./hooks/useReveal.js";
import { useTilt } from "./hooks/useTilt.js";
import ScrollUi from "./components/ScrollUi.jsx";
import Cursor from "./components/Cursor.jsx";
import LeadPopup from "./components/LeadPopup.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Ticker from "./components/Ticker.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Work from "./components/Work.jsx";
import Print from "./components/Print.jsx";
import Engagement from "./components/Engagement.jsx";
import Process from "./components/Process.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Clients from "./components/Clients.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  const [popup, setPopup] = useState(true);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState(false);

  useReveal();
  useTilt();
  // freeze page scroll while the popup or the full-screen menu is open
  useEffect(() => { document.body.classList.toggle("lock", popup || menu); }, [popup, menu]);

  const showSuccessToast = () => {
    setToast(true);
    window.setTimeout(() => setToast(false), 3000);
  };

  return (
    <>
      <ScrollUi />
      <Cursor />
      {toast && (
        <div className="success-pop" role="status" aria-live="polite">
          <div className="sp-ic">
            <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23" /><path d="M14 27l8 8 16-17" /></svg>
          </div>
          <p>Thank you for your submission! Our team will contact you shortly.</p>
        </div>
      )}
      {popup && <LeadPopup onClose={() => setPopup(false)} onSuccess={showSuccessToast} />}
      <Nav menuOpen={menu} setMenuOpen={setMenu} />
      <main>
        <Hero />
        <Ticker words={TICKER_A} />
        <About />
        <Services />
        <Work />
        <Print />
        <Engagement />
        <Process />
        <WhyUs />
        <Clients />
        <Faq />
        <Ticker words={TICKER_B} reverse />
        <Contact onSuccess={showSuccessToast} />
      </main>
      <Footer />
      <Chatbot popupOpen={popup} />
    </>
  );
}
