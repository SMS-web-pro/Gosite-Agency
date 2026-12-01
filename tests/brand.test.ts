import { renderBrand } from "./_lib/brand.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

check("logo SVG présent", renderBrand("Atlas Plomberie", "plumbing").includes("<svg"));
check("pas de texte nu", !renderBrand("Atlas", "plumbing").startsWith("Atlas"));
check("variante claire", renderBrand("Atlas", "plumbing", "light").includes('class="brand-mark brand-light"'));

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
