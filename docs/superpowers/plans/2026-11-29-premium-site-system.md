# Premium Site System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rendre le rendu du Coder professionnel et prévisible : logo SVG, héro immersif avec image fiable, navigation structurée, icônes sectorielles, animations natives, contenu non inventé et gate qualité avant publication.

**Architecture:** Le moteur possède la structure et le design ; le LLM fournit uniquement un contenu borné. Un helper pur `assertSiteQuality` vérifie le HTML avant publication, et une migration déterministe régénère les sites déjà en ligne sans design ou non conformes.

**Tech Stack:** TypeScript, site-engine existant, SVG inline généré en code, CSS natif + GSAP CDN optionnel, `npm test`, `npm run typecheck`, `npm run lint`.

**Spec:** `docs/superpowers/specs/2026-11-29-premium-site-system-design.md`

## Global Constraints

- 7 guides existants et variantes de héros autorisées inchangés ; `hero.style` reste `"immersive"` pour tout site généré.
- Aucune dépendance npm ajoutée ; GSAP 3.12.5 reste CDN optionnel, avec fallback `revealAll()` à 2 500 ms.
- Pas de pin, scroll-jacking ni ScrollSmoother.
- Images locales uniquement (`images/hero.*`, `images/about.*`, `images/work-N.*`) ; aucun hotlink externe.
- Les specs legacy sans `design` restent rendables ; le gate ne s’applique qu’aux specs avec `design`.
- Échec de migration d’un site déjà déployé : conserver l’ancien bundle, journaliser, ne pas rejeter le lead.
- Vercel Hobby : 60 s max par fonction ; tout helper de migration reste borné.

## Review Focus

- Ancien site sans `design`/`data-guide` → régénéré en premium. Test : Task 6.
- Témoignages/chiffres inventés → absents du rendu. Test : Task 3 + Task 5.
- Logo texte → remplacé par un SVG sectoriel. Test : Task 1.
- Image de héro absente → fallback visuel deterministe. Test : Task 2.
- Animations sans GSAP CDN → présentes via CSS natif. Test : Task 4.
- CTA « Appeler » → `tel:` réel, jamais `#services`. Test : Task 2.

---

### Task 1: Logo SVG sectoriel et navigation structurée

**Files:**
- Create: `src/site-engine/components/common/brand.ts`
- Modify: `src/site-engine/components/common/header.ts`, `src/site-engine/components/common/footer.ts`, `src/site-engine/css/components.ts`
- Test: `tests/brand.test.ts`, `tests/render-components.test.ts`

**Interfaces:**
- Consumes: `sheet.BUSINESS_NAME`, `sheet.BUSINESS_TYPE`, `labels(lang)`.
- Produces: `renderBrand(name: string, businessType: string, variant?: "dark" | "light"): string`.

- [ ] **Step 1: Write the failing test**

`tests/brand.test.ts` :
```ts
import { renderBrand } from "./_lib/brand.ts";
check("logo SVG présent", renderBrand("Atlas Plomberie", "plumbing").includes("<svg"));
check("pas de texte nu", !renderBrand("Atlas", "plumbing").startsWith("Atlas"));
check("variante claire", renderBrand("Atlas", "plumbing", "light").includes('class="brand-mark brand-light"'));
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: module not found.

- [ ] **Step 3: Implement `renderBrand`**

Mapping déterministe `BUSINESS_TYPE` → symbole SVG (déjà esquissé dans `icons.ts`) + wordmark. Ajouter `"brand.ts"` à la liste `files` de `scripts/test.mjs`.

- [ ] **Step 4: Wire header/footer et CSS**

Remplacer `<a class="brand">texte</a>` par `renderBrand(...)` ; ajouter les styles `.brand-mark`, `.brand-wordmark`, `.brand-light`. Navigation : garder les liens existants mais ajouter `.nav-link` et CTA téléphone structuré.

- [ ] **Step 5: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: suites vertes, typecheck clean, lint 0 erreur.

- [ ] **Step 6: Commit**

```bash
git add src/site-engine/components/common/brand.ts src/site-engine/components/common/header.ts src/site-engine/components/common/footer.ts src/site-engine/css/components.ts scripts/test.mjs tests/brand.test.ts tests/render-components.test.ts
git commit -m "feat(brand): logo SVG sectoriel et navigation structurée"
```

---

### Task 2: Héro fiable et CTA cohérents

**Files:**
- Modify: `src/site-engine/components/hero/hero-immersive.ts`, `src/site-engine/css/base.ts`, `src/site-engine/components/common/ui.ts`, `src/site-engine/generate-spec.ts`
- Test: `tests/render-premium.test.ts`, `tests/coder-engine.test.ts`

**Interfaces:**
- Consumes: `hero.secondaryCta`, `sheet.PHONE_LINK`, `ctaHref`.
- Produces: `normalizeSecondaryHref(cta: { label: string; action: string }, sheet): string`.

- [ ] **Step 1: Write the failing test**

Dans `tests/render-premium.test.ts` :
```ts
check("hero immersif a un fallback visuel", home.includes("hero-immersive-media") && BASE_CSS.includes(".hero-immersive-media{background:linear-gradient"));
```
Ajouter dans `tests/render-premium.test.ts` un rendu avec `secondaryCta: { label: "Appeler", action: "scroll" }` et l’assertion `html.includes('href="tel:+1')`. Ajouter dans `tests/coder-engine.test.ts` : `ctaHref("call", { PHONE_LINK: "+3312345" })` retourne `tel:+3312345`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: échec sur le fallback CSS et/ou le CTA.

- [ ] **Step 3: Implement**

Ajouter `.hero-immersive-media` au fallback dégradé de `base.ts`. `normalizeSecondaryHref` mappe `call`/`appel` → `tel:` et `services` → `#services`. Dans `heroImmersive`, utiliser ce helper pour le second CTA. Dans `repairSpecJson`, normaliser `secondaryCta.action` quand le libellé contient « appel/appeler/call ».

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 5: Commit**

