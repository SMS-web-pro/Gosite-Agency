const OPTIONAL_KEYS = [
  "PHONE", "PHONE_LINK", "EMAIL", "HOURS_WEEKDAY", "HOURS_SAT", "HOURS_SUN",
  "MAPS_EMBED", "MAPS_LINK", "ABOUT_SOURCE", "ADDRESS",
] as const;

function isEmpty(value: string | undefined): boolean {
  return !value || ["undefined", "null"].includes(value.trim().toLowerCase());
}

export function sanitizeSheet(sheet: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(sheet)) {
    if (OPTIONAL_KEYS.includes(key as (typeof OPTIONAL_KEYS)[number]) && isEmpty(value)) continue;
    out[key] = value;
  }
  return out;
}
