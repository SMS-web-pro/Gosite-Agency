# Design — Prompt complet fiche client + style guide pour le Coder

Date : 2026-12-02

## Intention

Le LLM du Coder doit recevoir **toute la fiche client** (sauf champs vides/NA) et **le style guide complet retenu** pour produire un `SiteSpec` fidèle à la niche, au ton et à la direction artistique. Le HTML reste rendu par le moteur déterministe : la qualité, le gate et les tests ne sont pas remis en cause.

## Objectifs

- Injecter dynamiquement tous les champs non vides de `clientData` dans le prompt utilisateur du LLM.
- Injecter le guide de style complet (palette, typographie, spacing, radius, shadows, Do/Don’t, imagerie, layout) correspondant au guide retenu.
- Sélectionner le guide de façon déterministe depuis la fiche client (plus de choix aléatoire du LLM), afin de pouvoir injecter le document complet avant génération.
- Forcer le `design.styleGuide` du spec généré au guide déterministe ; le LLM produit uniquement le contenu.
- Conserver le `SiteSpec` validé Zod, le rendu déterministe, le gate qualité et les images locales.

## Non-objectifs

- Ne pas faire produire le HTML complet par le LLM.
- Ne pas autoriser Unsplash/Pexels dans le HTML publié : le moteur utilise uniquement `images/*` embarqués, avec pack local de repli.
- Ne pas modifier le système de guides CSS déjà implémenté (`styleGuideCSS`).
- Ne pas supprimer les garde-fous anti-contenu inventé.

## Anti-objectifs

- Un prompt tronqué qui omet des champs réels du lead (adresse, horaires, note, services, langue…).
- Un guide injectionné partiellement (résumé seul) alors que le design demande les tokens complets.
- Un LLM qui choisit un guide autre que celui injecté.

## Contraintes

- Vercel Hobby : 60 s max par fonction ; un seul appel LLM par génération, pas de second tour.
- Format de sortie inchangé : JSON `SiteSpec`, validé Zod puis réparé.
- 7 guides existants dans `src/site-engine/design/style-guides.ts` avec ids stables.
- `scripts/test.mjs` copie les modules `site-engine` dans `tests/_lib` pour les tests.
- Tests existants : 48 suites, CI verte.

## Approches

1. **Prompt enrichi + guide présélectionné + rendu déterministe** (retenue). La fiche complète et le guide complet sont injectés ; le guide est choisi par mapping déterministe depuis `BUSINESS_TYPE`/niche ; le LLM remplit le `SiteSpec` sous contrainte. Coût : mapping à maintenir, mais sortie prévisible et testable.
2. **LLM produit le HTML brut** (éliminé). Correspond littéralement au prompt de l’utilisateur, mais casse le determinisme, réintroduit les liens cassés, les contenus inventés et rend le gate inopérant.
3. **Deux appels LLM** (éliminé) : d’abord choisir le guide, puis générer avec le guide complet. Coût : latence et risque de dépasser le budget Vercel.

## Décisions prises

- Guide présélectionné par mapping `BUSINESS_TYPE`/`NICHE_LABEL` vers l’un des 7 ids ; fallback `calendly-navy`.
- Le guide complet est stocké sous forme de texte dans `src/site-engine/design/style-guides.ts` via une fonction `styleGuideFullPrompt(id)` ; injecté dans le prompt système, pas dans l’user prompt, pour éviter la duplication.
- `buildUserPrompt` itère `Object.entries(sheet)` et ignore les valeurs vides, `"NA"`, `"N/A"`, `"none"`, `"inconnu"` ; ajoute une section `FICHE CLIENT COMPLÈTE`.
- `repairSpecJson` force `design.styleGuide = guideDeterministe` et `paletteMode = "guide"`.
- Le prompt conserve l’interdiction explicite des témoignages et chiffres inventés, et l’obligation d’images locales.

## Laissé à l’implémentation

- Détail du mapping niche → guide (cohérent avec les 7 ids existants).
- Longueur exacte des textes de guides complets (format Markdown compact, tokens essentiels seulement).
- Noms des helpers et messages de test dans le plan.

## Critères d’acceptation

- Le prompt envoyé au LLM contient tous les champs réels de la fiche et le guide complet sélectionné.
- Le `design.styleGuide` généré correspond toujours au guide déterministe.
- Aucun site généré ne contient d’URL Unsplash/Pexels ni de témoignage/chiffre inventé.
- `npm test`, typecheck, lint et CI restent verts.
