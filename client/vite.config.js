import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development the React app runs on :5173 and proxies /api to the Express server on :3001.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    allowedHosts: ["5173-ipbop0h96no4h7pildnka-39e4819c.sg1.manus.computer"],
    proxy: { "/api": "http://localhost:3001" },
  },
  build: { chunkSizeWarningLimit: 900 },
});
