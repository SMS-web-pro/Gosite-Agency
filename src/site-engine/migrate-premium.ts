import { assertSiteQuality } from "./quality";
import { sanitizePremiumSpec } from "./content-sanitize";

const slug = (value: string): string =>
  String(value || "prestation").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "prestation";

const hex = (value: string | undefined, fallback: string): string =>
  /^#[0-9a-fA-F]{6}$/.test(String(value ?? "")) ? String(value) : fallback;

const cut = (value: string, max: number): string => String(value ?? "").slice(0, max);

function businessModel(type: string): string {
  if (/barber|hair|coiff|salon|beaut|spa/i.test(type)) return "wellness";
  if (/restaur|cafe|boulang|bakery/i.test(type)) return "restaurant";
  if (/gym|fitness|sport/i.test(type)) return "membership";
  if (/plumb|chauff|water|electric|peint|renov/i.test(type)) return "contractor";
  if (/shop|retail|boutique|store/i.test(type)) return "retail";
  if (/ecole|school|education|formation/i.test(type)) return "education";
  if (/dent|medic|doctor|clinic/i.test(type)) return "professional";
  return "professional";
}

function serviceItems(sheet: Record<string, string>): Array<{ title: string; slug: string; shortDesc: string; icon: string }> {
  try {
    const parsed = JSON.parse(sheet.SERVICES || "[]");
    if (Array.isArray(parsed) && parsed.length >= 3) {
      return parsed.slice(0, 6).map((s: any) => ({
        title: cut(String(s?.title ?? "Prestation"), 50),
        slug: slug(String(s?.slug ?? s?.title ?? "prestation")),
        shortDesc: cut(String(s?.short ?? s?.shortDesc ?? s?.desc ?? "Prestation sur mesure."), 120),
        icon: "",
      }));
    }
  } catch { /* fiche vide */ }
  const trade = sheet.NICHE_LABEL || sheet.BUSINESS_TYPE || "prestation";
  return [1, 2, 3].map((n) => ({
    title: cut(`${trade} — prestation ${n}`, 50),
    slug: slug(`${trade}-${n}`),
    shortDesc: cut(`Accompagnement professionnel pour ${trade.toLowerCase()}.`, 120),
    icon: "",
  }));
}

export function mergeBundleImages(
  oldBundle: Record<string, string>,
  newBundle: Record<string, string>,
): Record<string, string> {
  const out = { ...newBundle };
  for (const [key, value] of Object.entries(oldBundle ?? {})) {
    if (key.startsWith("images/") && value) out[key] = value;
  }
  return out;
}

export function specForRefresh(
  spec: Record<string, any> | null,
  sheet: Record<string, string>,
  force = false,
): Record<string, any> {
  if (force && spec?.design) return sanitizePremiumSpec(spec, sheet);
  return buildPremiumSpecFromClientData(sheet);
}

export function needsPremiumRefresh(
  spec: Record<string, any> | null,
  html: string,
  sheet: Record<string, string> = {},
  force = false,
): boolean {
  if (force) return true;
  if (!spec || !spec.design || !html.includes('data-guide=') || !html.includes('data-motion=')) return true;
  if (Array.isArray(spec.homeSections) && spec.homeSections.some((s: any) => s?.type === "testimonials")) return true;
  if (html.includes('class="testimonial-card"')) return true;
  return assertSiteQuality(spec, sheet, html).length > 0;
}

