import { db } from "@/db";
import { leadNotes, prospects } from "@/db/schema";
import { asc, eq, isNotNull } from "drizzle-orm";
import { logActivity } from "./activity";
import { buildClientSheet } from "./mapper";
import { buildEngineSheet } from "./coder-engine";
import { renderFullSite } from "../site-engine/render";
import { assertSiteQuality } from "../site-engine/quality";
import { mergeBundleImages, needsPremiumRefresh, specForRefresh } from "../site-engine/migrate-premium";
import { normalizeImageExtensions } from "./cf-assets";
import { deploySiteBundle } from "./deploy";

type MigrationResult = {
  scanned: number;
  candidates: Array<{ id: number; businessName: string }>;
  migrated: Array<{ id: number; url: string }>;
  skipped: Array<{ id: number; reason: string }>;
};

export async function refreshPremiumSites(opts: { limit?: number; dryRun?: boolean; force?: boolean; id?: number } = {}): Promise<MigrationResult> {
  const limit = Math.max(1, Math.min(opts.limit ?? 1, 5));
  const out: MigrationResult = { scanned: 0, candidates: [], migrated: [], skipped: [] };
  const rows = opts.id
    ? await db.select().from(prospects).where(eq(prospects.id, opts.id)).limit(1)
    : await db.select().from(prospects)
        .where(isNotNull(prospects.deployedUrl))
        .orderBy(asc(prospects.updatedAt))
        .limit(50);
  out.scanned = rows.length;

  const candidates = rows.filter((p) => {
    const sheet = p.clientData ?? buildClientSheet(p);
    return needsPremiumRefresh(p.siteSpec as Record<string, any> | null, p.siteHtml ?? "", sheet, opts.force);
  });
  out.candidates = candidates.slice(0, limit).map((p) => ({ id: p.id, businessName: p.businessName }));
  if (opts.dryRun) return out;

  for (const p of candidates.slice(0, limit)) {
    try {
      const sheet = p.clientData ?? buildClientSheet(p);
      const base = p.domainUrl || p.deployedUrl || "";
      const files = p.siteBundle ?? {};
      const hero = Object.keys(files).find((k) => k.startsWith("images/hero.")) ?? null;
      const about = Object.keys(files).find((k) => k.startsWith("images/about.")) ?? null;
      const gallery = Object.keys(files).filter((k) => k.startsWith("images/work-")).slice(0, 6);
      const engineSheet = buildEngineSheet(sheet, p.id, p.siteSlug ?? `site-${p.id}`, { hero, about, gallery }, base);
      const spec = specForRefresh(p.siteSpec as Record<string, any> | null, engineSheet, opts.force);
      const bundle = normalizeImageExtensions(mergeBundleImages(p.siteBundle ?? {}, renderFullSite(spec as never, engineSheet)));
      const html = bundle["index.html"] ?? "";
      const issues = assertSiteQuality(spec, engineSheet, html);
      if (issues.length) throw new Error(`Qualité insuffisante : ${issues.join("; ")}`);

      const deployed = await deploySiteBundle(p.siteSlug ?? `site-${p.id}`, bundle);
      if (!deployed.ok) throw new Error(deployed.error || "déploiement échoué");

      await db.update(prospects).set({
        siteSpec: spec as never, siteBundle: bundle, siteHtml: html, updatedAt: new Date(),
      }).where(eq(prospects.id, p.id));
      await logActivity({
        agentKey: "coder", action: "site_migre_premium",
        message: `${p.businessName} migré vers le rendu premium.`, level: "success", prospectId: p.id,
      });
      out.migrated.push({ id: p.id, url: deployed.url ?? base });
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      out.skipped.push({ id: p.id, reason: reason.slice(0, 300) });
      await db.insert(leadNotes).values({ prospectId: p.id, author: "AUTOPilot", body: `Migration premium impossible : ${reason}`.slice(0, 300) });
      await logActivity({
        agentKey: "coder", action: "migration_premium_echec",
        message: `${p.businessName} : migration premium impossible — ${reason}`.slice(0, 300),
        level: "warn", prospectId: p.id,
      });
    }
  }
  return out;
}
