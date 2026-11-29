# Robustesse pipeline lead rejection Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un lead non conforme est rejeté proprement avec un motif clair et une note interne, sans interrompre le batch ni réintroduire de placeholders dans les sites.

**Architecture:** Des helpers purs (`lead-rejection.ts`, `stale-leads.ts`) portent les décisions et sont testables sans DB. `rejectLead` centralise l’écriture DB/log/note ; la boucle autopilot remplace tout `break` d’erreur par un rejet + `continue`. Mapper appelle le helper au lieu de throw. Coder assainit la fiche avant génération. Un script de maintenance purge les leads `validated` anciens et retentés.

**Tech Stack:** TypeScript, Node 22 type-stripping, Drizzle/PGlite (tests), `pg` + Supabase pooler (script de maintenance), `npm test`, `npm run typecheck`, `npm run lint`.

**Spec:** `docs/superpowers/specs/2026-11-29-pipeline-lead-rejection-design.md`

## Global Constraints

- Les critères stricts de `validateSheet` restent inchangés ; aucune valeur fictive n’est injectée.
- Un lead rejeté ne doit plus jamais être repris par l’auto-pilote (`take()` ne sélectionne que les stages actifs).
- Aucune exception d’un lead ne doit sortir de la boucle `for (const p of batch)` (`src/lib/autopilot.ts:334-382`).
- Motif de rejet exact pour Mapper : `Champs manquants: PHONE, PHONE_LINK` (virgule + espace, ordre de `validation.missing`).
- Aucun site généré ne doit contenir `tel:` invalide, `mailto:` invalide, `undefined` ou `null` comme texte visible.
- Purge : `stage = "validated"`, `updatedAt < now - 24 h`, `failCount > 0`.

## Review Focus

- Lead sans téléphone → rejected avec motif exact, note interne, et aucun retry automatique. Test : `tests/lead-rejection.test.ts` (Task 1) + wiring Task 2 vérifié par typecheck/review du `continue`.
- Erreur sur un lead (config ou données) → le lead suivant du même batch est quand même traité. Test : Task 2, suppression du `break` et test pure `isValidationBlocker`.
- Champs optionnels vides → HTML sans `tel:`/`mailto:` invalide ni `undefined`/`null`. Test : `tests/coder-sanitize.test.ts` et `tests/render-premium.test.ts` (Task 3).
- Lead rejeté → absent de toutes les sélections `take(stage, ...)`. Test : Task 2, `take` ne filtre que `eq(prospects.stage, stage)` avec `stage !== "rejected"`.
- Lead `validated` bloqué depuis > 24 h avec `failCount > 0` → purgé ; un lead frais ou sans échec intact. Test : `tests/stale-leads.test.ts` (Task 4).

---

### Task 1: Helpers purs de rejet

**Files:**
- Create: `src/lib/lead-rejection.ts`
- Modify: `scripts/test.mjs:8-45` (files list)
- Test: `tests/lead-rejection.test.ts`

**Interfaces:**
- Consumes: aucun.
- Produces:
  - `rejectionReasonForMissing(missing: string[]): string`
  - `isValidationBlocker(message: string): boolean`
  - `STALE_VALIDATED_DAYS` (exporté par Task 4, ajouté ici plus tard si besoin).

- [ ] **Step 1: Write the failing test**

`tests/lead-rejection.test.ts` :
```ts
import { isValidationBlocker, rejectionReasonForMissing } from "./_lib/lead-rejection.ts";
let fail = 0;
const check = (n: string, c: boolean) => { if (!c) { fail++; console.log("FAIL", n); } else console.log("ok  ", n); };
check("motif exact", rejectionReasonForMissing(["PHONE", "PHONE_LINK"]) === "Champs manquants: PHONE, PHONE_LINK");
check("motif vide", rejectionReasonForMissing([]) === "Champs manquants: ");
check("blocage détecté", isValidationBlocker("Champs manquants: PHONE, PHONE_LINK") === true);
check("erreur réseau non bloquante", isValidationBlocker("HTTP 503") === false);
process.exit(fail ? 1 : 0);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`  
Expected: `tests/lead-rejection.test.ts` échoue avec « module not found ».

- [ ] **Step 3: Implement `src/lib/lead-rejection.ts`**

