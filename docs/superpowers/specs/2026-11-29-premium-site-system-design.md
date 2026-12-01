# Design — Système de rendu premium déterministe pour le Coder GoSite Digital

Date : 2026-11-29

## Intention

Les sites produits par le Coder ne sont pas acceptables pour un client payant : héros faible, logo en texte, menu basique, boutons génériques, animations absentes quand le CDN ne répond pas, images parfois invisibles, témoignages et chiffres inventés. Le but n’est pas d’ajouter une nouvelle couche de prompt, mais de rendre le **rendu lui-même** professionnel et prévisible, quelle que soit la qualité brute du LLM.

Le LLM ne doit produire que du contenu vérifiable. La structure, le design, les animations, le logo et les garde-fous sont déterministes et appartiennent au moteur.

## Objectifs

- Un site généré possède toujours : un héro immersif avec photo réelle, un logo SVG sectoriel, une navigation structurée, des boutons soignés, des sections éditées, des animations visibles même sans GSAP CDN.
- Aucun contenu inventé : pas de témoignage, note, statistique, garantie ou horaire absent de la fiche client.
- Les icônes de services sont choisies par mapping secteur, jamais par une initiale « D / C / R ».
- Les actions CTA sont cohérentes avec leur libellé (« Appeler » → `tel:`, devis → `#contact`, etc.).
- Un gate qualité bloque toute publication qui ne satisfait pas ces règles.
- Tous les sites déjà en ligne sans `DesignSpec` sont régénérés avec la couche premium.

## Non-objectifs

- Ne pas générer un site entièrement par LLM (HTML libre) : le rendu reste déterministe.
- Ne pas ajouter de dépendance npm : GSAP reste CDN optionnel, le CSS natif gère les animations de base.
- Ne pas autoriser de hotlink d’images externes dans le HTML publié.
- Ne pas réparer manuellement chaque site : la migration doit être scriptée.

## Anti-objectifs

- Un site avec `hero-split`, `IntersectionObserver` seul ou `icon-badge` textuel ne doit plus être considéré comme conforme pour un lead généré.
- Un site avec témoignages inventés ou chiffres du type « 100 % », « +10 ans », « 500 clients » ne doit pas être publié.
- Le gate ne doit pas transformer un lead non conforme en blocage : il rejette le lead et le batch continue (comportement déjà livré).

## Contraintes

- Moteur actuel : `buildSiteV7` → `generateSiteSpec` → `renderFullSite` → bundle.
- 7 guides existants : `craft-scrapbook`, `ai-brutalist`, `calendly-navy`, `awesomic-grid`, `interviews-editorial`, `officevibe-playful`, `basis-technical`.
- Variantes de héros autorisées : `immersive-full`, `editorial-split`, `collage`, `brutalist`, `technical`. `hero.style` doit rester `"immersive"`.
- GSAP/ScrollTrigger 3.12.5 via `cdn.jsdelivr.net`, `defer`, avec repli `revealAll()` à 2,5 s. Aucun pin, scroll-jacking ni ScrollSmoother.
- Marqueur v7 : `name="generator" content="gosite-site-engine/v7"`.
- Images locales uniquement : fichiers `images/hero.*`, `images/about.*`, `images/work-N.*` embarqués dans le bundle.
- Tests existants : 43 suites, `npm test`, `npm run typecheck`, `npm run lint`.
- Environnement cible : Vercel Hobby, fonction 60 s max ; tout gate doit être rapide et synchrone.

## État actuel — preuves

- `les-coiffeurs-de-la-rue.gosite.digital` : marqueur v7 mais **aucun `data-guide`/`data-motion`**, pas de GSAP, `hero-split`, `<span class="icon-badge">C</span>`, `IntersectionObserver` legacy. Cause : spec sans `DesignSpec`, jamais régénéré.
- `plombier-eau-top.gosite.digital` : `data-guide="basis-technical"`, GSAP présent, `hero-immersive`, mais logo texte, menu 5 liens, `<span class="service-icon">D</span>`, CTA « Appeler l’atelier » → `#services`, témoignages et « 7j/7 » non vérifiés.
- Les deux `images/hero.jpg` répondent `200 image/jpeg` : le problème d’affichage vient du rendu/fallback, pas du fichier.
- `.hero-immersive-media` n’est pas dans la liste de fallback en dégradé (`base.ts`) : si l’image est masquée par `onerror`, le héro perd son visuel.

