/**
 * Minimal Gemini REST client (no SDK needed, Node 18+ global fetch).
 * Docs: https://ai.google.dev/api/generate-content
 */
export class GeminiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "GeminiError";
    this.status = status;
  }
}

export async function generateContent({
  apiKey,
  model,
  baseUrl,
  system,
  contents,
  tools,
  temperature = 0.7,
  maxOutputTokens = 1024,
  timeoutMs = 20000,
}) {
  const url = `${baseUrl}/models/${encodeURIComponent(model)}:generateContent`;
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents,
    generationConfig: { temperature, maxOutputTokens },
  };
  if (tools?.length) body.tools = tools;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new GeminiError(`Gemini API ${res.status}: ${detail.slice(0, 300)}`, res.status);
  }
  return res.json();
}
