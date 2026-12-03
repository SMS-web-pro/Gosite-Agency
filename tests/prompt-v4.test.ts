import { buildPromptV4, seedForSheet } from "./_lib/prompt-v4.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const sheet = {
  BUSINESS_NAME: "Plombier 7", BUSINESS_TYPE: "plumbing", SECTOR: "Plomberie",
  CITY: "Lyon", BUSINESS_NAME_LEN: "", EMAIL: "none", INSTAGRAM: "none", FACEBOOK: "none",
  PHONE: "06 09 71 26 30", PHONE_LINK: "+33609712630", GOOGLE_CATEGORY: "Plumber",
  LANG: "fr", GOOGLE_RATING: "5.0", GOOGLE_REVIEW_COUNT: "340",
};
const seed = seedForSheet(sheet);
check("variant pair", seed.variant === "even");
check("palette B", seed.paletteVariation === "B" && seed.primary === "#081A33");
check("hero pool A", seed.heroPool === "A");
check("6 gallery ids", seed.galleryIds.length === 6 && new Set(seed.galleryIds).size === 6);

const prompt = buildPromptV4(sheet, seed);
check("prompt without placeholders", !prompt.includes("{{"));
check("prompt has hero id", prompt.includes(seed.heroImageId));
check("prompt has lang", prompt.includes("LANG=fr"));

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
