const INVENTED_STAT = /100\s*%|\+\s*\d|\b\d+\s*(clients|ans|années|interventions|prestations|garantie)/gi;

const REQUIRED_SECTIONS = ["hero", "trust", "services", "process", "gallery", "about", "faq", "contact"] as const;

function sheetServices(sheet: Record<string, string>): Array<{ title: string; shortDesc: string }> {
  try {
    const parsed = JSON.parse(sheet.SERVICES || "[]");
    if (Array.isArray(parsed) && parsed.length >= 3) {
      return parsed.slice(0, 6).map((s: any) => ({
        title: String(s?.title ?? "Prestation").slice(0, 50),
        shortDesc: String(s?.short ?? s?.shortDesc ?? s?.desc ?? "Prestation sur mesure.").slice(0, 120),
      }));
    }
  } catch { /* fiche vide */ }
  return [1, 2, 3, 4].map((n) => ({ title: `Prestation ${n}`, shortDesc: "Accompagnement professionnel sur mesure." }));
}

function requiredSection(type: string, sheet: Record<string, string>, services: Array<{ title: string; shortDesc: string }>): Record<string, any> {
  const name = sheet.BUSINESS_NAME || "Entreprise";
  const city = sheet.CITY || "";
  switch (type) {
    case "trust":
      return { type, title: "Confiance", items: [
        { value: String(sheet.GOOGLE_RATING || city || "Local").slice(0, 10), label: "Note ou secteur" },
        { value: String(sheet.REVIEW_COUNT || "0").slice(0, 10), label: "Avis publics" },
        { value: (sheet.HOURS_WEEKDAY || "Sur rendez-vous").slice(0, 10), label: "Disponibilité" },
      ] };
    case "process":
      return { type, title: "Notre méthode", layout: "numbered", steps: [
        { title: "Prise de contact", desc: "Décrivez votre besoin par téléphone ou par formulaire." },
        { title: "Évaluation", desc: "Nous précisons la prestation et les conditions avant intervention." },
        { title: "Réalisation", desc: "Intervention soignée et suivi jusqu'à la finition." },
      ] };
    case "gallery":
      return { type, title: "Nos réalisations", layout: "masonry", captions: services.slice(0, 4).map((s) => s.title.slice(0, 40)) };
    case "about":
      return { type, title: `À propos de ${name.slice(0, 40)}`, paragraphs: [
        String(sheet.DESCRIPTION || sheet.TAGLINE || `${name} accompagne sa clientèle${city ? ` à ${city}` : ""}.`).slice(0, 300),
      ], highlights: [
        { value: (city || "Local").slice(0, 10), label: "Secteur" },
        { value: (sheet.BUSINESS_TYPE || "Expertise").slice(0, 10), label: "Expertise" },
      ] };
    case "faq":
      return { type, title: "Questions fréquentes", items: [
        { question: "Comment nous contacter ?", answer: `Appelez ${sheet.PHONE || sheet.PHONE_LINK || "nous"} ou utilisez le formulaire de contact.` },
        { question: "Où sommes-nous ?", answer: `${sheet.ADDRESS || ""}${city ? `, ${city}` : ""}`.trim() || "Ville indiquée sur la fiche client." },
        { question: "Quelles sont les horaires ?", answer: (sheet.HOURS_WEEKDAY || "Horaires communiqués sur demande.").slice(0, 400) },
        { question: "Comment obtenir un devis ?", answer: "Décrivez votre besoin via le formulaire ou par téléphone." },
      ] };
    default:
      return { type: "contact", title: "Contact", formFields: ["name", "email", "phone", "message"], showMap: Boolean(sheet.MAPS_LINK || sheet.MAPS_EMBED) };
  }
}

function ensureHomeSections(spec: Record<string, any>, sheet: Record<string, string>): Record<string, any> {
  const existing = Array.isArray(spec.homeSections) ? spec.homeSections : [];
  const byType = new Map(existing.map((s: any) => [s?.type, s]));
  const services = sheetServices(sheet);
  const sections = REQUIRED_SECTIONS.map((type) => byType.get(type) ?? requiredSection(type, sheet, services));
  return { ...spec, homeSections: sections };
}

function cleanClaims(value: any): any {
  if (typeof value === "string") return value.replace(INVENTED_STAT, "").replace(/\s{2,}/g, " ").trim();
  if (Array.isArray(value)) return value.map(cleanClaims);
  if (value && typeof value === "object") {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) out[k] = cleanClaims(v);
    return out;
  }
  return value;
}

export function sanitizePremiumSpec(
  spec: Record<string, any>,
  sheet: Record<string, string>,
): Record<string, any> {
  const sections = ensureHomeSections(spec, sheet).homeSections
    .filter((section: any) => section?.type !== "testimonials")
    .map((section: any) => {
      if (section?.type !== "trust" || !Array.isArray(section.items)) return section;
      return { ...section, items: section.items.filter((item: any) => !INVENTED_STAT.test(String(item?.value ?? ""))) };
    });
  return cleanClaims({ ...spec, homeSections: sections });
}
