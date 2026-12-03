import { NextResponse, type NextRequest } from "next/server";
import { getSetting } from "@/lib/settings";
import { refreshPremiumSites } from "@/lib/premium-migration";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function authorized(req: NextRequest): Promise<boolean> {
  const candidates = new Set(
    [process.env.CRON_SECRET, await getSetting("CRON_SECRET")].filter((v): v is string => Boolean(v?.trim())),
  );
  if (candidates.size === 0) return process.env.NODE_ENV !== "production";
  const auth = req.headers.get("authorization");
  return Boolean(auth) && [...candidates].some((s) => auth === `Bearer ${s}`);
}

export async function GET(req: NextRequest) {
  if (!(await authorized(req))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const url = new URL(req.url);
  const dryRun = url.searchParams.get("dry_run") === "1";
  const limit = Number(url.searchParams.get("limit") ?? 1) || 1;
  const force = url.searchParams.get("force") === "1";
  const id = Number(url.searchParams.get("id") ?? 0) || undefined;
  const result = await refreshPremiumSites({ dryRun, limit, force, id });
  return NextResponse.json({ ok: true, ...result });
}
