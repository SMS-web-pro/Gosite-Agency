import { readFileSync } from "node:fs";

const dryRun = process.argv.includes("--dry-run");
const force = process.argv.includes("--force");
let envFile = "";
try { envFile = readFileSync(".env.local", "utf8"); } catch { envFile = ""; }
const read = (key) =>
  process.env[key]?.trim() || new RegExp(`${key}\\s*=\\s*"?([^"\\n]+)"?`).exec(envFile)?.[1]?.trim() || "";

const secret = read("CRON_SECRET");
const base = (read("APP_BASE_URL") || "https://gosite.digital").replace(/\/+$/, "");
if (!secret) {
  console.error("CRON_SECRET absent (environnement ou .env.local)");
  process.exit(2);
}

const url = `${base}/api/maintenance/refresh-premium?dry_run=${dryRun ? 1 : 0}&limit=1&force=${force ? 1 : 0}`;
const res = await fetch(url, { headers: { authorization: `Bearer ${secret}` } });
const body = await res.text();
if (!res.ok) {
  console.error(`HTTP ${res.status} — ${body.slice(0, 400)}`);
  process.exit(1);
}
console.log(body);
