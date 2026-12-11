import { type Locator, type Page, expect } from '@playwright/test';

// Page unique de l'application Mes tâches.
export class TachesPage {
  readonly champ: Locator;
  readonly boutonAjouter: Locator;
  readonly erreur: Locator;
  readonly liste: Locator;
  readonly taches: Locator;
  readonly messageVide: Locator;
  readonly compteur: Locator;

  constructor(private readonly page: Page) {
    this.champ = page.getByLabel('Nouvelle tâche');
    this.boutonAjouter = page.getByRole('button', { name: 'Ajouter' });
    this.erreur = page.getByRole('alert');
    this.liste = page.getByRole('list', { name: 'Liste des tâches' });
    this.taches = this.liste.getByRole('listitem');
    this.messageVide = page.getByText("Aucune tâche pour l'instant.");
    this.compteur = page.getByTestId('compteur');
  }

  // './' garde le chemin de baseURL (utile sur GitHub Pages : /<repo>/).
  async goto() {
    await this.page.goto('./');
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Mes tâches' })).toBeVisible();
  }

  tache(texte: string): Locator {
    return this.taches.filter({ hasText: texte });
  }

  caseTache(texte: string): Locator {
    return this.page.getByRole('checkbox', { name: texte });
  }

  async ajouter(texte: string) {
    await this.champ.fill(texte);
    await this.boutonAjouter.click();
  }

  async ajouterAvecEntree(texte: string) {
    await this.champ.fill(texte);
    await this.champ.press('Enter');
  }

  async terminer(texte: string) {
    await this.caseTache(texte).check();
  }

  async supprimer(texte: string) {
    await this.page.getByRole('button', { name: `Supprimer « ${texte} »` }).click();
  }

  async filtrer(nom: 'Toutes' | 'À faire' | 'Terminées') {
    await this.page.getByRole('button', { name: nom, exact: true }).click();
  }

  async recharger() {
    await this.page.reload();
    await this.expectLoaded();
  }
}
