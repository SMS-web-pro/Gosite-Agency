import { generateSiteV4, parseSiteV4Output } from "./_lib/site-generator-v4.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const raw = '```html\n<!DOCTYPE html><html><head></head><body>ok</body></html>\n```\n{"business":"Test","lang":"fr","sections":13}';
const parsed = parseSiteV4Output(raw);
check("html extrait", parsed?.html.startsWith("<!DOCTYPE html><html><head>") && parsed?.html.includes("</html>"));
check("marqueur v4 injecté", parsed?.html.includes('gosite-site-engine/v4'));
check("récap parsé", parsed?.recap.business === "Test" && parsed?.recap.sections === 13);
check("fences retirées", !parsed?.html.includes("```"));

const out = await generateSiteV4(
  { BUSINESS_NAME: "Atlas", BUSINESS_TYPE: "plumbing", CITY: "Lyon", LANG: "fr" },
  { llm: async (p) => { check("prompt complet", p.user.includes("UNIQUENESS SEED")); return raw; } },
);
check("génération OK", out.html.startsWith("<!DOCTYPE html>") && out.recap.sections === 13);

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
