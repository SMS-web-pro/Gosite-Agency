import { sanitizeSheet } from "./_lib/coder-sanitize.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const out = sanitizeSheet({
  BUSINESS_NAME: "Test", PHONE: "", PHONE_LINK: "", EMAIL: "",
  HOURS_WEEKDAY: "", MAPS_EMBED: "", CITY: "Paris",
});
check("clés vides supprimées", !("PHONE" in out) && !("EMAIL" in out) && !("HOURS_WEEKDAY" in out));
check("valides conservées", out.CITY === "Paris" && out.BUSINESS_NAME === "Test");

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
