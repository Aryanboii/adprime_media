import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { existsSync } from "node:fs";
import { loadConfig } from "./config.js";
import { createRoutes } from "./routes.js";

const config = loadConfig();
const routes = createRoutes(config);
const app = express();

app.set("trust proxy", 1); // correct client IPs behind Render / Railway / Nginx
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "blob:"],
        connectSrc: ["'self'"],
        scriptSrc: ["'self'"],
      },
    },
  })
);
if (!config.isProd) app.use(cors({ origin: config.clientOrigin }));
app.use(express.json({ limit: "20kb" }));

const chatLimiter = rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: "draft-7", legacyHeaders: false, message: { error: "Too many messages, please slow down." } });
const leadLimiter = rateLimit({ windowMs: 60 * 60_000, limit: 15, standardHeaders: "draft-7", legacyHeaders: false, message: { ok: false, error: "Too many requests, please try again later." } });

app.get("/api/health", routes.health);
app.post("/api/chat", chatLimiter, routes.chat);
app.post("/api/lead", leadLimiter, routes.lead);

// Serve the built React app in production
if (existsSync(config.clientDist)) {
  app.use("/assets", express.static(path.join(config.clientDist, "assets"), { maxAge: "1y", immutable: true }));
  app.use(express.static(config.clientDist, { index: false }));
  app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(path.join(config.clientDist, "index.html")));
}

app.listen(config.port, () => {
  console.log(`Ad Prime Media server on http://localhost:${config.port}`);
  console.log(config.geminiKey ? `Chatbot: Gemini (${config.geminiModel})` : "Chatbot: rule-based fallback (set GEMINI_API_KEY to enable Gemini)");
});
