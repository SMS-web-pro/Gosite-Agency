import { bundleFileBuffer } from "./_lib/cf-assets.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const jpegMagic = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
const encoded = jpegMagic.toString("base64");
check("jpeg base64 décodé", bundleFileBuffer("images/hero.jpg", encoded).slice(0, 4).equals(jpegMagic));
check("html conservé", bundleFileBuffer("index.html", "<html>ok</html>").toString("utf8") === "<html>ok</html>");

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
