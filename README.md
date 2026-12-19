# Ad Prime Media — React + Node.js + Gemini

Single-page marketing site (React 18 + Vite) with an Express API that powers
**Prime AI**, the website chatbot (Google Gemini), and stores form / chatbot leads.

```
adprime-app/
├─ client/                 React app (Vite)
│  └─ src/
│     ├─ components/       Nav, Hero, Services, Print (brand system + gallery), Clients, Chatbot, LeadPopup …
│     ├─ data/             content.js (all copy), clients.js (logo list)
│     ├─ hooks/            useReveal, useTilt, useScrollSpy
│     ├─ assets/           gallery photos, logo, colourised client logos
│     └─ styles/           site.css (design system + all sections), extra.css
└─ server/                 Express API
   └─ src/
      ├─ index.js          app wiring: helmet, CORS (dev), rate limits, serves client/dist in production
      ├─ routes.js         POST /api/chat, POST /api/lead, GET /api/health
      ├─ chat.js           Gemini conversation + function calling (save_lead tool)
      ├─ ai/gemini.js      tiny REST client for generateContent
      ├─ prompts.js        ← the chatbot's knowledge + behaviour (edit this)
      ├─ leads.js          validation + storage (JSONL file + optional webhook)
      └─ fallback.js       rule-based answers if no API key / Gemini is down
```

## 1. Run it locally

Requires Node 18.17+.

```bash
npm run install:all            # installs root, server and client dependencies
cp .env.example server/.env    # then put your key in server/.env
npm run dev                    # API on :3001, site on http://localhost:5173
```

Get a Gemini key (free tier available) at <https://aistudio.google.com/apikey> and set `GEMINI_API_KEY`.
Without a key the chatbot still works in rule-based fallback mode, so the site never breaks.
Change the model with `GEMINI_MODEL` (default `gemini-2.5-flash`).

## 2. Production (one Node service)

```bash
npm run build                  # builds client/dist
NODE_ENV=production npm start  # Express serves the API and the built React app on $PORT
```

Works on Render, Railway, Fly.io, a VPS (behind Nginx) — set the same variables from `.env.example`.
The Gemini key stays on the server; the browser only talks to `/api/*`.

## 3. How the chatbot works

1. The widget (`client/src/components/Chatbot.jsx`) sends the conversation to `POST /api/chat`.
2. `server/src/chat.js` calls Gemini with the system prompt in `prompts.js` and a `save_lead` tool.
3. When a visitor has given their name + phone and agreed to be called, Gemini calls `save_lead`;
   the server saves the lead, feeds the result back to the model and returns the final friendly reply.
4. If the key is missing or Gemini errors/times out, the visitor gets a sensible rule-based answer instead of an error.

To change what the bot knows or how it talks, edit **`server/src/prompts.js`** only.
To use a different provider (OpenAI, Claude, …) replace `server/src/ai/gemini.js` and the tool format in `chat.js`.

## 4. Leads

* Popup form, contact form and chatbot all end up in `server/data/leads.jsonl` (one JSON object per line).
* Set `LEAD_WEBHOOK_URL` to forward every lead to Zapier / Make / Google Sheets (Apps Script) / a CRM.
* Validation (name, phone ≥ 8 digits, optional e-mail, privacy consent) lives in `server/src/leads.js`.
* Rate limits: 20 chat messages/min and 15 lead submissions/hour per IP (`server/src/index.js`).

## 5. Tests

```bash
npm test      # server: mock Gemini API → text reply, function-calling lead save, fallbacks, validation
```

## 6. Things to know / edit

* **Copy** is in `client/src/data/content.js`; section components are in `client/src/components`.
* **Styles**: `site.css` is the stylesheet from the approved prototype (layered; later rules intentionally override earlier ones). The React markup keeps the same ids/classes so the design is pixel-identical.
* **Client logos** were colourised from grayscale screenshots (brand-colour approximations). Replace the PNGs in `client/src/assets/logos/` with official files when you have them.
* **Chatbot facts / "call within 30 minutes (business hours)"** are assumptions in `prompts.js` — confirm with the agency.
* The hero ad-card numbers (ROAS 4.8x, "50+ brands", etc.) are demo content.
* Instagram reels are not included: Instagram does not allow embedding/downloading them automatically. Add reels as `.mp4` files and a small `<video>` section if wanted.
