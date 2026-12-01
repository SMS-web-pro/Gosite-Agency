import { staleCutoff } from "./_lib/stale-leads.ts";

let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };

const now = Date.UTC(2026, 10, 29, 12, 0, 0);
check("cutoff 24h", staleCutoff(now, 1).toISOString() === "2026-11-28T12:00:00.000Z");
check("cutoff 48h", staleCutoff(now, 2).toISOString() === "2026-11-27T12:00:00.000Z");

console.log(fail ? `\n${fail} échec(s)` : "\nOK");
process.exit(fail ? 1 : 0);
