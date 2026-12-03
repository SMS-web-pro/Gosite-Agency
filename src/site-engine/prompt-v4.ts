export type V4Seed = {
  variant: "even" | "odd";
  paletteVariation: "A" | "B";
  heroPool: "A" | "B";
  primary: string;
  accent: string;
  displayFont: string;
  heroImageId: string;
  aboutImageId: string;
  galleryIds: string[];
};

const PALETTES: Record<string, { a: [string, string]; b: [string, string] }> = {
  barbershop: { a: ["#1C1C2E", "#C9A96E"], b: ["#12121F", "#E8C280"] },
  restaurant: { a: ["#2D1B0E", "#E07B39"], b: ["#1A0F08", "#F59D5E"] },
  plumber: { a: ["#0A2342", "#FF6B35"], b: ["#081A33", "#FF8C5A"] },
  electrician: { a: ["#1A1A1A", "#FFD700"], b: ["#0D0D0D", "#FFC200"] },
  dentist: { a: ["#1B4F72", "#28B463"], b: ["#0E3050", "#1EAD56"] },
  gym: { a: ["#0D0D0D", "#E74C3C"], b: ["#1A0A0A", "#FF6B6B"] },
  spa: { a: ["#3D2B3D", "#F7C59F"], b: ["#2A1D2A", "#FFAA7A"] },
  auto: { a: ["#2B2D42", "#EF233C"], b: ["#1A1C2E", "#FF3F58"] },
  realestate: { a: ["#1A3C5E", "#D4AF37"], b: ["#102840", "#E8C84A"] },
  lawyer: { a: ["#2C3E50", "#C0392B"], b: ["#1A2836", "#E74C3C"] },
  cleaning: { a: ["#005F73", "#94D2BD"], b: ["#004055", "#7EC8B5"] },
  roofing: { a: ["#1A1208", "#E07B1A"], b: ["#0D0A04", "#F59A35"] },
  accounting: { a: ["#1B2631", "#1ABC9C"], b: ["#0F1820", "#16A085"] },
  education: { a: ["#283593", "#F57C00"], b: ["#1A2470", "#FF9800"] },
  landscaping: { a: ["#1B4332", "#95D44A"], b: ["#0F2D1F", "#7EC238"] },
  pet: { a: ["#3A405A", "#FF8C42"], b: ["#252A3E", "#FFA050"] },
  photography: { a: ["#1A1A2E", "#E2B96F"], b: ["#0E0E1F", "#F0C97A"] },
};

const POOLS: Record<string, { A: string[]; B: string[] }> = {
  barbershop: {
    A: ["photo-1503951914875-452162b0f3f1", "photo-1599351431613-d0a9616ce4a4", "photo-1622286342621-4bd5ae4bf2e8"],
    B: ["photo-1585747860715-2ba37e788b70", "photo-1519735337739-8c4bde0b68e2", "photo-1534297635827-0b7cf8374fa2"],
  },
  restaurant: {
    A: ["photo-1414235077428-338989a2e8c0", "photo-1555396273-b5b5c7e7b9c0", "photo-1466978913421-dad2ebd01d17"],
    B: ["photo-1467003909585-2f8a72700288", "photo-1504674900247-0877df9cc836", "photo-1565299624946-b28f40a0ae38"],
  },
  plumber: {
    A: ["photo-1621905251189-08b45d6a269e", "photo-1558618666-fcd25c85cd64", "photo-1504328345606-18bbc8c9d7d1"],
    B: ["photo-1585771724684-38434d0c7abb", "photo-1581244277943-fe4a9cf5b822", "photo-1607472586893-edb57bdc0e39"],
  },
  electrician: {
    A: ["photo-1565514020179-026b5a79d446", "photo-1473341304170-9756ae524b08", "photo-1497366216548-37526070297c"],
    B: ["photo-1558618047-f2e4a5f5d69f", "photo-1486262322536-808efb4d3ea5", "photo-1504328345606-18bbc8c9d7d1"],
  },
  dentist: {
    A: ["photo-1606811971618-4486d14f3f99", "photo-1588776814546-dadfbe4de594", "photo-1559757148-5cce3e3b2d5a"],
    B: ["photo-1598256989800-fe5f95da9787", "photo-1579684385127-1ef15d508118", "photo-1612349317150-e413f6a5b16d"],
  },
  gym: {
    A: ["photo-1534438327276-14e5300c3a48", "photo-1571019613454-1cb2f99b2d8b", "photo-1549060279-7e168fcee0c2"],
    B: ["photo-1583454155184-870eeb4d7242", "photo-1517963629905-0c2d3b4e5b8a", "photo-1599058917212-d750089bc07e"],
  },
  spa: {
    A: ["photo-1540555700478-4be289fbecef", "photo-1515377905703-c4788e51af15", "photo-1560750588-73207b1ef5b1"],
    B: ["photo-1570172619644-54ad16d0a094", "photo-1544161513-0179fe746fd5", "photo-1596755389378-c31d21fd1273"],
  },
  auto: {
    A: ["photo-1625047509248-ec889cbff17f", "photo-1486262322536-808efb4d3ea5", "photo-1530046339160-ce3e530c7d2f"],
    B: ["photo-1487754180451-c456f719a1fc", "photo-1542744094-3a31f272c490", "photo-1619642751034-765dfdf7c58e"],
  },
  realestate: {
    A: ["photo-1560518883-ce09059eeffa", "photo-1568605114967-8130f3a36994", "photo-1582268611958-e85d91e83b44"],
    B: ["photo-1512917774080-9991f1c4c750", "photo-1570129477492-45c003edd2be", "photo-1600585154340-be6161a56a0c"],
  },
  lawyer: {
    A: ["photo-1589829545856-d10d557cf95f", "photo-1521791055366-0d553872098f", "photo-1453945078534-7ab0e4f6f3db"],
    B: ["photo-1555374018-13a8994ab246", "photo-1508611811735-58f86fd4db33", "photo-1507679799987-c73779587ccf"],
  },
  cleaning: {
    A: ["photo-1581578731548-c64695cc6952", "photo-1558618644-3c95a8b67c0f", "photo-1527515637-d83e1d2c0c7b"],
    B: ["photo-1563453392212-326f5e854473", "photo-1628177142898-93e36e4e3a50", "photo-1584820927498-cad0bf5d38f7"],
  },
};

