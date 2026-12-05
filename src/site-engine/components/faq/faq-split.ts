import type { HomeSection, SiteSpec } from "../../site-spec.schema";
import type { ClientSheet } from "../../types";
import { sectionOpen } from "../common/ui";

type Faq = Extract<HomeSection, { type: "faq" }>;

export function faqSplit(section: Faq, sheet: ClientSheet, _spec: SiteSpec): string {
  const items = section.items ?? [];
  const half = Math.ceil(items.length / 2);
  const left = items.slice(0, half);
  const right = items.slice(half);

  const leftHtml = left.map((i) => `
    <div class="faq-item reveal">
      <details>
        <summary class="faq-q">${escapeHtml(i.question)}</summary>
        <p class="faq-a">${escapeHtml(i.answer)}</p>
      </details>
    </div>`).join("\n");

  const rightHtml = right.map((i) => `
    <div class="faq-item reveal">
      <details>
        <summary class="faq-q">${escapeHtml(i.question)}</summary>
        <p class="faq-a">${escapeHtml(i.answer)}</p>
      </details>
    </div>`).join("\n");

  return `<section class="faq-split">${sectionOpen("section-faq", "faq")}>
    <div class="faq-grid">
      <div class="faq-column">${leftHtml}</div>
      <div class="faq-column">${rightHtml}</div>
    </div>
  </section>`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}