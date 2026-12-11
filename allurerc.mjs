// Configuration du rapport Allure 3 (npm run allure:generate).
import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Tableau des tâches QA — tests Cucumber',
  output: './allure-report',
  historyPath: './allure-history.jsonl',
  plugins: {
    awesome: {
      options: {
        reportLanguage: 'fr',
        // Regroupement par fonctionnalité Gherkin (le navigateur est unique : Chromium).
        groupBy: ['subSuite'],
      },
    },
  },
});
