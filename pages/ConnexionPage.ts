import { expect, type Locator, type Page } from '@playwright/test';

/** Écran de connexion / création de compte. */
export class ConnexionPage {
  readonly titre: Locator;
  readonly champNom: Locator;
  readonly boutonConnecter: Locator;
  readonly boutonCreer: Locator;
  readonly erreur: Locator;

  constructor(readonly page: Page) {
    this.titre = page.getByRole('heading', { name: 'Tableau des tâches QA', level: 1 });
    this.champNom = page.getByLabel("Nom d'utilisateur");
    this.boutonConnecter = page.getByRole('button', { name: 'Se connecter' });
    this.boutonCreer = page.getByRole('button', { name: 'Créer un compte' });
    this.erreur = page.locator('#erreur-connexion');
  }

  async expectAffichee() {
    await expect(this.champNom).toBeVisible();
    await expect(this.boutonConnecter).toBeVisible();
  }

  async creerCompte(nom: string) {
    await this.champNom.fill(nom);
    await this.boutonCreer.click();
  }

  async seConnecter(nom: string) {
    await this.champNom.fill(nom);
    await this.boutonConnecter.click();
  }
}
