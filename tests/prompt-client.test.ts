import { buildClientPromptBlock } from "./_lib/prompt-client.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const block = buildClientPromptBlock({
  BUSINESS_NAME: "Atlas", EMAIL: "a@b.co", HOURS_SUN: "Fermé", MAPS_LINK: "https://maps.example/x",
  NICHE_LABEL: "NA", DESCRIPTION: "", CITY: "Lyon",
});
check("champs réels", block.includes("Email") && block.includes("a@b.co") && block.includes("Lyon"));
check("champs vides/NA omis", !block.includes("NICHE_LABEL") && !block.includes("Description"));

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