function sectorOf(text: string): string {
  if (/barber|hair|coiff|salon/i.test(text)) return "barbershop";
  if (/restaur|cafe|boulang|bakery|pizza/i.test(text)) return "restaurant";
  if (/plumb|plomb|chauff|hvac/i.test(text)) return "plumber";
  if (/electric/i.test(text)) return "electrician";
  if (/dent|dental|ortho/i.test(text)) return "dentist";
  if (/gym|fitness|sport/i.test(text)) return "gym";
  if (/spa|beauty|massage/i.test(text)) return "spa";
  if (/auto|garage|car/i.test(text)) return "auto";
  if (/real.?estate|immobilier/i.test(text)) return "realestate";
  if (/law|avocat|legal/i.test(text)) return "lawyer";
  if (/clean|nettoy/i.test(text)) return "cleaning";
  if (/roof|toiture/i.test(text)) return "roofing";
  if (/account|comptab/i.test(text)) return "accounting";
  if (/education|school|formation/i.test(text)) return "education";
  if (/landscap|paysag/i.test(text)) return "landscaping";
  if (/pet|animal|chien/i.test(text)) return "pet";
  if (/photo/i.test(text)) return "photography";
  return "plumber";
}

function hash(text: string): number {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export function seedForSheet(sheet: Record<string, string>): V4Seed {
  const name = sheet.BUSINESS_NAME || "Entreprise";
  const city = sheet.CITY || "";
  const letters = name.replace(/[^a-zA-Z]/g, "").length;
  const variant: "even" | "odd" = letters % 2 === 0 ? "even" : "odd";
  const first = (name[0] || "A").toUpperCase();
  const paletteVariation: "A" | "B" = first <= "M" ? "A" : "B";
  const heroPool: "A" | "B" = city.length % 2 === 0 ? "A" : "B";
  const sector = sectorOf(`${sheet.BUSINESS_TYPE || ""} ${sheet.SECTOR || ""} ${sheet.NICHE_LABEL || ""}`);
  const palette = PALETTES[sector] ?? PALETTES.plumber;
  const [primary, accent] = palette[paletteVariation.toLowerCase() as "a" | "b"];
  const pools = POOLS[sector] ?? POOLS.plumber;
  const n = hash(`${name}|${city}`);
  const pick = (arr: string[], offset = 0): string => arr[(n + offset) % arr.length];
  const heroImageId = pick(pools[heroPool]);
  const aboutImageId = pick(pools[heroPool === "A" ? "B" : "A"], 1);
  const galleryIds = [0, 1, 2, 0, 1, 2].map((i, idx) =>
    pick(idx % 2 === 0 ? pools.A : pools.B, i + idx + 1),
  );
  return {
    variant, paletteVariation, heroPool, primary, accent,
    displayFont: variant === "even" ? "Space Grotesk" : "DM Serif Display",
    heroImageId, aboutImageId, galleryIds,
  };
}

export function buildPromptV4(sheet: Record<string, string>, seed: V4Seed): string {
  const v = (key: string): string => (sheet[key] || "none").trim();
  const noEmail = v("EMAIL") === "none";
  const noSocial = v("INSTAGRAM") === "none" && v("FACEBOOK") === "none";
  const emergency = /^(true|1|yes)$/i.test(v("EMERGENCY_24H"));
  const galleryUrls = seed.galleryIds.map((id, i) =>
    `Card ${i + 1}: https://images.unsplash.com/${id}?w=1200&q=85&fit=crop&crop=center`,
  ).join("\n");

  return `THE MOST IMPORTANT RULE: this site must be completely unique. Use the seed below.

CLIENT DATA
BUSINESS_NAME=${v("BUSINESS_NAME")}
BUSINESS_TYPE=${v("BUSINESS_TYPE")}
SECTOR=${v("SECTOR")}
TAGLINE=${v("TAGLINE")}
DESCRIPTION=${v("DESCRIPTION")}
PHONE=${v("PHONE")}
PHONE_LINK=${v("PHONE_LINK")}
EMAIL=${v("EMAIL")}
ADDRESS=${v("ADDRESS")}
CITY=${v("CITY")}
ZIP=${v("ZIP")}
COUNTRY=${v("COUNTRY")}
CURRENCY=${v("CURRENCY")}
MAPS_LINK=${v("MAPS_LINK")}
MAPS_EMBED_URL=${v("MAPS_EMBED_URL")}
HOURS_MON_FRI=${v("HOURS_MON_FRI")}
HOURS_SAT=${v("HOURS_SAT")}
HOURS_SUN=${v("HOURS_SUN")}
GOOGLE_RATING=${v("GOOGLE_RATING")}
GOOGLE_REVIEW_COUNT=${v("GOOGLE_REVIEW_COUNT")}
GOOGLE_CATEGORY=${v("GOOGLE_CATEGORY")}
LANG=${v("LANG")}
LANG_DIRECTION=${v("LANG_DIRECTION")}
LOCALE=${v("LOCALE")}
PAYMENT_METHODS=${v("PAYMENT_METHODS")}
EMERGENCY_24H=${v("EMERGENCY_24H")}
INSTAGRAM=${v("INSTAGRAM")}
FACEBOOK=${v("FACEBOOK")}

UNIQUENESS SEED
variant=${seed.variant} (even=modern, odd=warm)
palette_variation=${seed.paletteVariation}
hero_pool=${seed.heroPool}
primary=${seed.primary}
accent=${seed.accent}
display_font=${seed.displayFont}
hero_image=https://images.unsplash.com/${seed.heroImageId}?w=1920&q=85&fit=crop&crop=center
about_image=https://images.unsplash.com/${seed.aboutImageId}?w=1400&q=85&fit=crop&crop=center
gallery_images:
${galleryUrls}

FALLBACK RULES
- EMAIL=none → no email anywhere, silent removal.
- INSTAGRAM/FACEBOOK=none → no social icons.
- HOURS_SUN=Closed → show "Closed" explicitly in soft red.
- EMERGENCY_24H=false → remove all emergency mentions.
- PRIMARY_COLOR blank → use seeded primary.

PAGE STRUCTURE (single file, anchor links only)
1. Hero: 100vh, 2 columns desktop. Left: ribbon Top Rated in CITY, Google pill, H1 ALWAYS 2 lines with second line in <span class="hero-h1-accent">, tagline, 2 CTAs (call + directions), 3 trust chips. Right: 4 glassmorphism stat cards 2x2. Particles floating, Ken Burns image, overlay <=55%, scroll cue.
2. Trust bar with animated grid background.
3. Services with animated grid background and hover top-line scaleX.
4. About with morphing gradient blob, image from about_image.
5. Stats with diagonal stripe background.
6. Process with numbered steps.
7. Gallery with 6 different Unsplash photos above, morphing blob background, hover overlay with tag + title.
8. Testimonials: Google rating block + carousel with EXACTLY 3 cards visible desktop, 2 tablet, 1 mobile; width computed in JS; 6 reviews, 45+ words each, local names, service tags; autoplay 5.5s, pause on hover, swipe, pill dots.
9. FAQ with animated grid background and one-open accordion.
10. Contact form to Formspree with honeypot, inline errors, success state.
11. Legal modals: Legal Notices 10 sections 600+ words and Privacy Policy 11 sections 600+ words, jurisdiction COUNTRY, X/overlay/ESC close, focus on X.
12. Footer 3 columns with custom SVG logo white, Google badge, social only if available, quick links, legal links, contact + hours table, copyright bar.
13. Floating buttons: WhatsApp green top, Phone accent bottom, tooltips desktop, pulse on phone, both <a>.

ANIMATED BACKGROUNDS: every section has particles, animated grid, morphing blob, diagonal stripes, or pulse rings. No static flat color alone. No SVG wave/curve dividers. Sections connect with padding only, margin 0.

NAVBAR: transparent on hero, glassmorphism after 80px scroll, auto-hide down/reveal up, custom sector SVG logo + name + GOOGLE_CATEGORY, burger mobile slide-in menu.

LOGO: custom inline SVG sector symbol, not a Lucide copy. Wordmark with display font and category subtitle.

OUTPUT: start directly with <!DOCTYPE html>, end with </html>, then one JSON recap line with business, lang, schema, variant, hero_image_pool, hero_image_id, about_image_id, gallery_ids, primary, accent, display_font, whatsapp_number, sections:13. No markdown, no explanation, no placeholders.
Write the complete HTML with inline CSS and vanilla JS. Use LANG=${v("LANG")} everywhere. Never mix languages.`;
}