Exporter les deux fonctions pures. `isValidationBlocker` recognise `/Champs manquants|Fiche client incomplète|non configuré|requis/i`. Ajouter `"lead-rejection.ts"` à la liste `files` de `scripts/test.mjs`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`  
Expected: 41/41 suites OK.

- [ ] **Step 5: Commit**

```bash
git add src/lib/lead-rejection.ts scripts/test.mjs tests/lead-rejection.test.ts
git commit -m "test: helpers de rejet des leads non conformes"
```

---

### Task 2: Rejet centralisé et isolation du batch

**Files:**
- Modify: `src/lib/pipeline.ts:355-368` (`mapProspect`), ajouter `rejectLead` exporté
- Modify: `src/lib/autopilot.ts:334-382` (boucle `for (const p of batch)`)
- Modify: `src/lib/lead-rejection.ts` (réutiliser helpers de Task 1)

**Interfaces:**
- Consumes: `rejectionReasonForMissing`, `isValidationBlocker` (Task 1).
- Produces:
  - `rejectLead(p: typeof prospects.$inferSelect, reason: string): Promise<void>`
  - `mapProspect(p)` retourne `{ ok: false, rejected: true, reason }` sur fiche invalide (plus de throw).

- [ ] **Step 1: Write the failing test**

Étendre `tests/lead-rejection.test.ts` avec :
```ts
check("raison mapper complète", rejectionReasonForMissing(["PHONE", "PHONE_LINK"]).includes("PHONE_LINK"));
```
(Le wiring DB est vérifié par le typecheck et la revue du `continue`.)

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`  
Expected: suite `lead-rejection` échoue si Task 1 non appliquée ; sinon passe et on passe à l’implémentation.

- [ ] **Step 3: Implement `rejectLead` dans `src/lib/pipeline.ts`**

Signature : `export async function rejectLead(p: typeof prospects.$inferSelect, reason: string): Promise<void>`. Écrit `stage: "rejected"`, `rejectReason: reason.slice(0, 300)`, `failCount: 0`, `updatedAt`; insère dans `leadNotes` `{ prospectId: p.id, author: "AUTOPilot", body: reason }`; appelle `logActivity` (`agentKey: "autopilot"`, `action: "lead_rejete"`, `level: "warn"`). Ne supprime aucun lead.

- [ ] **Step 4: Modifier `mapProspect`**

Remplacer le `throw new Error("Fiche client incomplète")` par :
```ts
const reason = rejectionReasonForMissing(validation.missing);
await rejectLead(p, reason);
await markAgentRunEnd("mapper", false, reason);
await logActivity({ agentKey: "mapper", action: "fiche_incomplete", message: `${p.businessName} : ${reason}`, level: "error", prospectId: p.id });
return { ok: false as const, rejected: true as const, reason };
```
Garder `validateSheet(sheet)` strict et avant tout appel réseau/LLM.

- [ ] **Step 5: Modifier la boucle autopilot**

Dans le `catch` (lignes 350-381) : supprimer le bloc `break` sur `msg.includes("non configuré") || msg.includes("requis")`. Appeler `await rejectLead(p, isValidationBlocker(msg) ? msg : `Échec ${step.agent}: ${msg}`)`, puis `continue`. Pour tout autre erreur, conserver le compteur `failCount` et l’abandon après 3 échecs, mais **sans `break`**. Aucune exception ne doit sortir du `for`.

- [ ] **Step 6: Verify**

Run: `npm test && npm run typecheck && npm run lint`  
Expected: 41/41, typecheck clean, lint 0 erreur.

- [ ] **Step 7: Commit**

```bash
git add src/lib/pipeline.ts src/lib/autopilot.ts tests/lead-rejection.test.ts
git commit -m "fix(pipeline): rejette les leads invalides sans bloquer le batch"
```

---

### Task 3: Coder — fiche assainie, rendu sans placeholders

**Files:**
- Create: `src/lib/coder-sanitize.ts`
- Modify: `scripts/test.mjs` (files list)
- Modify: `src/lib/coder-engine.ts:54-93` (`buildEngineSheet`)
- Test: `tests/coder-sanitize.test.ts`, `tests/render-premium.test.ts`

**Interfaces:**
- Consumes: `ClientSheet` (`src/site-engine/types.ts`).
- Produces:
  - `sanitizeSheet(sheet: Record<string, string>): Record<string, string>` — supprime les clés optionnelles vides.

- [ ] **Step 1: Write the failing test**

