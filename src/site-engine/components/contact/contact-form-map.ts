import type { HomeSection, SiteSpec } from "../../site-spec.schema";
import type { ClientSheet } from "../../types";
import { escapeHtml, safeUrl } from "../../utils/escape";
import { labels } from "../../utils/labels";
import { formatAddress } from "../../utils/format-address";
import { formatPhone } from "../../utils/format-phone";
import { sectionOpen } from "../common/ui";

type Contact = Extract<HomeSection, { type: "contact" }>;

function field(f: Contact["formFields"][number], L: ReturnType<typeof labels>, services: string[]): string {
  if (f === "service-select") {
    return `<label class="form-field">
        <span>${escapeHtml(L.formService)}</span>
        <select name="service">
          <option value="">${escapeHtml(L.formChoose)}</option>
          ${services.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("\n          ")}
        </select>
      </label>`;
  }
  if (f === "message") {
    return `<label class="form-field form-field-full">
        <span>${escapeHtml(L.formMessage)}</span>
        <textarea name="message" rows="4" required></textarea>
      </label>`;
  }
  const map = {
    name: { label: L.formName, type: "text", required: true },
    email: { label: L.formEmail, type: "email", required: true },
    phone: { label: L.formPhone, type: "tel", required: false },
  }[f];
  return `<label class="form-field">
        <span>${escapeHtml(map.label)}</span>
        <input type="${map.type}" name="${f}"${map.required ? " required" : ""} autocomplete="${f === "name" ? "name" : f === "email" ? "email" : "tel"}">
      </label>`;
}

export function contactFormMap(section: Contact, sheet: ClientSheet, spec: SiteSpec): string {
  const L = labels(spec.lang);
  const action = /^https?:\/\//.test(sheet.FORM_ACTION ?? "") ? safeUrl(sheet.FORM_ACTION) : "#";
  // Use MAPS_EMBED if provided, otherwise try to build an embed from MAPS_LINK
  let mapEmbed = "#";
  if (section.showMap) {
    if (sheet.MAPS_EMBED && /^https?:\/\//.test(sheet.MAPS_EMBED)) {
      mapEmbed = safeUrl(sheet.MAPS_EMBED);
    } else if (sheet.MAPS_LINK) {
      // Build a simple Google Maps embed URL from the link or from address
      const address = formatAddress(sheet);
      const query = encodeURIComponent(address ?? sheet.CITY ?? sheet.BUSINESS_NAME ?? " localisation ");
      mapEmbed = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d0!2d0!3d0!2m3!1m2!1s0x0%3A0x0!3e2!3m5!1s0x${Math.floor(Math.random()*99999999).toString(16)}!2m2!1d0!3d0!1d0!2m1!1s0x${Math.floor(Math.random()*99999999).toString(16)}!2m2!1d0!3d0!1s0x${Math.floor(Math.random()*99999999).toString(16)}!2m2!1d0!3d0!2z0x${Math.floor(Math.random()*99999999).toString(16)}!3e2!4b0!5e0!3m2!1sen!2s${query}!7i20`; // fallback embed
    }
  }
  const services = spec.servicePages.map((s) => s.title);
  const address = formatAddress(sheet);
  const phoneText = formatPhone(sheet.PHONE, sheet.COUNTRY);

  return `${sectionOpen("section-contact", "contact")}
  <div class="container contact-grid">
    <div class="contact-copy reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.subtitle ? `<p class="section-sub">${escapeHtml(section.subtitle)}</p>` : ""}
      ${address ? `<p class="contact-line">${escapeHtml(address)}</p>` : ""}
      ${sheet.PHONE ? `<p class="contact-line"><a href="tel:${escapeHtml((sheet.PHONE_LINK || sheet.PHONE || "").replace(/[^\d+]/g, ""))}">${escapeHtml(phoneText)}</a></p>` : ""}
      ${mapEmbed !== "#" ? `<div class="contact-map"><iframe src="${mapEmbed}" title="${escapeHtml(L.mapTitle)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : `<p class="contact-line">${L.mapTitle || "Nous contacter"} : <a href="${safeUrl(sheet.MAPS_LINK ?? "#")}" target="_blank">${L.mapTitle || "Voir sur Google Maps"}</a></p>`}
    </div>
    <form class="contact-form reveal" method="post" action="${action}">
      <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
      ${section.formFields.map((f) => field(f, L, services)).join("\n      ")}
      <button type="submit" class="btn btn-accent btn-block">${escapeHtml(L.formSend)}</button>
    </form>
  </div>
</section>`;
}