```bash
git add src/site-engine/components/hero/hero-immersive.ts src/site-engine/css/base.ts src/site-engine/components/common/ui.ts src/site-engine/generate-spec.ts tests/render-premium.test.ts tests/coder-engine.test.ts
git commit -m "fix(hero): fallback visuel et CTA cohérents"
```

---

### Task 3: Icônes sectorielles et suppression des contenus inventés

**Files:**
- Modify: `src/site-engine/components/common/icons.ts`, `src/site-engine/components/testimonials/testimonials-cards.ts`, `src/site-engine/pages/home.ts`, `src/site-engine/generate-spec.ts`
- Test: `tests/render-components.test.ts`, `tests/generate-spec.test.ts`

**Interfaces:**
- Consumes: `service.title`, `sheet.BUSINESS_TYPE`, `sheet.GOOGLE_RATING`, `sheet.REVIEW_COUNT`.
- Produces: `serviceIconFor(title: string, businessType: string): string`.

- [ ] **Step 1: Write the failing test**

Dans `tests/render-components.test.ts` : rendu avec `BUSINESS_TYPE="barbershop"` et `icon="inconnue"` → aucun `>C<`, `>D<`, `>R<` dans `.service-icon`, présence de `<svg`. Dans `tests/generate-spec.test.ts` : spec avec `testimonials` et `GOOGLE_RATING` absent → la section est omise ; un `trust.value` « 100 % » sans donnée réelle est supprimé par `repairSpecJson`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: échec sur l’icône textuelle et le témoignage.

- [ ] **Step 3: Implement**

`serviceIconFor` choisit par mapping secteur, ignore l’`icon` du LLM. Remplacer la section `testimonials` par un bloc « Réputation » dérivé de la note/avis réels ; si absents, omettre la section. Durcir `repairSpecJson` pour retirer `testimonials` sans note réelle.

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 5: Commit**

```bash
git add src/site-engine/components/common/icons.ts src/site-engine/components/testimonials/testimonials-cards.ts src/site-engine/pages/home.ts src/site-engine/generate-spec.ts tests/render-components.test.ts tests/generate-spec.test.ts
git commit -m "fix(content): icônes sectorielles et zéro témoignage inventé"
```

---

### Task 4: Animations CSS natives + GSAP comme amélioration

**Files:**
- Modify: `src/site-engine/scripts/motion.ts`, `src/site-engine/css/base.ts`, `src/site-engine/css/components.ts`
- Test: `tests/motion.test.ts`, `tests/render-premium.test.ts`

**Interfaces:**
- Consumes: classes `.reveal`, `[data-anim]`, `data-motion`.
- Produces: CSS keyframes `premium-in`, `premium-float`, `premium-shimmer` utilisés sans JS.

- [ ] **Step 1: Write the failing test**

`tests/motion.test.ts` : `BASE_CSS.includes("@keyframes premium-in")` et le script premium contient toujours `revealAll()`/`setTimeout(revealAll,2500)`. `tests/render-premium.test.ts` : le HTML contient `data-motion` et les classes d’animation native.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: échec sur les keyframes.

- [ ] **Step 3: Implement**

Ajouter les keyframes et classes dans `base.ts`/`components.ts`. Le script GSAP conserve son rôle d’amélioration ; le repli CSS garantit animation et lisibilité si le CDN échoue. Respecter `prefers-reduced-motion`.

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 5: Commit**

```bash
git add src/site-engine/scripts/motion.ts src/site-engine/css/base.ts src/site-engine/css/components.ts tests/motion.test.ts tests/render-premium.test.ts
git commit -m "feat(motion): animations natives avec GSAP en amélioration"
```

