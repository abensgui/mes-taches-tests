import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// Scénarios Gherkin (features/*.feature) + steps (steps/*.ts), exécutés par Playwright via playwright-bdd.
// La cible se choisit par variables d'environnement :
// - BASE_URL défini (ex. le site déployé) : les tests visent cette URL ;
// - sinon Playwright démarre l'app depuis APP_DIR (par défaut le dépôt voisin ../mes-taches-app).
const PORT = 4173;
// '||' et non '??' : en CI, BASE_URL peut exister mais être vide.
const baseURL = process.env.BASE_URL || `http://127.0.0.1:${PORT}/`;
const appDir = path.resolve(process.env.APP_DIR || path.join(__dirname, '..', 'mes-taches-app'));
const environnement = process.env.TEST_ENV ?? 'local';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['steps/**/*.ts', 'fixtures/index.ts'],
  language: 'fr',
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ...(process.env.CI ? [['junit', { outputFile: 'results/junit.xml' }] as const] : []),
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: false,
        environmentInfo: {
          Environnement: environnement,
          URL: baseURL,
          'Commit tests': process.env.GITHUB_SHA ?? 'local',
          'Commit app': process.env.APP_SHA ?? 'local',
          Navigateur: 'Chromium',
        },
      },
    ],
  ],
  metadata: {
    commit: process.env.GITHUB_SHA,
    appCommit: process.env.APP_SHA,
    environment: environnement,
  },
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    testIdAttribute: 'data-testid',
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `node ${JSON.stringify(path.join(appDir, 'scripts', 'serveur.mjs'))} ${PORT}`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
