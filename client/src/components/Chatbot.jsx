import { useCallback, useEffect, useRef, useState } from "react";
import { sendChat } from "../api.js";
import Mascot from "./Mascot.jsx";

const MENU = [["🎯", "Get a free audit"], ["🛠️", "Explore services"], ["💬", "Pricing & budget"], ["📞", "Talk to the team"]];
const AFTER_LEAD = ["See our work", "Explore services"];
const SORRY = "Sorry, I'm having trouble connecting right now. You can call +91 7982834876 or use the contact form below and the team will get back to you.";

let uid = 0;
const mk = (role, text, extra = {}) => ({ id: ++uid, role, text, ...extra });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Prime AI — floating assistant.
 * Free-text and chips are sent to POST /api/chat (Gemini on the server); "See our work" / "Explore services"
 * are handled locally by scrolling the page.
 */
export default function Chatbot({ popupOpen }) {
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");

  const msgsRef = useRef([]);
  const list = useRef(null);
  const state = useRef({ greeted: false, leadSaved: false, nudges: 0, bubbleShown: false });

  const commit = useCallback((fn) => { msgsRef.current = fn(msgsRef.current); setMsgs(msgsRef.current); }, []);
  const push = useCallback((m) => commit((all) => [...all, m]), [commit]);
  const clearChips = useCallback(() => commit((all) => all.map((m) => (m.chips ? { ...m, chips: undefined, cards: false } : m))), [commit]);

  const botSay = useCallback(async (text, extra, delay = 650) => {
    setTyping(true);
    await sleep(delay);
    setTyping(false);
    push(mk("assistant", text, extra));
  }, [push]);

  const goSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (innerWidth < 700) setOpen(false);
  };

  const send = useCallback(async (raw) => {
    const text = raw.trim();
    if (!text) return;
    clearChips();
    push(mk("user", text));

    // local actions (no API call needed)
    if (/^see our work$/i.test(text)) { goSection("work"); return botSay("Taking you to our work now 👀 Want a free audit for your brand too?", { chips: ["Yes, book my audit"] }); }
    if (/^explore services$/i.test(text)) { goSection("services"); return botSay("Here are our five service areas. Want a free audit to see where to start?", { chips: ["Yes, book my audit", "Maybe later"] }); }

    setTyping(true);
    try {
      const history = msgsRef.current.map(({ role, text: t }) => ({ role, text: t }));
      const { reply, leadSaved } = await sendChat(history);
      setTyping(false);
      if (leadSaved) state.current.leadSaved = true;
      push(mk("assistant", reply, leadSaved ? { chips: AFTER_LEAD } : {}));
    } catch {
      setTyping(false);
      push(mk("assistant", SORRY));
    }
  }, [botSay, clearChips, push]);

  // first open: greeting + action cards
  useEffect(() => {
    if (!open || state.current.greeted) return;
    state.current.greeted = true;
    (async () => {
      await botSay("Hey! 👋 I'm Prime AI, the assistant for Ad Prime Media.");
      await botSay("I can help with services, pricing, or booking a free marketing audit. What would you like to do?", { chips: MENU.map((m) => m[1]), cards: true }, 800);
    })();
  }, [open, botSay]);

  // gentle follow-ups when the visitor goes quiet (max 2)
  useEffect(() => {
    const s = state.current;
    const last = msgs[msgs.length - 1];
    if (!open || typing || s.leadSaved || s.nudges >= 2 || !last || last.role !== "assistant") return;
    const t = setTimeout(() => {
      s.nudges += 1;
      push(s.nudges === 1
        ? mk("assistant", "Still there? 🙂 Your free audit is zero-obligation — want me to set it up?", { chips: ["Yes, book my audit", "Not now"] })
        : mk("assistant", "No rush! You can also call us anytime on +91 7982834876."));
    }, s.nudges ? 25000 : 18000);
    return () => clearTimeout(t);
  }, [msgs, open, typing, push]);

  // one-time speech bubble after the popup is gone
  useEffect(() => {
    const s = state.current;
    if (popupOpen || s.bubbleShown) return;
    const t = setTimeout(() => {
      if (state.current.greeted) return;
      s.bubbleShown = true;
      setBubble(true);
      setTimeout(() => setBubble(false), 8000);
    }, 14000);
    return () => clearTimeout(t);
  }, [popupOpen]);

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }); }, [msgs, typing, open]);

  const lastChipsId = [...msgs].reverse().find((m) => m.chips)?.id;

  return (
    <div id="ai">
      <div id="bub" className={bubble && !open ? "on" : ""} onClick={() => { setBubble(false); setOpen(true); }}><b>Hi! 👋</b> Want a free marketing audit?</div>

      <div id="chat" className={open ? "on" : ""} role="dialog" aria-label="Chat with Prime AI">
        <header>
          <div className="av2">
            <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true">
              <rect x="5" y="9" width="30" height="24" rx="9" fill="#ff5a1f" stroke="#fff" strokeWidth="2" />
              <rect x="9" y="13" width="22" height="14" rx="6" fill="#0b0b0b" />
              <rect x="14" y="16" width="4" height="7" rx="2" fill="#fff" /><rect x="22" y="16" width="4" height="7" rx="2" fill="#fff" />
              <path d="M15 9L20 3L25 9" stroke="#ffd23f" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div><b>Prime AI</b><small>Online · replies instantly</small></div>
          <span id="cx" role="button" tabIndex={0} aria-label="Close chat" onClick={() => setOpen(false)} onKeyDown={(e) => e.key === "Enter" && setOpen(false)}>✕</span>
        </header>

        <div id="msg" ref={list} aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} style={{ display: "contents" }}>
              {m.role === "assistant" ? (
                <div className="row"><span className="av3" /><div className="m b">{m.text}</div></div>
              ) : (
                <div className="m u">{m.text}</div>
              )}
              {m.chips && m.id === lastChipsId && (
                <div className={"qr" + (m.cards ? " cards" : "")}>
                  {m.chips.map((c, i) => (
                    <button key={c} type="button" onClick={() => send(c)}>{m.cards ? <><span>{MENU[i][0]}</span>{c}</> : c}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && <div className="m b tp"><i /><i /><i /></div>}
        </div>

        <form id="cf" onSubmit={(e) => { e.preventDefault(); const v = input; setInput(""); send(v); }}>
          <input id="ci" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message…" autoComplete="off" enterKeyHint="send" maxLength={500} />
          <button aria-label="Send">↑</button>
        </form>
      </div>

      <a id="wa" className={open ? "off" : ""} href={"https://wa.me/919354159729?text=" + encodeURIComponent("Hi Ad Prime Media, I'd like a free marketing audit.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16.04 4C9.4 4 4.02 9.37 4.02 16c0 2.12.55 4.2 1.6 6.03L4 28l6.14-1.6A12 12 0 0 0 16.04 28C22.67 28 28.06 22.63 28.06 16S22.67 4 16.04 4Zm0 21.9c-1.8 0-3.56-.49-5.1-1.4l-.37-.22-3.64.95.97-3.55-.24-.37A9.9 9.9 0 0 1 6.1 16c0-5.46 4.46-9.9 9.94-9.9 5.47 0 9.92 4.44 9.92 9.9s-4.45 9.9-9.92 9.9Zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.13 4.53.72.31 1.28.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>
        <span>WhatsApp us</span>
      </a>

      <button id="orb" aria-label="Chat with Prime AI" onClick={() => { setBubble(false); setOpen((o) => !o); }}>
        <Mascot />
      </button>
    </div>
  );
}
