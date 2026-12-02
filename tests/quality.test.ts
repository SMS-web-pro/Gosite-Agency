import { assertSiteQuality } from "./_lib/quality.ts";
import { renderFullSite } from "./_lib/render.ts";
import { premiumSpecFixture, specFixture, specSheet } from "./spec-fixture.ts";
import { sanitizePremiumSpec } from "./_lib/content-sanitize.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const cleanSpec = sanitizePremiumSpec(premiumSpecFixture as Record<string, any>, specSheet);
const html = renderFullSite(cleanSpec as never, specSheet)["index.html"] ?? "";
check("site conforme", assertSiteQuality(cleanSpec, specSheet, html).length === 0);
check("logo texte rejeté", assertSiteQuality(cleanSpec, specSheet, html.replace(/<svg/g, "")).some((e) => /logo/i.test(e)));
const withTestimonials = JSON.parse(JSON.stringify(premiumSpecFixture)) as Record<string, any>;
withTestimonials.homeSections.push({ type: "testimonials", title: "Avis", items: [{ name: "Alexandre", text: "Génial", rating: 5 }] });
check("témoignage inventé rejeté", assertSiteQuality(withTestimonials, { GOOGLE_RATING: "", REVIEW_COUNT: "" }, html).some((e) => /témoignage/i.test(e)));
check("témoignage même avec note réelle rejeté", assertSiteQuality(withTestimonials, specSheet, html).some((e) => /témoignage/i.test(e)));
check("tel invalide rejeté", assertSiteQuality(cleanSpec, specSheet, html.replace('href="tel:', 'href="tel:bad ')).some((e) => /tel/i.test(e)));
const withClaim = JSON.parse(JSON.stringify(premiumSpecFixture)) as Record<string, any>;
withClaim.aboutPage.values[0].desc = "15+ années d'expérience";
check("chiffre inventé dans about rejeté", assertSiteQuality(withClaim, specSheet, html).some((e) => /inventé/i.test(e)));
check("legacy sans design non concerné", assertSiteQuality(null, specSheet, renderFullSite(specFixture, specSheet)["index.html"] ?? "").length === 0);

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
