const MARKS: Array<[RegExp, string]> = [
  [/plumb|plomb|chauff|water|fuite/i, '<path d="M14.7 8.3a5 5 0 0 0-6.7 6.7L4 18.6V22h3.4l3.6-3.6a5 5 0 0 0 6.7-6.7l-3 3-3-3 3-3.4z"/><path d="M33 10c0 5-6 11-6 11s-6-6-6-11a6 6 0 0 1 12 0z"/>'],
  [/barber|hair|coiff|salon|beaut/i, '<circle cx="14" cy="13" r="4"/><circle cx="14" cy="31" r="4"/><path d="M17 16 38 37M17 28 38 7"/>'],
  [/restaur|cafe|boulang|bakery|food/i, '<path d="M12 8v14a4 4 0 0 0 8 0V8M16 8v32M32 8c-4 3-5 8-5 14h10c0-6-1-11-5-14zM32 22v18"/>'],
  [/gym|fitness|sport|muscu/i, '<path d="M10 18v12M16 14v20M32 14v20M38 18v12M10 24h28"/>'],
  [/dent|dental|ortho/i, '<path d="M24 8c-5 0-7 3-7 8 0 6 3 8 3 14 0 4 3 6 4 6s4-2 4-6c0-6 3-8 3-14 0-5-2-8-7-8z"/>'],
  [/medic|doctor|clinic|sante|health/i, '<path d="M20 8h8v12h12v8H28v12h-8V28H8v-8h12z"/>'],
  [/law|avocat|legal|notaire/i, '<path d="M24 8v32M10 14h28M14 14 7 30h14zM34 14 27 30h14zM14 36h20"/>'],
  [/immobilier|real.?estate|house|rent/i, '<path d="m7 22 17-14 17 14M12 20v20h24V20M20 40V28h8v12M34 12h7v7"/>'],
  [/clean|nettoy/i, '<path d="m24 5 4 11 11 4-11 4-4 11-4-11-11-4 11-4zM38 31l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>'],
  [/garage|auto|car|moto/i, '<circle cx="24" cy="24" r="7"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>'],
  [/shop|retail|boutique|store/i, '<path d="M9 16h30l-3 24H12zM17 16a7 7 0 0 1 14 0"/>'],
  [/ecole|school|education|formation/i, '<path d="M7 12h14a4 4 0 0 1 4 4v24a4 4 0 0 0-4-4H7zM41 12H27a4 4 0 0 0-4 4v24a4 4 0 0 1 4-4h14z"/>'],
];

const DEFAULT_MARK = '<circle cx="24" cy="24" r="15"/><path d="M24 9v30M9 24h30M13 13l22 22M35 13 13 35"/>';

const esc = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function renderBrand(name: string, businessType: string, variant: "dark" | "light" = "dark"): string {
  const kind = String(businessType ?? "business");
  const mark = MARKS.find(([re]) => re.test(kind))?.[1] ?? DEFAULT_MARK;
  const cls = variant === "light" ? "brand-mark brand-light" : "brand-mark";
  return `<a class="brand" href="index.html"><span class="${cls}"><svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${mark}</svg></span><span class="brand-wordmark">${esc(name)}</span></a>`;
}
