import { Given, When, Then, expect } from '../fixtures';
import type { Colonne, Statut } from '../pages/TableauPage';

/** "12/12/2026 09:00" → "2026-12-12T09:00" (valeur d'un champ datetime-local). Vide → vide. */
function versChampDate(date: string): string {
  if (!date.trim()) return '';
  const m = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/.exec(date.trim());
  if (!m) throw new Error(`Date attendue au format JJ/MM/AAAA HH:MM, reçu : "${date}"`);
  const [, j, mo, a, h, mi] = m;
  return `${a}-${mo}-${j}T${h}:${mi}`;
}

const liste = (texte: string) => texte.split(',').map((s) => s.trim()).filter(Boolean);

// ---------- Ouverture et comptes ----------

Given("j'ouvre le tableau des tâches QA", async ({ page, connexionPage }) => {
  await page.goto('./');
  await expect(connexionPage.titre).toBeVisible();
});

Given('les comptes {string} existent', async ({ preparerDonnees }, comptes: string) => {
  await preparerDonnees({ comptes: liste(comptes) });
});

When('je crée le compte {string}', async ({ connexionPage }, nom: string) => {
  await connexionPage.creerCompte(nom);
});

When('je crée un compte avec un nom fait de {int} espaces', async ({ connexionPage }, n: number) => {
  await connexionPage.creerCompte(' '.repeat(n));
});

When('je me connecte avec {string}', async ({ connexionPage, tableauPage }, nom: string) => {
  // Si quelqu'un est déjà connecté, on se déconnecte d'abord.
  if (await tableauPage.boutonDeconnexion.isVisible()) await tableauPage.seDeconnecter();
  await connexionPage.seConnecter(nom);
});

When('je me déconnecte', async ({ tableauPage }) => {
  await tableauPage.seDeconnecter();
});

When('je recharge la page', async ({ page }) => {
  await page.reload();
});

Then('je suis connecté en tant que {string}', async ({ tableauPage }, nom: string) => {
  await tableauPage.expectAffiche(nom);
});

Then("l'écran de connexion est affiché", async ({ connexionPage, tableauPage }) => {
  await connexionPage.expectAffichee();
  await expect(tableauPage.boutonDeconnexion).toBeHidden();
});

Then("après rechargement l'écran de connexion est toujours affiché", async ({ page, connexionPage }) => {
  await page.reload();
  await connexionPage.expectAffichee();
});

Then('le message de connexion {string} est affiché', async ({ connexionPage }, message: string) => {
  await expect(connexionPage.erreur).toHaveText(message);
});

// ---------- Tâches ----------

When(
  "j'ajoute la tâche {string} du {string} au {string}",
  async ({ tableauPage }, titre: string, debut: string, fin: string) => {
    await tableauPage.ajouterTache(titre, versChampDate(debut), versChampDate(fin));
  },
);

When("j'ajoute une tâche dont le titre fait {int} caractères", async ({ tableauPage }, n: number) => {
  await tableauPage.ajouterTache('T'.repeat(n), '2026-12-12T09:00', '2026-12-12T10:00');
});

Given(
  '{string} a créé la tâche {string} du {string} au {string}',
  async ({ connexionPage, tableauPage }, auteur: string, titre: string, debut: string, fin: string) => {
    if (await tableauPage.boutonDeconnexion.isVisible()) await tableauPage.seDeconnecter();
    await connexionPage.seConnecter(auteur);
    await tableauPage.expectAffiche(auteur);
    await tableauPage.ajouterTache(titre, versChampDate(debut), versChampDate(fin));
    await expect(tableauPage.tache(titre)).toBeVisible();
    await tableauPage.seDeconnecter();
  },
);

When('je passe la tâche {string} au statut {string}', async ({ tableauPage }, titre: string, statut: string) => {
  await tableauPage.changerStatut(titre, statut as Statut);
});

When('je supprime la tâche {string}', async ({ tableauPage }, titre: string) => {
  await tableauPage.boutonSupprimer(titre).click();
});

