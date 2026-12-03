import { bundleFileBuffer, mimeForBuffer, normalizeImageExtensions } from "./_lib/cf-assets.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const jpegMagic = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
const encoded = jpegMagic.toString("base64");
check("jpeg base64 décodé", bundleFileBuffer("images/hero.jpg", encoded).slice(0, 4).equals(jpegMagic));
check("html conservé", bundleFileBuffer("index.html", "<html>ok</html>").toString("utf8") === "<html>ok</html>");
check("avif détecté", mimeForBuffer("images/hero.jpg", Buffer.from([0, 0, 0, 0x20, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66])) === "image/avif");
check("jpeg détecté", mimeForBuffer("images/hero.jpg", jpegMagic) === "image/jpeg");
const avifBytes = Buffer.from([0, 0, 0, 0x20, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66, 0, 0, 0, 0]);
const renamed = normalizeImageExtensions({
  "index.html": '<img src="https://x/images/hero.jpg">',
  "images/hero.jpg": avifBytes.toString("base64"),
});
check("avif renommé", Object.keys(renamed).includes("images/hero.avif"));
check("html réécrit", String(renamed["index.html"]).includes("images/hero.avif"));

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
