const INVENTED_STAT = /100\s*%|^\s*\+\d|\d+\s*(clients|ans|années|interventions|prestations)/i;

export function sanitizePremiumSpec(
  spec: Record<string, any>,
  sheet: Record<string, string>,
): Record<string, any> {
  const rating = Number(sheet.GOOGLE_RATING ?? 0) || 0;
  const reviews = Number(sheet.REVIEW_COUNT ?? 0) || 0;
  const sections = (Array.isArray(spec.homeSections) ? spec.homeSections : [])
    .filter((section: any) => section?.type !== "testimonials" || (rating > 0 && reviews > 0))
    .map((section: any) => {
      if (section?.type !== "trust" || !Array.isArray(section.items)) return section;
      return { ...section, items: section.items.filter((item: any) => !INVENTED_STAT.test(String(item?.value ?? ""))) };
    });
  return { ...spec, homeSections: sections };
}
