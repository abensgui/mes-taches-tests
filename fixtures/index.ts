import { expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { test as base, createBdd } from 'playwright-bdd';
import { ConnexionPage } from '../pages/ConnexionPage';
import { TableauPage } from '../pages/TableauPage';

// Point d'entrée unique : les steps importent Given / When / Then d'ici.
// Chaque scénario a son propre navigateur, donc un localStorage vide au départ.
type Fixtures = {
  connexionPage: ConnexionPage;
  tableauPage: TableauPage;
  /** Écrit des données dans le localStorage de l'app puis recharge la page. */
  preparerDonnees: (donnees: { comptes?: string[]; session?: string }) => Promise<void>;
  /** Scan axe-core : 0 violation critique ou sérieuse. */
  expectNoSeriousA11yViolations: () => Promise<void>;
};

export const CLE_DONNEES = 'tableau-qa:donnees';
export const CLE_SESSION = 'tableau-qa:session';

export const test = base.extend<Fixtures>({
  connexionPage: async ({ page }, use) => {
    await use(new ConnexionPage(page));
  },
  tableauPage: async ({ page }, use) => {
    await use(new TableauPage(page));
  },
  preparerDonnees: async ({ page }, use) => {
    await use(async ({ comptes = [], session }) => {
      await page.evaluate(
        ({ comptes, session, cleDonnees, cleSession }) => {
          const d = JSON.parse(localStorage.getItem(cleDonnees) || '{"comptes":[],"taches":[]}');
          for (const c of comptes) if (!d.comptes.includes(c)) d.comptes.push(c);
          localStorage.setItem(cleDonnees, JSON.stringify(d));
          if (session) localStorage.setItem(cleSession, session);
        },
        { comptes, session, cleDonnees: CLE_DONNEES, cleSession: CLE_SESSION },
      );
      await page.reload();
    });
  },
  expectNoSeriousA11yViolations: async ({ page }, use) => {
    await use(async () => {
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const blocking = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
      const detail = blocking.map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.target.join(' ')).join(' ; ')}`);
      expect(detail, 'violations WCAG critiques ou sérieuses').toEqual([]);
    });
  },
});

export const { Given, When, Then } = createBdd(test);
export { expect };
