# Full Client + Style Guide Prompt Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Injecter la fiche client complète et le guide de style complet sélectionné dans le prompt du Coder pour produire un `SiteSpec` fidèle, sans abandonner le rendu déterministe.

**Architecture:** Le guide est présélectionné depuis `clientData`, son document complet est injecté dans le prompt système, et la fiche complète (sauf champs vides/NA) est injectée dans le prompt utilisateur. Le LLM produit toujours du JSON `SiteSpec` validé ; le moteur reste déterministe.

**Tech Stack:** TypeScript, `zod`, `scripts/test.mjs`, `npm test`, `npm run typecheck`, `npm run lint`.

**Spec:** `docs/superpowers/specs/2026-12-02-full-client-guide-prompt-design.md`

## Global Constraints

- Un seul appel LLM par génération ; réponse JSON `SiteSpec`, pas de HTML brut.
- Guide sélectionné déterministiquement ; `design.styleGuide` forcé au guide sélectionné.
- Champs vides, `NA`, `N/A`, `none`, `inconnu` omis du prompt.
- Aucune URL Unsplash/Pexels dans le HTML publié ; images locales uniquement.
- Aucun témoignage ni chiffre inventé ; règles existantes conservées.
- 7 guides existants avec ids stables.
- CI/Vercel : 60 s max par fonction.

## Review Focus

- Fiche client avec champs inhabituels → tous les champs réels sont injectés. Test : Task 1.
- Champs `NA`/vides → omis du prompt. Test : Task 1.
- Niche métier → guide cohérent sélectionné. Test : Task 2.
- Guide complet → tokens de couleur/typographie/spacing présents dans le prompt système. Test : Task 2.
- LLM renvoie un autre guide → `repairSpecJson` force le guide sélectionné. Test : Task 3.

---

### Task 1: Prompt fiche client complète

**Files:**
- Create: `src/site-engine/prompt-client.ts`
- Modify: `scripts/test.mjs`, `src/site-engine/generate-spec.ts`
- Test: `tests/prompt-client.test.ts`

**Interfaces:**
- Consumes: `ClientSheet` (`Record<string,string>`).
- Produces: `buildClientPromptBlock(sheet: ClientSheet): string`.

- [ ] **Step 1: Write the failing test**

```ts
import { buildClientPromptBlock } from "./_lib/prompt-client.ts";
const block = buildClientPromptBlock({
  BUSINESS_NAME: "Atlas", EMAIL: "a@b.co", HOURS_SUN: "Fermé", MAPS_LINK: "https://maps.example/x",
  NICHE_LABEL: "NA", DESCRIPTION: "", CITY: "Lyon",
});
check("champs réels", block.includes("Email") && block.includes("a@b.co") && block.includes("Lyon"));
check("champs vides/NA omis", !block.includes("NICHE_LABEL") && !block.includes("Description"));
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: module not found.

- [ ] **Step 3: Implement `buildClientPromptBlock`**

Itère `Object.entries(sheet)`, ignore les valeurs vides et `NA|N/A|none|inconnu`, transforme la clé en libellé lisible, retourne une section `FICHE CLIENT COMPLÈTE`. Ajouter `"prompt-client.ts"` à `scripts/test.mjs` et utiliser ce helper dans `buildUserPrompt`.

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 5: Commit**

```bash
git add src/site-engine/prompt-client.ts src/site-engine/generate-spec.ts scripts/test.mjs tests/prompt-client.test.ts
git commit -m "feat(prompt): fiche client complète injectée dans le prompt Coder"
```

---

### Task 2: Sélection déterministe du guide + guide complet

**Files:**
- Create: `src/site-engine/design/full-style-guides.ts`
- Modify: `src/site-engine/design/style-guides.ts`, `scripts/test.mjs`
- Test: `tests/guide-selection.test.ts`

**Interfaces:**
- Consumes: `ClientSheet`.
- Produces:
  - `selectGuideForClient(sheet: ClientSheet): StyleGuideId`
  - `styleGuideFullPrompt(id: StyleGuideId): string`

- [ ] **Step 1: Write the failing test**

```ts
check("barber → craft", selectGuideForClient({ BUSINESS_TYPE: "barbershop" }) === "craft-scrapbook");
check("plomberie → basis", selectGuideForClient({ BUSINESS_TYPE: "plumbing" }) === "basis-technical");
check("tech → ai", selectGuideForClient({ BUSINESS_TYPE: "saas" }) === "ai-brutalist");
check("défaut", selectGuideForClient({}) === "calendly-navy");
check("guide complet", styleGuideFullPrompt("calendly-navy").includes("--color-ink-navy") && styleGuideFullPrompt("calendly-navy").includes("Do"));
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: module not found.

