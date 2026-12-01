import { isValidationBlocker, rejectionReasonForMissing } from "./_lib/lead-rejection.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

check("motif exact", rejectionReasonForMissing(["PHONE", "PHONE_LINK"]) === "Champs manquants: PHONE, PHONE_LINK");
check("motif vide", rejectionReasonForMissing([]) === "Champs manquants: ");
check("raison mapper complète", rejectionReasonForMissing(["PHONE", "PHONE_LINK"]).includes("PHONE_LINK"));
check("blocage détecté", isValidationBlocker("Champs manquants: PHONE, PHONE_LINK") === true);
check("erreur réseau non bloquante", isValidationBlocker("HTTP 503") === false);

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
