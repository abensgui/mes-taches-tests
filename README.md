# Mes tâches — tests automatisés (Playwright)

Tests E2E de l'application **mes-taches-app**, en TypeScript avec Playwright.

## Contenu

```
playwright.config.ts         Une seule config : BASE_URL ou APP_DIR choisit la cible
fixtures/index.ts            test, expect, page ouverte, contrôle d'accessibilité (axe-core)
pages/TachesPage.ts          Page object
data/taches.ts               Données synthétiques (préfixe e2e-)
tests/taches/                ajouter-tache.spec.ts (7 tests), gerer-taches.spec.ts (7 tests)
.github/workflows/tests.yml  Lint, TypeScript et tests sur la dernière version de l'app
```

## Cible des tests

| Variable | Effet |
|---|---|
| aucune | Playwright démarre l'app depuis le dossier voisin `../mes-taches-app` |
| `APP_DIR=<chemin>` | Playwright démarre l'app depuis ce dossier |
| `BASE_URL=<url>` | Les tests visent cette URL (ex. le site déployé), sans démarrer de serveur |

## Lancer en local

Les deux dépôts côte à côte :

```
mes-taches-app/
mes-taches-tests/
```

```bash
cd mes-taches-tests
npm ci
npx playwright install chromium
npm run lint && npm run typecheck
npx playwright test
npx playwright test --grep @smoke
```

## User stories et règles couvertes

**US-01 Ajouter une tâche**

| # | Règle | Tests |
|---|---|---|
| R1 | « Ajouter » ou Entrée ajoute la tâche et vide le champ | ajoute une tâche… avec le bouton Ajouter ; …avec la touche Entrée |
| R2 | Tâche vide refusée : « Saisis une tâche avant de l'ajouter. » | refuse une tâche vide avec un message |
| R3 | Espaces au début et à la fin retirés | retire les espaces au début et à la fin du texte |
| R4 | 80 caractères maximum : « La tâche ne doit pas dépasser 80 caractères. » | accepte… 80 caractères ; refuse… 81 caractères |
| R5 | Le message d'erreur disparaît après un ajout valide | efface le message d'erreur après un ajout valide |

**US-02 Gérer mes tâches**

| # | Règle | Tests |
|---|---|---|
| R6 | Cocher marque la tâche terminée | marque une tâche comme terminée |
| R7 | « Supprimer » retire seulement la tâche choisie | supprime une tâche de la liste |
| R8 | Compteur « Aucune tâche à faire » / « 1 tâche à faire » / « N tâches à faire » | affiche le nombre de tâches à faire… |
| R9 | Filtres « Toutes », « À faire », « Terminées » | montre seulement les tâches à faire… ; …terminées |
| R10 | Tâches et état gardés après rechargement | garde les tâches et leur état après un rechargement |
| R11 | 0 violation d'accessibilité critique ou sérieuse (WCAG 2.1 AA) | ne présente aucune violation d'accessibilité… |

Tags : `@smoke` (ajouter, terminer, supprimer), `@regression`, `@a11y`, `@US-01`, `@US-02`.

## Pipelines

- **Ici (`tests.yml`)** : à chaque push ou pull request sur ce dépôt, et chaque nuit, contre la dernière version de l'app servie en local.
- **Après chaque déploiement** : le pipeline de mes-taches-app lance ce workflow (« Run workflow » avec `base_url` = site déployé) ; tous les tests tournent sur le site publié.
- **Avant chaque déploiement** : le pipeline de mes-taches-app récupère ce dépôt et lance les tests sur la nouvelle version ; le déploiement n'a lieu que s'ils passent.
- **À la main** : onglet Actions › Tests › Run workflow (laisser `base_url` vide pour l'app locale, ou mettre une URL).

Le dépôt de l'app par défaut est `<même propriétaire>/mes-taches-app` (sinon, variable de dépôt `APP_REPO`).
