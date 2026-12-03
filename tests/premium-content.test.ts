import { serviceIconFor } from "./_lib/icons.ts";
import { sanitizePremiumSpec } from "./_lib/content-sanitize.ts";
import { premiumSpecFixture, specSheet } from "./spec-fixture.ts";
import { renderFullSite } from "./_lib/render.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

check("icône barber", serviceIconFor("Coupe Signature", "barbershop").includes("<svg"));
check("pas d'initiale", !serviceIconFor("Débouchage", "plumbing").includes(">D<"));
check("icônes variées par service", serviceIconFor("Urgence Fuite d'Eau", "plumbing") !== serviceIconFor("Entretien Chaudière", "plumbing"));

const spec = JSON.parse(JSON.stringify(premiumSpecFixture)) as Record<string, any>;
spec.homeSections.push({ type: "testimonials", title: "Avis", items: [{ name: "Alexandre", text: "Génial", rating: 5 }] });
spec.homeSections.push({ type: "trust", title: "Confiance", items: [{ value: "100 %", label: "Satisfaction" }] });
const clean = sanitizePremiumSpec(spec, specSheet);
check("témoignages sans note réelle retirés", !clean.homeSections.some((s: any) => s.type === "testimonials"));
const cleanRated = sanitizePremiumSpec(spec, { ...specSheet, GOOGLE_RATING: "4.8", REVIEW_COUNT: "64" });
check("témoignages même avec note réelle retirés", !cleanRated.homeSections.some((s: any) => s.type === "testimonials"));
check("chiffre inventé retiré", !clean.homeSections.some((s: any) => s.type === "trust" && s.items.some((i: any) => /100\s*%/.test(i.value))));
const html = renderFullSite(spec, { ...specSheet, GOOGLE_RATING: "", REVIEW_COUNT: "" })["index.html"] ?? "";
check("rendu sans témoignage inventé", !html.includes("Alexandre"));

const minimal = sanitizePremiumSpec({
  ...premiumSpecFixture,
  homeSections: premiumSpecFixture.homeSections.filter((s) => s.type === "hero" || s.type === "services" || s.type === "contact"),
} as Record<string, any>, specSheet);
const types = minimal.homeSections.map((s: any) => s.type);
check("sections complètes", ["hero", "trust", "services", "process", "gallery", "about", "faq", "contact"].every((t) => types.includes(t)));

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
