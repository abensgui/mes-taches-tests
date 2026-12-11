import { test, expect } from '../../fixtures';
import { nouvelleTache } from '../../data/taches';

// US-01 Ajouter une tâche (voir README, règles R1 à R5).
test.describe('Ajouter une tâche', () => {
  test('ajoute une tâche en bas de la liste avec le bouton Ajouter', {
    tag: ['@smoke', '@US-01'],
  }, async ({ tachesPage }) => {
    const texte = nouvelleTache('ajout');

    await tachesPage.ajouter(texte);

    await expect(tachesPage.taches).toHaveCount(1);
    await expect(tachesPage.tache(texte)).toBeVisible();
    await expect(tachesPage.champ).toBeEmpty();
    await expect(tachesPage.messageVide).toBeHidden();
  });

  test('ajoute une tâche avec la touche Entrée', {
    tag: ['@regression', '@US-01'],
  }, async ({ tachesPage }) => {
    const texte = nouvelleTache('entree');

    await tachesPage.ajouterAvecEntree(texte);

    await expect(tachesPage.tache(texte)).toBeVisible();
  });

  test('refuse une tâche vide avec un message', {
    tag: ['@regression', '@US-01'],
  }, async ({ tachesPage }) => {
    await tachesPage.ajouter('   ');

    await expect(tachesPage.erreur).toHaveText("Saisis une tâche avant de l'ajouter.");
    await expect(tachesPage.taches).toHaveCount(0);
    await expect(tachesPage.messageVide).toBeVisible();
  });

  test('retire les espaces au début et à la fin du texte', {
    tag: ['@regression', '@US-01'],
  }, async ({ tachesPage }) => {
    const texte = nouvelleTache('espaces');

    await tachesPage.ajouter(`   ${texte}   `);

    await expect(tachesPage.caseTache(texte)).toBeVisible();
    await expect(tachesPage.taches.first()).toHaveText(new RegExp(`^${texte}Supprimer$`));
  });

  test('accepte une tâche de 80 caractères exactement', {
    tag: ['@regression', '@US-01'],
  }, async ({ tachesPage }) => {
    const texte = nouvelleTache('limite').padEnd(80, 'x');

    await tachesPage.ajouter(texte);

    await expect(tachesPage.tache(texte)).toBeVisible();
    await expect(tachesPage.erreur).toBeEmpty();
  });

  test('refuse une tâche de 81 caractères avec un message', {
    tag: ['@regression', '@US-01'],
  }, async ({ tachesPage }) => {
    const texte = nouvelleTache('trop-long').padEnd(81, 'x');

    await tachesPage.ajouter(texte);

    await expect(tachesPage.erreur).toHaveText('La tâche ne doit pas dépasser 80 caractères.');
    await expect(tachesPage.taches).toHaveCount(0);
    await expect(tachesPage.champ).toHaveValue(texte);
  });

  test('efface le message d’erreur après un ajout valide', {
    tag: ['@regression', '@US-01'],
  }, async ({ tachesPage }) => {
    await tachesPage.ajouter('');
    await expect(tachesPage.erreur).not.toBeEmpty();

    await tachesPage.ajouter(nouvelleTache('apres-erreur'));

    await expect(tachesPage.erreur).toBeEmpty();
  });
});
