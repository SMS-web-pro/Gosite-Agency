# Design — Robustesse du pipeline GoSite Digital (rejet des leads non conformes)

Date : 2026-11-29

## Intention

Un lead incomplet (ex. MK Plomberie sans `PHONE`/`PHONE_LINK`) doit être rejeté proprement avec une motif clair, sans jamais bloquer les agents ni les leads suivants. Les critères de qualité restent stricts : on ne baisse pas les exigences, on change la gestion de l’échec.

## Objectifs

- Isoler le traitement par lead dans la boucle autopilot (Mapper, Coder, Deployer, Saler).
- Rejeter immédiatement un lead dont la fiche est invalide, avec motif `Champs manquants: PHONE, PHONE_LINK` et trace dans ses notes internes.
- Garantir qu’aucun site généré ne contient `tel:`/`mailto:` invalides ni texte `undefined` / `null` issu d’un champ vide.
- Fournir un script de maintenance pour purger les leads `validated` bloqués depuis > 24 h avec échecs répétés, et l’exécuter sur la file actuelle.

## Non-objectifs

- Baisser les critères `validateSheet` ou injecter des données fictives (numéro, email, horaires).
- Supprimer des leads : ils passent en `rejected`, ils ne sont pas effacés.
- Modifier la logique métier des agents Validator/Emailor (leurs rejets sont déjà légitimes).

## Anti-objectifs

- Un lead rejeté ne doit plus jamais être retenté par l’auto-pilote.
- Une erreur de configuration ou de données sur un lead ne doit pas interrompre le batch.

## Contraintes

- Schéma DB existant : `prospects.stage`, `rejectReason`, `failCount`, `updatedAt` ; table `leadNotes` pour les notes internes.
- Pipeline production : `buildProspectSite` → `buildSiteV7` → `generateSiteSpec` → `renderFullSite`.
- Les helpers de rendu (`safeUrl`, `ctaHref`, `escapeHtml`) existent déjà et doivent être réutilisés.
- Tests : `npm test` (40 suites), `npm run typecheck`, `npm run lint`.

## Approches envisagées

1. **Centraliser `rejectLead` + isolation stricte par lead** (retenue). Un seul helper écrit stage/motif/note/log ; la boucle remplace tout `break` d’erreur par `continue` ; Mapper appelle le helper au lieu de throw ; Coder assainit la fiche ; script de purge dédié. Trade-off : quelques fichiers touchés, mais une seule sémantique de rejet.
2. **Correctif minimal** (éliminé) : retirer le `break` config et faire rejeter Mapper sans sanitisation ni purge. Trade-off : laisse les champs vides et la file actuelle bloquée — ne satisfait pas les critères 3 et 4.
3. **File de dead-letter avec retry différé** (éliminé) : files et compteurs supplémentaires. Trade-off : sur-ingénierie pour un besoin de rejet définitif.

## Décisions de conception retenues

- `rejectLead(prospect, reason)` dans `src/lib/pipeline.ts` (ou helper partagé importé par autopilot) : `stage: "rejected"`, `rejectReason`, `failCount: 0`, `updatedAt`, insertion dans `leadNotes` (`author: "AUTOPilot"`) et `logActivity` niveau `warn`/`error`.
- Dans `autopilot.ts`, chaque itération de `for (const p of batch)` est déjà dans un `try/catch` : supprimer le `break` sur `non configuré|requis`, appeler `rejectLead` puis `continue`. Aucune exception ne sort de la boucle.
- Mapper (`mapProspect`) : garder `validateSheet` ; si invalide, appeler `rejectLead` avec `Champs manquants: ${validation.missing.join(", ")}`, retourner `{ ok: false, rejected: true }` et ne pas lancer d’erreur.
- Coder : assainir la fiche en amont (`buildEngineSheet` / entrée de `generateSiteSpec`) en supprimant les clés vides `PHONE`, `PHONE_LINK`, `EMAIL`, horaires, `MAPS_EMBED`, etc. ; les composants qui testent déjà la présence omettent la section. `safeUrl` reste le garde-fou final.
- Maintenance : `src/lib/maintenance.ts` expose `purgeStaleValidatedLeads()` (stage `validated`, `updatedAt < now-24h`, `failCount > 0`, retour en `rejected` avec motif explicite + note). Script `scripts/purge-stale-leads.mjs` + entrée npm `leads:purge-stale`. Exécution immédiate une fois le code déployé.

## Laissé à l’implémentation

- Noms exacts des helpers et messages de log, cohérents avec le style existant.
- Tests TDD : rejet Mapper sans exception, continuation du batch après erreur, rendu sans placeholders, purge ciblée.
- Vérification : `npm test`, `npm run typecheck`, `npm run lint`, puis exécution du script de purge sur la base de production.
