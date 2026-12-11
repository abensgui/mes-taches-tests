import { expect, type Locator, type Page } from '@playwright/test';

export type Colonne = 'En cours' | 'Terminées';
export type Statut = 'En cours' | 'Terminée';

/** Tableau des tâches : formulaire, colonnes En cours / Terminées, cartes de tâche. */
export class TableauPage {
  readonly utilisateurCourant: Locator;
  readonly boutonDeconnexion: Locator;
  readonly champTitre: Locator;
  readonly champDebut: Locator;
  readonly champFin: Locator;
  readonly boutonAjouter: Locator;
  readonly erreur: Locator;

  constructor(readonly page: Page) {
    this.utilisateurCourant = page.getByTestId('utilisateur-courant');
    this.boutonDeconnexion = page.getByRole('button', { name: 'Se déconnecter' });
    this.champTitre = page.getByLabel('Titre', { exact: true });
    this.champDebut = page.getByLabel('Début', { exact: true });
    this.champFin = page.getByLabel('Fin', { exact: true });
    this.boutonAjouter = page.getByRole('button', { name: 'Ajouter la tâche' });
    this.erreur = page.locator('#erreur-tache');
  }

  // ----- Colonnes -----
  colonne(nom: Colonne): Locator {
    return this.page.getByRole('list', { name: nom === 'En cours' ? 'Tâches en cours' : 'Tâches terminées' });
  }
  /** Cartes de tâche d'une colonne (sans les commentaires imbriqués). */
  taches(nom: Colonne): Locator {
    return this.colonne(nom).getByTestId('tache');
  }
  nombre(nom: Colonne): Locator {
    return this.page.getByTestId(nom === 'En cours' ? 'nombre-en-cours' : 'nombre-terminees');
  }
  toutesLesTaches(): Locator {
    return this.page.getByTestId('tache');
  }

  // ----- Une tâche -----
  tache(titre: string): Locator {
    return this.page.getByRole('listitem', { name: titre, exact: true });
  }
  auteur(titre: string): Locator {
    return this.tache(titre).getByTestId('auteur');
  }
  debut(titre: string): Locator {
    return this.tache(titre).getByTestId('debut');
  }
  fin(titre: string): Locator {
    return this.tache(titre).getByTestId('fin');
  }
  statut(titre: string): Locator {
    return this.page.getByRole('combobox', { name: `Statut de « ${titre} »` });
  }
  boutonSupprimer(titre: string): Locator {
    return this.page.getByRole('button', { name: `Supprimer « ${titre} »` });
  }
  commentaires(titre: string): Locator {
    return this.page.getByRole('list', { name: `Commentaires de « ${titre} »` }).getByTestId('commentaire');
  }
  champCommentaire(titre: string): Locator {
    return this.page.getByRole('textbox', { name: `Commentaire sur « ${titre} »` });
  }

  // ----- Actions -----
  async expectAffiche(nom: string) {
    await expect(this.utilisateurCourant).toHaveText(nom);
    await expect(this.boutonAjouter).toBeVisible();
  }

  /** Dates au format AAAA-MM-JJTHH:MM ; chaîne vide = champ laissé vide. */
  async ajouterTache(titre: string, debut: string, fin: string) {
    await this.champTitre.fill(titre);
    if (debut) await this.champDebut.fill(debut);
    if (fin) await this.champFin.fill(fin);
    await this.boutonAjouter.click();
  }

  async changerStatut(titre: string, statut: Statut) {
    await this.statut(titre).selectOption({ label: statut });
  }

  async commenter(titre: string, texte: string) {
    await this.champCommentaire(titre).fill(texte);
    await this.page.getByRole('button', { name: `Commenter « ${titre} »` }).click();
  }

  async seDeconnecter() {
    await this.boutonDeconnexion.click();
  }
}