## Approches envisagées

1. **Système composants premium déterministe + gate qualité + migration** (retenue). Le moteur possède et impose la structure ; le LLM fournit seulement un contenu borné. Résultat prévisible, testable, applicable à tous les sites. Coût : refonte de plusieurs composants et d’un script de migration.
2. **Enrichissement des prompts seuls** (éliminé). Peu coûteux, mais ne corrige ni les anciens sites sans design, ni le logo, ni le menu, ni les animations sans CDN.
3. **Génération HTML libre par le LLM** (éliminé). Plus de variété, mais sortie imprévisible, régression des tests de conformité et risque de contenu inventé accru.

## Décisions de conception

### 1. Structure déterministe

- Créer un module `src/site-engine/design/premium-shell.ts` responsable de produire les parties structurantes : logo SVG, navigation, héro, CTA, bandeau de confiance. Les composants existants de `src/site-engine/components/` sont adaptés pour l’utiliser au lieu de produire leur propre variante pauvre.
- Le logo est un **SVG inline** généré depuis `BUSINESS_TYPE`/niche et le nom du commerce : symbole sectoriel + wordmark typé, pas un simple texte. Même logo décliné en version claire dans le footer.
- La navigation est un ensemble structuré : `.brand` avec SVG, liens vers `#services`, `#process`, `#reviews`, `#faq`, `#contact` selon les sections présentes, CTA téléphone à droite, burger accessible en mobile.
- Les boutons utilisent une hiérarchie visuelle explicite (primaire accent, secondaire verre, tertiaire texte) avec icône et états hover/focus, pas des `<a class="btn">` nus.

### 2. Héro et images

- Un seul héro premium par site, basé sur `data-guide`/`design.hero`. `hero-split` reste possible uniquement pour les specs legacy sans design, jamais pour un lead généré.
- Le conteneur `.hero-immersive-media` reçoit le même fallback dégradé que `.hero-media`/`.hero-bg` ; `onerror` masque l’`img` mais le parent reste visuel.
- Toute image manquante est remplacée par le pack local R2 déterministe (`resolveImages`) avant rendu ; aucun `images.unsplash.com` ni URL externe.
- `alt` des images décrit le métier + la ville, jamais le seul nom du commerce.

### 3. Contenu contraint

- `generate-spec.ts` continue de produire un `SiteSpec` validé Zod, mais le prompt et le `repairSpecJson` interdisent explicitement :
  - les sections `testimonials` avec `items` lorsque `GOOGLE_RATING`/`REVIEW_COUNT` sont absents (la section est omise, pas inventée) ;
  - les chiffres non présents dans la fiche (`100 %`, `+N ans`, `N clients`, garanties) ;
  - les champs `icon` hors registre fermé.
- Un registre d’icônes par secteur mappe `BUSINESS_TYPE` vers un SVG (déjà commencé dans `icons.ts`) : le Coder ignore l’`icon` proposé par le LLM et choisit lui-même l’icône par mapping.
- Les actions CTA sont normalisées : `call` → `tel:PHONE_LINK`, `whatsapp` → `wa.me`, `quote/form` → `#contact`, `services` → `#services`, `link` → cible explicite. Le libellé et l’action ne peuvent plus se contredire.
- Les horaires affichés viennent uniquement de la fiche ; champ vide = section omise.

### 4. Animations

- Animations CSS natives (apparition, transition, hover, cascade) activées par des classes ajoutées au rendu, indépendantes du CDN.
- GSAP/ScrollTrigger reste une **amélioration** : timelines, parallaxe douce, batch. Si le CDN échoue, le fallback `revealAll()` et le CSS natif donnent déjà un site animé et lisible.
- Aucune dépendance à `IntersectionObserver` pour un site généré avec design ; le script premium est utilisé.

### 5. Gate qualité avant publication

