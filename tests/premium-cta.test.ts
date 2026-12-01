import { normalizeSecondaryHref } from "./_lib/cta.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const sheet = { PHONE_LINK: "+33 1 23 45 67 89", PHONE: "01 23 45 67 89" };
check("appeler -> tel", normalizeSecondaryHref({ label: "Appeler l'atelier", action: "scroll" }, sheet) === "tel:+33123456789");
check("devis -> contact", normalizeSecondaryHref({ label: "Demander un devis", action: "scroll" }, sheet) === "#contact");
check("services -> ancre", normalizeSecondaryHref({ label: "Voir les services", action: "scroll" }, sheet) === "#services");
check("sans téléphone -> contact", normalizeSecondaryHref({ label: "Appeler", action: "call" }, {}) === "#contact");

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