export function buildPremiumSpecFromClientData(sheet: Record<string, string>): Record<string, any> {
  const name = sheet.BUSINESS_NAME || "Entreprise";
  const city = sheet.CITY || "";
  const type = sheet.BUSINESS_TYPE || "business";
  const rating = Number(sheet.GOOGLE_RATING ?? 0) || 0;
  const reviews = Number(sheet.REVIEW_COUNT ?? 0) || 0;
  const services = serviceItems(sheet);
  const base = `${name}${city ? ` à ${city}` : ""}`;
  const slugBase = slug(name);
  const story = [
    cut(`${name}, ${sheet.NICHE_LABEL || type}${city ? ` à ${city}` : ""}.`, 400),
    cut(sheet.DESCRIPTION || sheet.TAGLINE || "Un service de qualité, assuré par des professionnels.", 400),
  ];

  return {
    lang: (sheet.LANG || "fr").slice(0, 5),
    dir: sheet.LANG_DIR === "rtl" ? "rtl" : "ltr",
    businessModel: businessModel(type),
    palette: {
      primary: hex(sheet.PRIMARY_COLOR, "#0B2545"),
      accent: hex(sheet.ACCENT_COLOR, "#FF6B35"),
      neutralBg: "#F8FAFC",
      textDark: "#0F172A",
      textLight: "#FFFFFF",
    },
    fontPairing: "inter+cabinet",
    borderRadius: "rounded",
    design: { styleGuide: "calendly-navy", hero: "immersive-full", motion: "balanced", paletteMode: "guide" },
    homeSections: [
      {
        type: "hero", style: "immersive", eyebrow: cut(sheet.NICHE_LABEL || type, 48),
        headline: cut(base, 80),
        subheadline: cut(sheet.TAGLINE || sheet.DESCRIPTION || `${name} vous accompagne avec professionnalisme.`, 200),
        primaryCta: { label: "Nous contacter", action: "form" },
        secondaryCta: { label: "Appeler", action: "link" },
        chips: [cut(`${sheet.NICHE_LABEL || type}`, 40), "Contact direct", cut(city || "Sur mesure", 40)].slice(0, 6),
      },
      { type: "services", title: "Nos prestations", layout: "grid-3", items: services },
      {
        type: "trust", title: "Confiance",
        items: [
          { value: cut(rating > 0 ? `${rating}/5` : (city || "Local"), 10), label: "Note Google" },
          { value: cut(String(reviews || 0), 10), label: "Avis publics" },
          { value: cut(city || "Sur mesure", 10), label: "Secteur" },
        ],
      },
      {
        type: "about", title: `À propos de ${cut(name, 40)}`, paragraphs: story,
        highlights: [{ value: cut(city || "Local", 10), label: "Secteur" }, { value: cut(type, 10), label: "Expertise" }],
      },
      {
        type: "process", title: "Notre méthode", layout: "numbered",
        steps: [
          { title: "Prise de contact", desc: "Échangez sur votre besoin et vos contraintes." },
          { title: "Diagnostic", desc: "Évaluation claire et devis avant toute intervention." },
          { title: "Réalisation", desc: "Intervention soignée et suivi jusqu'à la finition." },
        ],
      },
      { type: "contact", title: "Contact", formFields: ["name", "email", "phone", "message", "service-select"], showMap: Boolean(sheet.MAPS_LINK || sheet.MAPS_EMBED) },
    ],
    servicePages: services.slice(0, 3).map((s) => ({
      slug: s.slug, title: s.title,
      metaDescription: cut(`${s.shortDesc} — ${name}${city ? ` à ${city}` : ""}.`, 160),
      heroSubtitle: cut(s.shortDesc, 200),
      paragraphs: [cut(s.shortDesc, 400), cut(`${name} intervient${city ? ` à ${city}` : ""} avec sérieux et transparence.`, 400)],
      bullets: ["Accompagnement sur mesure", "Conditions précisées avant intervention", "Suivi jusqu'à la finition"],
      cta: { label: "Demander un devis", action: "form" },
      relatedServices: services.filter((x) => x.slug !== s.slug).slice(0, 2).map((x) => x.slug),
    })),
    aboutPage: {
      metaTitle: cut(`À propos — ${name}`, 60),
      metaDescription: cut(story[1], 160),
      story,
      mission: cut(sheet.DESCRIPTION || sheet.TAGLINE || "Offrir un service professionnel et transparent.", 300),
      values: [
        { title: "Transparence", desc: "Des prix et des étapes clairs avant toute intervention." },
        { title: "Qualité", desc: "Un travail soigné, réalisé avec du matériel professionnel." },
        { title: "Réactivité", desc: "Une réponse rapide et un suivi jusqu'à la finition." },
      ],
    },
    privacyPage: {
      title: "Confidentialité", lastUpdated: new Date().toISOString().slice(0, 10),
      sections: [
        { heading: "Données collectées", content: "Les informations transmises via le formulaire servent uniquement à répondre à votre demande." },
        { heading: "Utilisation", content: "Elles ne sont ni revendues ni utilisées à des fins publicitaires." },
        { heading: "Vos droits", content: "Vous pouvez demander l'accès, la rectification ou la suppression de vos données." },
      ],
    },
    termsPage: {
      title: "Conditions", lastUpdated: new Date().toISOString().slice(0, 10),
      sections: [
        { heading: "Prestations", content: "Les prestations sont décrites dans le devis accepté avant intervention." },
        { heading: "Conditions", content: "Les conditions de chaque prestation sont précisées avant acceptation." },
        { heading: "Responsabilité", content: "Chaque intervention est réalisée selon les règles de l'art et les normes en vigueur." },
      ],
    },
    metaTitle: cut(`${name} — ${sheet.NICHE_LABEL || type}${city ? ` à ${city}` : ""}`, 60),
    metaDescription: cut(sheet.DESCRIPTION || `${name}${city ? ` à ${city}` : ""} : prestations professionnelles et devis gratuit.`, 160),
    ogDescription: cut(sheet.TAGLINE || story[1], 200),
    slug: slugBase,
  };
}