`tests/coder-sanitize.test.ts` :
```ts
import { sanitizeSheet } from "./_lib/coder-sanitize.ts";
const out = sanitizeSheet({ BUSINESS_NAME: "Test", PHONE: "", PHONE_LINK: "", EMAIL: "", HOURS_WEEKDAY: "", MAPS_EMBED: "", CITY: "Paris" });
check("clés vides supprimées", !("PHONE" in out) && !("EMAIL" in out) && !("HOURS_WEEKDAY" in out));
check("valides conservées", out.CITY === "Paris" && out.BUSINESS_NAME === "Test");
```
Ajouter dans `tests/render-premium.test.ts` : rendu avec sheet sans `PHONE`/`EMAIL` → `!home.includes("tel:")` et `!/(undefined|null)/.test(home)`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`  
Expected: `coder-sanitize` module not found + assertion render échoue.

- [ ] **Step 3: Implement `sanitizeSheet`**

Supprimer les clés dont la valeur est `""`, `"undefined"`, `"null"` ou whitespace, pour : `PHONE`, `PHONE_LINK`, `EMAIL`, `HOURS_WEEKDAY`, `HOURS_SAT`, `HOURS_SUN`, `MAPS_EMBED`, `MAPS_LINK`, `ABOUT_SOURCE`, `ADDRESS`. Ne jamais supprimer `BUSINESS_NAME`, `BUSINESS_TYPE`, `CITY`, `LANG`. Ajouter `"coder-sanitize.ts"` à `scripts/test.mjs`.

- [ ] **Step 4: Wire `buildEngineSheet`**

Commencer `const out: ClientSheet = sanitizeSheet({ ...sheet, SLUG, DOMAIN, PHONE_LINK: sheet.PHONE_LINK || sheet.PHONE || "", FORM_ACTION, NICHE_LABEL, OG_IMAGE_URL });` — la sanitisation retire la clé si le phone est réellement vide.

- [ ] **Step 5: Verify**

Run: `npm test && npm run typecheck && npm run lint`  
Expected: 42/42, typecheck clean, lint 0 erreur.

- [ ] **Step 6: Commit**

```bash
git add src/lib/coder-sanitize.ts src/lib/coder-engine.ts scripts/test.mjs tests/coder-sanitize.test.ts tests/render-premium.test.ts
git commit -m "fix(coder): omet les champs vides au lieu de rendre des placeholders"
```

---

### Task 4: Purge des leads bloqués

**Files:**
- Create: `src/lib/stale-leads.ts`
- Create: `scripts/purge-stale-leads.mjs`
- Modify: `scripts/test.mjs` (files list)
- Modify: `src/lib/maintenance.ts`
- Modify: `package.json` (script `leads:purge-stale`)
- Test: `tests/stale-leads.test.ts`

**Interfaces:**
- Consumes: `rejectLead` (Task 2, pour le helper DB si utilisé), `pg`, `DATABASE_URL` ou `.env.local`.
- Produces:
  - `staleCutoff(nowMs: number, days = 1): Date`
  - `purgeStaleValidatedLeads(): Promise<{ purged: number; ids: number[] }>`
  - CLI : `npm run leads:purge-stale -- --dry-run` puis `npm run leads:purge-stale`.

- [ ] **Step 1: Write the failing test**

`tests/stale-leads.test.ts` :
```ts
import { staleCutoff } from "./_lib/stale-leads.ts";
const now = Date.UTC(2026, 10, 29, 12, 0, 0);
check("cutoff 24h", staleCutoff(now, 1).toISOString() === "2026-11-28T12:00:00.000Z");
check("cutoff 48h", staleCutoff(now, 2).toISOString() === "2026-11-27T12:00:00.000Z");
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`  
Expected: module not found.

- [ ] **Step 3: Implement `staleCutoff` et la purge DB**

`src/lib/stale-leads.ts` : exporter `STALE_VALIDATED_DAYS = 1` et `staleCutoff`.  
`src/lib/maintenance.ts` : exporter `purgeStaleValidatedLeads()` qui sélectionne les prospects `stage = "validated"`, `failCount > 0`, `updatedAt < staleCutoff(Date.now())`, puis met `stage: "rejected"`, `rejectReason: "Lead bloqué > 24 h en validated avec échecs répétés"`, `failCount: 0`, `updatedAt`, logActivity + note `leadNotes`. Ajouter `"stale-leads.ts"` à `scripts/test.mjs`.

- [ ] **Step 4: Add the maintenance CLI**

`scripts/purge-stale-leads.mjs` : lit `DATABASE_URL` depuis l’environnement ou `.env.local`, utilise `pg` (SSL `rejectUnauthorized: false`), calcule le cutoff avec `staleCutoff`, exécute l’UPDATE avec `RETURNING id, business_name`, supporte `--dry-run` (SELECT seulement), imprime un JSON résumé sans secret. Ajouter `"leads:purge-stale": "node --experimental-strip-types scripts/purge-stale-leads.mjs"` dans `package.json`.

- [ ] **Step 5: Verify localement**

Run: `npm test && npm run typecheck && npm run lint`  
Expected: 43/43, typecheck clean, lint 0 erreur.

- [ ] **Step 6: Purger la file actuelle (production)**

Run: `npm run leads:purge-stale -- --dry-run` puis vérifier le nombre affiché.  
Run: `npm run leads:purge-stale`  
Expected: JSON avec `purged > 0` si MK Plomberie et les autres leads bloqués sont concernés ; aucun secret affiché.

- [ ] **Step 7: Commit et push**

```bash
git add src/lib/stale-leads.ts scripts/purge-stale-leads.mjs src/lib/maintenance.ts scripts/test.mjs package.json tests/stale-leads.test.ts
git commit -m "fix(maintenance): purge des leads validated bloqués depuis 24h"
git push origin main
```
