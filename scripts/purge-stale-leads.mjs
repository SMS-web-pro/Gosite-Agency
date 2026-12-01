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
    for (const row of res.rows) {
      await client.query(
        "insert into lead_notes (prospect_id, author, body) values ($1, $2, $3)",
        [row.id, "AUTOPilot", reason],
      );
      await client.query(
        "insert into activities (agent_key, action, message, level, prospect_id) values ($1, $2, $3, $4, $5)",
        ["autopilot", "lead_rejete", `${row.business_name} rejeté : ${reason}`, "warn", row.id],
      );
    }
    console.log(JSON.stringify({ dryRun: false, cutoff: cutoff.toISOString(), purged: res.rowCount, rows: res.rows }, null, 2));
  }
} finally {
  await client.end();
}
