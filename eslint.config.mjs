// ESLint + eslint-plugin-playwright, règles recommandées.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  {
    ignores: [
      'node_modules/',
      'playwright-report/',
      'test-results/',
      'results/',
      '.features-gen/',
      'allure-results/',
      'allure-report/',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['steps/**/*.ts', 'fixtures/**/*.ts', 'pages/**/*.ts'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': ['error', { allowConditional: true }],
      // Les steps Cucumber ne sont pas des tests : expect est dans les steps « Alors ».
      'playwright/expect-expect': 'off',
      'playwright/no-standalone-expect': 'off',
    },
  },
);
