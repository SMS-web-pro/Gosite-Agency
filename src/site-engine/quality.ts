export function assertSiteQuality(
  spec: Record<string, any> | null,
  sheet: Record<string, string>,
  html: string,
): string[] {
  if (!spec || !spec.design) return [];
  const issues: string[] = [];
  const sections = Array.isArray(spec.homeSections) ? spec.homeSections : [];
  const hero = sections.find((s: any) => s?.type === "hero");

  if (!/<a class="brand"[^>]*><span class="brand-mark[^"]*"><svg/.test(html)) issues.push("logo SVG absent");
  if (hero?.style !== "immersive" || !html.includes("hero-immersive")) issues.push("héro immersif absent");
  if (!html.includes('data-guide=') || !html.includes('data-motion=')) issues.push("attributs design absents");
  if (!html.includes("@keyframes premium-in")) issues.push("animations natives absentes");
  if (/href="tel:(?!\+?[0-9])/i.test(html) || /href="mailto:(?![^"]+@[^"]+")/i.test(html)) issues.push("lien tel/mailto invalide");
  if (/>(?:undefined|null)</.test(html) || /="(?:undefined|null)"/.test(html)) issues.push("texte undefined/null visible");

  const rating = Number(sheet.GOOGLE_RATING ?? 0) || 0;
  const reviews = Number(sheet.REVIEW_COUNT ?? 0) || 0;
  if ((rating <= 0 || reviews <= 0) && sections.some((s: any) => s?.type === "testimonials" && Array.isArray(s.items) && s.items.length > 0)) {
    issues.push("témoignage inventé");
  }
  if (sections.some((s: any) => s?.type === "trust" && Array.isArray(s.items) && s.items.some((i: any) => /100\s*%|^\s*\+\d|\d+\s*(clients|ans|années|interventions)/i.test(String(i?.value ?? ""))))) {
    issues.push("chiffre inventé");
  }
  if (html.includes('class="icon-badge"') && !html.includes('class="service-icon"')) issues.push("icône textuelle");
  if (/<section class="hero hero-split"|<div class="hero-split"/.test(html)) issues.push("héro split sur spec premium");

  return issues;
}
