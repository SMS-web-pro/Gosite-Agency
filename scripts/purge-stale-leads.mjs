import { readFileSync } from "node:fs";
import pg from "pg";
import { staleCutoff } from "../src/lib/stale-leads.ts";

const dryRun = process.argv.includes("--dry-run");
let envFile = "";
try { envFile = readFileSync(".env.local", "utf8"); } catch { envFile = ""; }
const url = process.env.DATABASE_URL?.trim() || /DATABASE_URL\s*=\s*"?([^"\n]+)"?/.exec(envFile)?.[1]?.trim();
if (!url) {
  console.error("DATABASE_URL absent (environnement ou .env.local)");
  process.exit(2);
}

const reason = "Lead bloqué > 24 h en validated avec échecs répétés";
const cutoff = staleCutoff(Date.now());
const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  if (dryRun) {
    const res = await client.query(
      "select id, business_name from prospects where stage = $1 and fail_count > 0 and updated_at < $2 order by updated_at asc",
      ["validated", cutoff],
    );
    console.log(JSON.stringify({ dryRun: true, cutoff: cutoff.toISOString(), wouldPurge: res.rowCount, rows: res.rows }, null, 2));
  } else {
    const res = await client.query(
      "update prospects set stage = $1, reject_reason = $2, fail_count = 0, updated_at = now() where stage = $3 and fail_count > 0 and updated_at < $4 returning id, business_name",
      ["rejected", reason, "validated", cutoff],
    );
    console.log(JSON.stringify({ dryRun: false, cutoff: cutoff.toISOString(), purged: res.rowCount, rows: res.rows }, null, 2));
  }
} finally {
  await client.end();
}
