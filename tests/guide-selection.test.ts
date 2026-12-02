import { selectGuideForClient, styleGuideFullPrompt, styleGuidesPrompt } from "./_lib/style-guides.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

check("barber → craft", selectGuideForClient({ BUSINESS_TYPE: "barbershop" }) === "craft-scrapbook");
check("plomberie → basis", selectGuideForClient({ BUSINESS_TYPE: "plumbing" }) === "basis-technical");
check("tech → ai", selectGuideForClient({ BUSINESS_TYPE: "saas" }) === "ai-brutalist");
check("défaut", selectGuideForClient({}) === "calendly-navy");
check("dentaire pas brutalist", selectGuideForClient({ BUSINESS_TYPE: "dentaire", NICHE_LABEL: "Dentiste / Médical" }) === "calendly-navy");
check("vétérinaire pas brutalist", selectGuideForClient({ BUSINESS_TYPE: "vétérinaire" }) === "calendly-navy");
check("prompt guide unique", styleGuidesPrompt("calendly-navy").includes("calendly-navy") && !styleGuidesPrompt("calendly-navy").includes("ai-brutalist"));
check("guide complet", styleGuideFullPrompt("calendly-navy").includes("--color-ink-navy") && styleGuideFullPrompt("calendly-navy").includes("Do"));

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
