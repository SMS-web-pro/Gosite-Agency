export function normalizeSecondaryHref(
  cta: { label: string; action: string },
  sheet: Record<string, string>,
): string {
  const text = `${cta.label ?? ""} ${cta.action ?? ""}`.toLowerCase();
  if (/appel|appeler|call|téléphon|telephon/.test(text)) {
    const phone = (sheet.PHONE_LINK || sheet.PHONE || "").replace(/[^\d+]/g, "");
    return phone ? `tel:${phone}` : "#contact";
  }
  if (/devis|quote|contact|prendre|rendez/.test(text)) return "#contact";
  if (/service|prestation|carte|prestations/.test(text)) return "#services";
  if (/avis|review|témoign/.test(text)) return "#reviews";
  if (cta.action === "link") return "#about";
  return "#services";
}
