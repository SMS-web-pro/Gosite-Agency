const LABELS: Record<string, string> = {
  BUSINESS_NAME: "Nom du business",
  BUSINESS_TYPE: "Type d'activité",
  SCHEMA_TYPE: "Type schema.org",
  TAGLINE: "Tagline",
  DESCRIPTION: "Description",
  CITY: "Ville",
  COUNTRY: "Pays",
  ADDRESS: "Adresse",
  ZIP: "Code postal",
  PHONE: "Téléphone affiché",
  PHONE_LINK: "Téléphone lien",
  EMAIL: "Email",
  LANG: "Langue du site",
  LANG_DIR: "Direction du texte",
  CURRENCY: "Devise",
  HOURS_WEEKDAY: "Horaires semaine",
  HOURS_SAT: "Horaires samedi",
  HOURS_SUN: "Horaires dimanche",
  GOOGLE_RATING: "Note Google",
  REVIEW_COUNT: "Nombre d'avis",
  SERVICES: "Services connus",
  NICHE_LABEL: "Label de niche",
  PRIMARY_COLOR: "Couleur primaire existante",
  ACCENT_COLOR: "Couleur accent existante",
  STYLE: "Style demandé",
  MAPS_LINK: "Lien Google Maps",
  MAPS_EMBED: "Carte intégrée",
  WHATSAPP_URL: "WhatsApp",
  HERO_IMAGE_URL: "Image hero",
  ABOUT_IMAGE_URL: "Image à propos",
  GALLERY_IMAGE_URLS: "Images galerie",
};

const SKIP = new Set(["", "NA", "N/A", "NONE", "INCONNU", "INCONNUE", "-", "--"]);

function labelFor(key: string): string {
  return LABELS[key] ?? key.toLowerCase().replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
}

export function buildClientPromptBlock(sheet: Record<string, string>): string {
  const lines = Object.entries(sheet)
    .filter(([, value]) => !SKIP.has(String(value ?? "").trim().toUpperCase()))
    .map(([key, value]) => `- ${labelFor(key)} : ${String(value).trim()}`);
  return `FICHE CLIENT COMPLÈTE :\n${lines.join("\n")}`;
}
