import { test as base, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { TachesPage } from '../pages/TachesPage';

// Point d'entrée unique : les specs importent test et expect d'ici.
type Fixtures = {
  /** Page Mes tâches déjà ouverte (chaque test a son propre navigateur, donc une liste vide). */
  tachesPage: TachesPage;
  /** Scan axe-core : 0 violation critique ou sérieuse. */
  expectNoSeriousA11yViolations: () => Promise<void>;
};

export const test = base.extend<Fixtures>({
  tachesPage: async ({ page }, use) => {
    const tachesPage = new TachesPage(page);
    await tachesPage.goto();
    await use(tachesPage);
  },
  expectNoSeriousA11yViolations: async ({ page }, use) => {
    await use(async () => {
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const blocking = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
      expect(blocking.map((v) => `${v.id}: ${v.help}`), 'violations WCAG critiques ou sérieuses').toEqual([]);
    });
  },
});

export { expect };
