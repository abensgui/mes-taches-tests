import { test, expect } from '../../fixtures';
import { nouvelleTache } from '../../data/taches';

// US-02 Gérer mes tâches (voir README, règles R6 à R11).
test.describe('Gérer les tâches', () => {
  test('marque une tâche comme terminée', {
    tag: ['@smoke', '@US-02'],
  }, async ({ tachesPage }) => {
    const texte = nouvelleTache('terminer');
    await tachesPage.ajouter(texte);

    await tachesPage.terminer(texte);

    await expect(tachesPage.caseTache(texte)).toBeChecked();
    await expect(tachesPage.compteur).toHaveText('Aucune tâche à faire');
  });

  test('supprime une tâche de la liste', {
    tag: ['@smoke', '@US-02'],
  }, async ({ tachesPage }) => {
    const gardee = nouvelleTache('gardee');
    const supprimee = nouvelleTache('supprimee');
    await tachesPage.ajouter(gardee);
    await tachesPage.ajouter(supprimee);

    await tachesPage.supprimer(supprimee);

    await expect(tachesPage.tache(supprimee)).toHaveCount(0);
    await expect(tachesPage.tache(gardee)).toBeVisible();
  });

  test('affiche le nombre de tâches à faire au singulier et au pluriel', {
    tag: ['@regression', '@US-02'],
  }, async ({ tachesPage }) => {
    await tachesPage.ajouter(nouvelleTache('un'));
    await expect(tachesPage.compteur).toHaveText('1 tâche à faire');

    await tachesPage.ajouter(nouvelleTache('deux'));

    await expect(tachesPage.compteur).toHaveText('2 tâches à faire');
  });

  test('montre seulement les tâches à faire avec le filtre À faire', {
    tag: ['@regression', '@US-02'],
  }, async ({ tachesPage }) => {
    const aFaire = nouvelleTache('a-faire');
    const terminee = nouvelleTache('terminee');
    await tachesPage.ajouter(aFaire);
    await tachesPage.ajouter(terminee);
    await tachesPage.terminer(terminee);

    await tachesPage.filtrer('À faire');

    await expect(tachesPage.taches).toHaveCount(1);
    await expect(tachesPage.tache(aFaire)).toBeVisible();
  });

  test('montre seulement les tâches terminées avec le filtre Terminées', {
    tag: ['@regression', '@US-02'],
  }, async ({ tachesPage }) => {
    const aFaire = nouvelleTache('a-faire');
    const terminee = nouvelleTache('terminee');
    await tachesPage.ajouter(aFaire);
    await tachesPage.ajouter(terminee);
    await tachesPage.terminer(terminee);

    await tachesPage.filtrer('Terminées');

    await expect(tachesPage.taches).toHaveCount(1);
    await expect(tachesPage.tache(terminee)).toBeVisible();
  });

  test('garde les tâches et leur état après un rechargement de la page', {
    tag: ['@regression', '@US-02'],
  }, async ({ tachesPage }) => {
    const aFaire = nouvelleTache('reste');
    const terminee = nouvelleTache('reste-terminee');
    await tachesPage.ajouter(aFaire);
    await tachesPage.ajouter(terminee);
    await tachesPage.terminer(terminee);

    await tachesPage.recharger();

    await expect(tachesPage.taches).toHaveCount(2);
    await expect(tachesPage.caseTache(aFaire)).not.toBeChecked();
    await expect(tachesPage.caseTache(terminee)).toBeChecked();
  });

  test('ne présente aucune violation d’accessibilité critique ou sérieuse', {
    tag: ['@regression', '@a11y'],
  }, async ({ tachesPage, expectNoSeriousA11yViolations }) => {
    await tachesPage.ajouter(nouvelleTache('a11y'));
    await expect(tachesPage.taches).toHaveCount(1);

    await expectNoSeriousA11yViolations();
  });
});
