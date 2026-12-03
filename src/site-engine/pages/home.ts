import type { HomeSection, SiteSpec } from "../site-spec.schema";
import type { ClientSheet } from "../types";
import { COMPONENT_REGISTRY } from "../components/registry";
import { renderHeader } from "../components/common/header";
import { renderFooter } from "../components/common/footer";
import { renderMobileBar } from "../components/common/mobile-bar";
import { labels } from "../utils/labels";
import { escapeHtml } from "../utils/escape";
import { wrapPage } from "./wrap";

/** Variante de rendu d'une section : layout, style, ou "default". */
function variantOf(section: HomeSection): string {
  switch (section.type) {
    case "hero":
      return section.style;
    case "services":
    case "process":
    case "gallery":
      return section.layout;
    default:
      return "default";
  }
}

/** Assemble toutes les sections de la home (sections inconnues ignorées). */
export function renderSections(spec: SiteSpec, sheet: ClientSheet): string {
  return spec.homeSections
    .filter((section) => section.type !== "testimonials")
    .map((section, index) => {
      const renderer = COMPONENT_REGISTRY[section.type]?.[variantOf(section)];
      if (!renderer) {
        console.warn(`[render] No renderer for ${section.type}/${variantOf(section)}, skipping`);
        return "";
      }
      const html = renderer(section, sheet, spec);
      if (index % 2 === 1 && html.includes('class="section ')) {
        return html.replace('class="section ', 'class="section section-alt ');
      }
      return html;
    })
    .filter(Boolean)
    .join("\n");
}

function renderReputation(spec: SiteSpec, sheet: ClientSheet): string {
  const rating = Number(sheet.GOOGLE_RATING ?? 0) || 0;
  const reviews = Number(sheet.REVIEW_COUNT ?? 0) || 0;
  if (rating <= 0 || reviews <= 0) return "";
  const L = labels(spec.lang);
  return `<section class="section section-reputation" id="reviews">
  <div class="container">
    <div class="section-head reveal"><h2>${escapeHtml(L.navReviews)}</h2></div>
    <div class="reputation-card reveal">
      <span class="reputation-score">${rating.toFixed(1).replace(".", ",")}/5</span>
      <span class="reputation-count">${reviews} ${escapeHtml(spec.lang === "en" ? "public reviews" : "avis publics vérifiés")}</span>
      <span class="reputation-note">${escapeHtml(spec.lang === "en" ? "Rated on Google" : "Note vérifiée sur Google")}</span>
    </div>
  </div>
</section>`;
}

export function renderHomePage(spec: SiteSpec, sheet: ClientSheet, css: string, baseUrl: string): string {
  return wrapPage({
    title: spec.metaTitle,
    description: spec.metaDescription,
    ogDescription: spec.ogDescription,
    url: baseUrl,
    lang: spec.lang,
    dir: spec.dir,
    css,
    body: `${renderHeader(sheet, spec)}
<main id="main">
${renderSections(spec, sheet)}
${renderReputation(spec, sheet)}
</main>
${renderFooter(sheet, spec)}
${renderMobileBar(sheet, spec)}`,
    sheet,
    spec,
    jsonLd: true,
  });
}
