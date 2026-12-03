import { buildPremiumSpecFromClientData, mergeBundleImages, needsPremiumRefresh, specForRefresh } from "./_lib/migrate-premium.ts";
import { SiteSpecSchema } from "./_lib/site-spec.schema.ts";
import { renderFullSite } from "./_lib/render.ts";
import { premiumSpecFixture, specFixture, specSheet } from "./spec-fixture.ts";
import { sanitizePremiumSpec } from "./_lib/content-sanitize.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const cleanSpec = sanitizePremiumSpec(premiumSpecFixture as Record<string, any>, specSheet);
const compliantHtml = renderFullSite(cleanSpec as never, specSheet)["index.html"] ?? "";
const legacyHtml = renderFullSite(specFixture, specSheet)["index.html"] ?? "";
check("ancien sans design à migrer", needsPremiumRefresh(null, legacyHtml, specSheet) === true);
check("v7 conforme pas à migrer", needsPremiumRefresh(cleanSpec, compliantHtml, specSheet) === false);
check("force redéploie un site conforme", needsPremiumRefresh(cleanSpec, compliantHtml, specSheet, true) === true);
check("force conserve le spec existant", specForRefresh(cleanSpec, specSheet, true).metaTitle === cleanSpec.metaTitle);
check("sans spec on reconstruit", specForRefresh(null, specSheet, false).design?.paletteMode === "guide");
const withTestimonials = JSON.parse(JSON.stringify(premiumSpecFixture)) as Record<string, any>;
withTestimonials.homeSections.push({ type: "testimonials", title: "Avis", items: [{ name: "Alexandre", text: "Génial", rating: 5 }] });
check("témoignage présent à migrer", needsPremiumRefresh(withTestimonials, compliantHtml, specSheet) === true);
check("v7 non conforme à migrer", needsPremiumRefresh(premiumSpecFixture, compliantHtml.replace(/<svg/g, ""), specSheet) === true);

const rebuilt = buildPremiumSpecFromClientData(specSheet);
check("spec reconstruit valide", SiteSpecSchema.safeParse(rebuilt).success);
check("spec reconstruit guide", rebuilt.design?.paletteMode === "guide" && rebuilt.design?.hero === "immersive-full");
const merged = mergeBundleImages(
  { "index.html": "old", "images/hero.jpg": "HERO", "images/work-1.jpg": "WORK" },
  { "index.html": "new" },
);
check("images conservées après migration", merged["images/hero.jpg"] === "HERO" && merged["images/work-1.jpg"] === "WORK");

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
