# Tableau des tâches QA — tests automatisés (Cucumber + Playwright, rapport Allure)

Tests E2E de l'application **mes-taches-app**, écrits en **Gherkin (Cucumber)** en français et exécutés par Playwright via [playwright-bdd](https://github.com/vitalets/playwright-bdd). Rapport **Allure**.

## Contenu

```
features/                    Scénarios Gherkin (# language: fr)
  connexion.feature          US-01 Compte QA et connexion (17 scénarios)
  taches.feature             US-02 Tâches sur le tableau (15 scénarios)
  commentaires.feature       US-03 Commentaires (5 scénarios)
steps/tableau.steps.ts       Définitions des étapes (Étant donné / Quand / Alors)
pages/                       Page objects : ConnexionPage, TableauPage
fixtures/index.ts            Fixtures (page objects, données, axe-core) + Given/When/Then
playwright.config.ts         Config : BASE_URL ou APP_DIR choisit la cible ; reporters list, html, allure
allurerc.mjs                 Config du rapport Allure 3
.github/workflows/tests.yml  Lint, TypeScript, scénarios, rapport Allure publié sur GitHub Pages
```

`.features-gen/` (généré par `bddgen`), `allure-results/` et `allure-report/` ne sont pas versionnés.

## Lancer en local

Les deux dépôts côte à côte (`mes-taches-app/` et `mes-taches-tests/`), puis :

```bash
cd mes-taches-tests
npm ci
npx playwright install chromium
npm run lint && npm run typecheck
npm test                     # bddgen + tous les scénarios
npm run test:smoke           # @smoke seulement
npm run allure:generate      # rapport dans allure-report/
npm run allure:open          # ouvre le rapport
```

| Variable | Effet |
|---|---|
| aucune | Playwright démarre l'app depuis `../mes-taches-app` |
| `APP_DIR=<chemin>` | Playwright démarre l'app depuis ce dossier |
| `BASE_URL=<url>` | Les scénarios visent cette URL (ex. le site déployé) |

## Règles couvertes

**US-01 Compte et connexion** — créer un compte connecte directement ; connexion avec un compte existant, insensible aux majuscules ; session gardée après rechargement ; déconnexion ; compte inconnu refusé ; nom déjà pris refusé (majuscules comprises) ; nom de 3 à 20 caractères (lettres, chiffres, `.`, `-`, `_`), espaces autour retirés.

**US-02 Tâches** — une tâche a un titre (80 caractères max), une date de début et une date de fin (fin après début), elle est signée par son auteur ; elle arrive dans « En cours » ; tout le monde voit toutes les tâches et peut passer une tâche en « Terminée » ou la remettre « En cours » ; seul l'auteur peut la supprimer ; tri par date de début ; données gardées après rechargement ; titre HTML affiché comme du texte ; 0 violation d'accessibilité critique ou sérieuse.

**US-03 Commentaires** — tout QA peut commenter toute tâche (même terminée) ; le commentaire est signé ; ordre d'ajout conservé ; commentaire vide ignoré ; gardés après rechargement.

Tags : `@smoke`, `@regression`, `@a11y`, `@US-01`, `@US-02`, `@US-03`.

## Pipelines

- **Ici (`tests.yml`)** : à chaque push ou pull request, et chaque nuit, contre la dernière version de l'app. Le rapport Allure est en artefact (`rapports`) et, sur `main`, publié sur le GitHub Pages de ce dépôt.
- **Dans mes-taches-app** : avant chaque déploiement (sur la nouvelle version) et après (sur le site publié), avec le rapport Allure en artefact.
- **À la main** : onglet Actions › Tests › Run workflow (`base_url` vide = app locale, ou une URL).

Le dépôt de l'app par défaut est `<même propriétaire>/mes-taches-app` (sinon, variable de dépôt `APP_REPO`).
