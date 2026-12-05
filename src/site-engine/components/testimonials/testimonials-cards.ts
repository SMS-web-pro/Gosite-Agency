import type { HomeSection, SiteSpec } from "../../site-spec.schema";
import type { ClientSheet } from "../../types";
import { escapeHtml } from "../../utils/escape";
import { labels } from "../../utils/labels";
import { sectionOpen, stars } from "../common/ui";

type Testimonials = Extract<HomeSection, { type: "testimonials" }>;

// CSS inline pour la section avis (à injecter dans la page)
const styleBlock = `
<style>
.avis-additionnel{
  margin-top:var(--space-md);
  border-top:1px solid color-mix(in srgb,var(--color-text) 10%,transparent);
  padding-top:var(--space-md);
}
.avis-additionnel figure.testimonial-card{
  margin-bottom:var(--space-sm);
}
.btn-voir-plus{
  margin-top:var(--space-sm);
  padding:.6rem 1.2rem;
  background:color-mix(in srgb,var(--color-primary) 7%,var(--color-bg));
  color:var(--color-text);
  border:none;
  border-radius:var(--radius-sm);
  font-weight:600;
  cursor:pointer;
  transition:background .2s;
}
.btn-voir-plus:hover{background:color-mix(in srgb,var(--color-primary) 12%,var(--color-bg));}
</style>
`;

export function testimonialsCards(section: Testimonials, sheet: ClientSheet, spec: SiteSpec): string {
  const L = labels(spec.lang);
  const mapsLink = sheet.MAPS_LINK ?? "#";
  const allItems = section.items ?? [];
  const first3 = allItems.slice(0, 3);
  const rest = allItems.slice(3);

  // stars helpers
  const starHtml = (rating: number) => stars(rating, L.starsOutOf);

  // cards for first 3
  const first3Html = first3.map(
    (i) => `<figure class="testimonial-card reveal">
        ${starHtml(i.rating)}
        <blockquote><p>“${escapeHtml(i.text)}”</p></blockquote>
        <figcaption>
          <span class="testimonial-name">${escapeHtml(i.name)}</span>
          ${i.role ? `<span class="testimonial-role">${escapeHtml(i.role)}</span>` : ""}
        </figcaption>
      </figure>`
  ).join("\n      ");

  // remaining cards (will be toggled)
  const restHtml = rest.length
    ? `<div class="avis-additionnel" id="avis-additionnel" style="display:none;">
        ${rest.slice(0, 6).map(
          (i) => `<figure class="testimonial-card reveal">
          ${starHtml(i.rating)}
          <blockquote><p>“${escapeHtml(i.text)}”</p></blockquote>
          <figcaption>
            <span class="testimonial-name">${escapeHtml(i.name)}</span>
            ${i.role ? `<span class="testimonial-role">${escapeHtml(i.role)}</span>` : ""}
          </figcaption>
        </figure>`
        ).join("\n      ")}
      </div>
      <button class="btn-voir-plus" onclick="document.getElementById('avis-additionnel').style.display='block'">
        Voir plus d'avis
      </button>`
    : "";

  return `${styleBlock}
${sectionOpen("section-testimonials", "reviews")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="testimonials-grid">
      ${first3Html}
    </div>
    ${restHtml}
    <p class="avis-source">
      Ces avis proviennent de Google Maps. <a href="${mapsLink}" target="_blank">Voir tous les avis sur Google My Business</a>
    </p>
  </div>
</section>`;
}