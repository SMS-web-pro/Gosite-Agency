const INVENTED_STAT = /100\s*%|\+\s*\d|\b\d+\s*(clients|ans|années|interventions|prestations|garantie)/gi;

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
  _sheet: Record<string, string>,
): Record<string, any> {
  const sections = (Array.isArray(spec.homeSections) ? spec.homeSections : [])
    .filter((section: any) => section?.type !== "testimonials")
    .map((section: any) => {
      if (section?.type !== "trust" || !Array.isArray(section.items)) return section;
      return { ...section, items: section.items.filter((item: any) => !INVENTED_STAT.test(String(item?.value ?? ""))) };
    });
  return cleanClaims({ ...spec, homeSections: sections });
}
