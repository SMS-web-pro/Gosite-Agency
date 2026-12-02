import { buildPremiumSpecFromClientData, needsPremiumRefresh } from "./_lib/migrate-premium.ts";
import { SiteSpecSchema } from "./_lib/site-spec.schema.ts";
import { renderFullSite } from "./_lib/render.ts";
import { premiumSpecFixture, specFixture, specSheet } from "./spec-fixture.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const compliantHtml = renderFullSite(premiumSpecFixture, specSheet)["index.html"] ?? "";
const legacyHtml = renderFullSite(specFixture, specSheet)["index.html"] ?? "";
check("ancien sans design à migrer", needsPremiumRefresh(null, legacyHtml, specSheet) === true);
check("v7 conforme pas à migrer", needsPremiumRefresh(premiumSpecFixture, compliantHtml, specSheet) === false);
const withTestimonials = JSON.parse(JSON.stringify(premiumSpecFixture)) as Record<string, any>;
withTestimonials.homeSections.push({ type: "testimonials", title: "Avis", items: [{ name: "Alexandre", text: "Génial", rating: 5 }] });
check("témoignage présent à migrer", needsPremiumRefresh(withTestimonials, compliantHtml, specSheet) === true);
check("v7 non conforme à migrer", needsPremiumRefresh(premiumSpecFixture, compliantHtml.replace(/<svg/g, ""), specSheet) === true);

const rebuilt = buildPremiumSpecFromClientData(specSheet);
check("spec reconstruit valide", SiteSpecSchema.safeParse(rebuilt).success);
check("spec reconstruit guide", rebuilt.design?.paletteMode === "guide" && rebuilt.design?.hero === "immersive-full");

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
