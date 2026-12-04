import { buildPromptV4, seedForSheet } from "../site-engine/prompt-v4";

export type V4LlmParams = {
  system: string;
  user: string;
  maxTokens: number;
  temperature: number;
};

export type V4Result = { html: string; recap: Record<string, any> };

export function parseSiteV4Output(raw: string): V4Result | null {
  const clean = String(raw ?? "").replace(/```(?:html)?/gi, "").trim();
  const start = clean.toLowerCase().indexOf("<!doctype html");
  const end = clean.toLowerCase().lastIndexOf("</html>");
  if (start < 0 || end < 0 || end <= start) return null;
  let html = clean.slice(start, end + "</html>".length);
  if (!html.includes("gosite-site-engine/v4")) {
    html = html.replace(/<head[^>]*>/i, (match) => `${match}<meta name="generator" content="gosite-site-engine/v4">`);
  }
  const tail = clean.slice(end + "</html>".length).trim();
  let recap: Record<string, any> = {};
  const match = tail.match(/\{[\s\S]*\}/);
  if (match) {
    try { recap = JSON.parse(match[0]); } catch { recap = {}; }
  }
  return { html, recap };
}

export async function generateSiteV4(
  sheet: Record<string, string>,
  opts: { llm: (p: V4LlmParams) => Promise<string | null> },
): Promise<V4Result> {
  const seed = seedForSheet(sheet);
  const user = buildPromptV4(sheet, seed);
  const raw = await opts.llm({
    system: "Tu es un développeur front-end senior. Tu produis exactement le HTML demandé, sans texte autour.",
    user,
    maxTokens: 8000,
    temperature: 0.7,
  });
  if (!raw) throw new Error("[coder-v4] LLM indisponible");
  const parsed = parseSiteV4Output(raw);
  if (!parsed) throw new Error(`[coder-v4] sortie HTML invalide — début=${String(raw ?? "").slice(0, 160).replace(/\s+/g, " ")} fin=${String(raw ?? "").slice(-160).replace(/\s+/g, " ")}`);
  return parsed;
}