Then(
  'la tâche {string} est dans la colonne {string}',
  async ({ tableauPage }, titre: string, colonne: string) => {
    const autre: Colonne = colonne === 'En cours' ? 'Terminées' : 'En cours';
    await expect(tableauPage.colonne(colonne as Colonne).getByRole('listitem', { name: titre, exact: true })).toBeVisible();
    await expect(tableauPage.colonne(autre).getByRole('listitem', { name: titre, exact: true })).toHaveCount(0);
    await expect(tableauPage.statut(titre)).toHaveValue(colonne === 'En cours' ? 'en-cours' : 'terminee');
  },
);

Then('la tâche {string} est créée par {string}', async ({ tableauPage }, titre: string, auteur: string) => {
  await expect(tableauPage.auteur(titre)).toHaveText(auteur);
});

Then(
  'la tâche {string} commence le {string} et finit le {string}',
  async ({ tableauPage }, titre: string, debut: string, fin: string) => {
    await expect(tableauPage.debut(titre)).toHaveText(debut);
    await expect(tableauPage.fin(titre)).toHaveText(fin);
  },
);

Then('la colonne {string} contient {int} tâche(s)', async ({ tableauPage }, colonne: string, n: number) => {
  await expect(tableauPage.taches(colonne as Colonne)).toHaveCount(n);
  await expect(tableauPage.nombre(colonne as Colonne)).toHaveText(String(n));
});

Then(
  "la colonne {string} affiche dans l'ordre {string}",
  async ({ tableauPage }, colonne: string, titres: string) => {
    await expect(tableauPage.taches(colonne as Colonne).getByRole('heading', { level: 3 })).toHaveText(liste(titres));
  },
);

Then('le formulaire de tâche est vide', async ({ tableauPage }) => {
  await expect(tableauPage.champTitre).toHaveValue('');
  await expect(tableauPage.champDebut).toHaveValue('');
  await expect(tableauPage.champFin).toHaveValue('');
  await expect(tableauPage.erreur).toHaveText('');
});

Then('le message de tâche {string} est affiché', async ({ tableauPage }, message: string) => {
  await expect(tableauPage.erreur).toHaveText(message);
});

Then('je ne peux pas supprimer la tâche {string}', async ({ tableauPage }, titre: string) => {
  await expect(tableauPage.tache(titre)).toBeVisible();
  await expect(tableauPage.boutonSupprimer(titre)).toHaveCount(0);
});

Then("la tâche {string} n'est plus sur le tableau", async ({ tableauPage }, titre: string) => {
  await expect(tableauPage.tache(titre)).toHaveCount(0);
});

// ---------- Commentaires ----------

When(
  "j'ajoute le commentaire {string} sur la tâche {string}",
  async ({ tableauPage }, texte: string, titre: string) => {
    await tableauPage.commenter(titre, texte);
  },
);

Then('la tâche {string} a {int} commentaire(s)', async ({ tableauPage }, titre: string, n: number) => {
  await expect(tableauPage.commentaires(titre)).toHaveCount(n);
  await expect(tableauPage.tache(titre).getByRole('heading', { level: 4 })).toHaveText(`Commentaires (${n})`);
});

Then(
  'le commentaire {int} de la tâche {string} est {string} par {string}',
  async ({ tableauPage }, rang: number, titre: string, texte: string, auteur: string) => {
    const commentaire = tableauPage.commentaires(titre).nth(rang - 1);
    await expect(commentaire.getByTestId('commentaire-auteur')).toHaveText(auteur);
    await expect(commentaire.getByTestId('commentaire-texte')).toHaveText(texte);
  },
);

Then('le champ de commentaire de la tâche {string} est vide', async ({ tableauPage }, titre: string) => {
  await expect(tableauPage.champCommentaire(titre)).toHaveValue('');
});

// ---------- Accessibilité ----------

Then(
  "le tableau ne présente aucune violation d'accessibilité critique ou sérieuse",
  async ({ expectNoSeriousA11yViolations }) => {
    await expectNoSeriousA11yViolations();
  },
);