---

### Task 5: Gate qualité avant publication

**Files:**
- Create: `src/site-engine/quality.ts`
- Modify: `src/lib/pipeline.ts`, `scripts/test.mjs`
- Test: `tests/quality.test.ts`

**Interfaces:**
- Consumes: `SiteSpec`, `sheet`, HTML rendu.
- Produces: `assertSiteQuality(spec: SiteSpec | null, sheet: Record<string, string>, html: string): string[]`.

- [ ] **Step 1: Write the failing test**

`tests/quality.test.ts` :
```ts
check("site conforme", assertSiteQuality(premiumSpecFixture, sheet, html).length === 0);
check("logo texte rejeté", assertSiteQuality(spec, sheet, html.replace("<svg","")).some((e) => /logo/i.test(e)));
check("témoignage inventé rejeté", assertSiteQuality(spec, {}, html).some((e) => /témoignage/i.test(e)));
check("tel invalide rejeté", assertSiteQuality(spec, sheet, html.replace('href="tel:', 'href="tel:bad ')).some((e) => /tel/i.test(e)));
check("legacy sans design non concerné", assertSiteQuality(null, sheet, legacyHtml).length === 0);
```
Ajouter `"quality.ts"` à `scripts/test.mjs`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: module not found.

- [ ] **Step 3: Implement `assertSiteQuality`**

Helper pur. Contrôles : design présent pour un spec généré, logo SVG, héro immersif, image locale, motion, pas de `undefined`/`null` visible, pas de `tel:`/`mailto:` invalide, pas de témoignage sans note réelle, pas de chiffre inventé, pas de `icon-badge` textuel, pas de `hero-split` avec design.

- [ ] **Step 4: Wire dans `buildProspectSite`**

Appeler le gate après `buildSiteV7`. Sur erreurs : `rejectLead(p, issues.join("; "))` et retour `{ ok:false, rejected:true }` ; le tick continue. `buildSiteV7` reste pur, sans DB.

- [ ] **Step 5: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 6: Commit**

```bash
git add src/site-engine/quality.ts src/lib/pipeline.ts scripts/test.mjs tests/quality.test.ts
git commit -m "feat(quality): gate qualité avant publication"
```

---

### Task 6: Migration déterministe des sites existants

**Files:**
- Create: `src/site-engine/migrate-premium.ts`, `scripts/refresh-premium-sites.mjs`
- Modify: `src/lib/autopilot.ts`, `package.json`, `scripts/test.mjs`
- Test: `tests/migrate-premium.test.ts`

**Interfaces:**
- Consumes: `prospects.clientData`, `siteSpec`, `siteHtml`, `assertSiteQuality`.
- Produces: `needsPremiumRefresh(spec, html): boolean`, `buildPremiumSpecFromClientData(sheet): SiteSpec`.

- [ ] **Step 1: Write the failing test**

`tests/migrate-premium.test.ts` :
```ts
check("ancien sans design à migrer", needsPremiumRefresh(null, legacyHtml) === true);
check("v7 conforme pas à migrer", needsPremiumRefresh(premiumSpecFixture, compliantHtml) === false);
check("v7 non conforme à migrer", needsPremiumRefresh(premiumSpecFixture, htmlAvecTemoignage) === true);
check("spec reconstruit deterministe", buildPremiumSpecFromClientData(sheet).design?.paletteMode === "guide");
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: module not found.

- [ ] **Step 3: Implement**

Sélecteur : `siteSpec` absent/sans design OU `siteHtml` sans `data-guide` OU `assertSiteQuality` retourne des erreurs. Reconstruction depuis `clientData` sans LLM, guide par défaut `calendly-navy`/`immersive-full`. Limite à 1 site par exécution.

- [ ] **Step 4: Wire CLI et autopilot**

Script `scripts/refresh-premium-sites.mjs` avec `--dry-run`, commandes `sites:refresh-premium` et `sites:refresh-premium:dry`. L’autopilot réutilise le même sélecteur. Si la migration échoue : conserver l’ancien bundle, loguer dans `activities` + `leadNotes`, ne pas rejeter le lead.

- [ ] **Step 5: Verify**

Run: `npm test && npm run typecheck && npm run lint` — Expected: vert.

- [ ] **Step 6: Dry-run et commit**

Run: `npm run sites:refresh-premium:dry` — Expected: JSON avec candidats listés, aucun secret affiché.

```bash
git add src/site-engine/migrate-premium.ts scripts/refresh-premium-sites.mjs src/lib/autopilot.ts package.json scripts/test.mjs tests/migrate-premium.test.ts
git commit -m "feat(migration): régénération premium déterministe des sites en ligne"
```