- [ ] **Step 3: Implement**

Mapping : `barber|hair|coiff|salon|spa|beaut|restaur|cafe|boulang` → `craft-scrapbook` ; `plumb|plomb|chauff|electric|construction|technical|fintech|crypto` → `basis-technical` ; `saas|ai|tech|startup|software` → `ai-brutalist` ; `gym|fitness|sport|design|studio|marketplace` → `awesomic-grid` ; `law|avocat|conseil|consult|education|formation|coach` → `interviews-editorial` ; `hr|rh|wellness|nonprofit|association|hotel|hospitality` → `officevibe-playful` ; défaut `calendly-navy`. Ajouter les 7 documents complets dans `full-style-guides.ts` (format Markdown compact avec tokens, typographie, spacing, radius, shadows, Do/Don’t, imagerie, layout). Ajouter les deux modules à `scripts/test.mjs`.

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 5: Commit**

```bash
git add src/site-engine/design/full-style-guides.ts src/site-engine/design/style-guides.ts scripts/test.mjs tests/guide-selection.test.ts
git commit -m "feat(guide): sélection déterministe et prompt de style complet"
```

---

### Task 3: Câblage génération et garde-fous

**Files:**
- Modify: `src/site-engine/generate-spec.ts`, `src/lib/coder-engine.ts`
- Test: `tests/generate-spec.test.ts`, `tests/coder-engine.test.ts`

**Interfaces:**
- Consumes: `buildClientPromptBlock`, `selectGuideForClient`, `styleGuideFullPrompt`.
- Produces: `generateSiteSpec(..., opts?: { guideId?: StyleGuideId })` ; `buildSiteV7` passe le guide sélectionné.

- [ ] **Step 1: Write the failing test**

Dans `tests/generate-spec.test.ts` :
```ts
const calls: Call[] = [];
await generateSiteSpec(specSheet, {
  guideId: "basis-technical",
  llm: async (p) => { calls.push(p); return JSON.stringify(premiumSpecFixture); },
});
check("système contient le guide complet", calls[0]?.system.includes("--color-aqua-relay"));
check("user contient la fiche complète", calls[0]?.user.includes("FICHE CLIENT COMPLÈTE"));
check("guide forcé", (await generateSiteSpec(specSheet, { guideId: "basis-technical", llm: async () => JSON.stringify(premiumSpecFixture) })).design?.styleGuide === "basis-technical");
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: échec sur les assertions.

- [ ] **Step 3: Implement**

`buildSystem(guideId)` ajoute `styleGuideFullPrompt(guideId)`. `buildUserPrompt` utilise `buildClientPromptBlock(sheet)`. `repairSpecJson(raw, sheet, guideId)` force `design.styleGuide = guideId` et `paletteMode = "guide"`. `generateSiteSpec` accepte `opts.guideId` (défaut `selectGuideForClient(sheet)`). `buildSiteV7` calcule `selectGuideForClient(sheet)` et passe `guideId`.

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert, 50 suites.

- [ ] **Step 5: Commit**

```bash
git add src/site-engine/generate-spec.ts src/lib/coder-engine.ts tests/generate-spec.test.ts tests/coder-engine.test.ts
git commit -m "feat(coder): génération SiteSpec avec fiche et guide complets"
```