- Nouveau module pur `src/site-engine/quality.ts` : `assertSiteQuality(spec, sheet, html): string[]`.
- Vérifie au minimum : design présent, héro immersif, image locale non vide, logo SVG présent, navigation structurée, script motion premium présent, pas de `tel:`/`mailto:` invalide, pas de `undefined`/`null` visible, pas de témoignage sans note réelle, pas de chiffre inventé, pas de `icon-badge` textuel, pas de `hero-split` pour un spec avec design.
- Appelé dans `buildSiteV7` avant retour du bundle : si des erreurs sont trouvées, le lead est rejeté via `rejectLead` (déjà en place) et le batch continue. Le gate ne bloque pas le tick.
- Le gate est pur et testé sans DB.

### 6. Migration des sites existants

- Script `scripts/refresh-premium-sites.mjs` avec `--dry-run` : sélectionne les prospects `deployedUrl` non null dont `site_spec` est absent ou sans `design`, ou dont `site_html` manque de `data-guide`.
- Pour chaque candidat : reconstruit un spec conforme (design par défaut adapté au guide existant ou `calendly-navy`/`immersive-full`), re-rend via `renderFullSite`, redéploie le bundle, met à jour `siteSpec`/`siteBundle`/`siteHtml`.
- Limite par exécution (ex. 1 site) pour rester sous le budget Vercel ; exécution répétée jusqu’à purge de la file.
- Commande npm `sites:refresh-premium` et variante `sites:refresh-premium:dry`.

### 7. Décisions du builder check

- **Migration des sites déjà designés** : le sélecteur couvre aussi tout site dont le HTML échoue au gate qualité, pas seulement l’absence de `design`/`data-guide`. Le cas `plombier-eau-top` est donc concerné.
- **Portée du gate** : `assertSiteQuality` est appelé dans `renderFullSite` uniquement pour les specs avec `design` ; les specs legacy sans design restent rendables. Le script de migration applique le même gate avant redéploiement.
- **Coexistence avec l’autopilot** : la migration par tick existante est conservée mais utilisera le même gate et le même moteur ; le script CLI ne fait que déclencher la même fonction sur un nombre limité de sites, sans sélecteur concurrent.
- **Témoignages** : la section `testimonials` est supprimée du rendu premium. Elle est remplacée par un bloc « Réputation » dérivé uniquement de `GOOGLE_RATING`/`REVIEW_COUNT`. Aucun nom ni citation inventé.
- **Reconstruction des specs sans design** : déterministe depuis `clientData` + guide par défaut, sans nouvel appel LLM, afin de ne pas réintroduire de contenu inventé pendant la migration.
- **Câblage du rejet** : `buildSiteV7` reste pur. Le gate remonte ses erreurs à `buildProspectSite`, qui appelle `rejectLead` avec la raison. Les modules moteur ne font pas d’écriture DB.
- **Échec de migration d’un site déjà déployé** (arbitrage utilisateur) : l’ancien bundle est conservé, l’échec est journalisé dans les activités et les notes internes, le lead reste `deployed`/`contacted`/`paid`. Aucun rejet automatique d’un client déjà en ligne ; reprise manuelle possible.

## Laissé à l’implémentation

- Noms exacts des helpers, listes précises des.mapper d’icônes et des motifs de chiffres interdits.
- Découpage des tâches TDD et ordre des commits dans le plan.
- Choix du guide par défaut lors de la migration si le spec n’en a aucun (proposition : `calendly-navy` + `immersive-full`, neutre et professionnel).
- Seuils et messages du gate qualité, cohérents avec le style de log existant.

## Critères d’acceptation

- Un site généré récemment contient `data-guide`, `data-motion`, un SVG de logo, un héro immersif avec image locale visible, une navigation structurée et des animations actives même sans GSAP.
- Aucun site publié ne contient de témoignage ou chiffre inventé, de `tel:`/`mailto:` invalide, de `undefined`/`null` visible ou d’icône textuelle.
- Les sites déjà en ligne sans design sont progressivement régénérés en premium par le script de migration.
- `npm test` reste vert, CI verte, e2e navigateur verte.
