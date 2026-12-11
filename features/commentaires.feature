# language: fr
@US-03 @regression
Fonctionnalité: Commentaires sur les tâches
  En tant que QA de l'équipe
  Je veux commenter n'importe quelle tâche, même celle d'un collègue
  Afin d'échanger sur l'avancement sans quitter le tableau

  Contexte:
    Étant donné que j'ouvre le tableau des tâches QA
    Et que les comptes "amal, youssef, sara" existent
    Et que "youssef" a créé la tâche "Tester le paiement" du "14/12/2026 09:00" au "14/12/2026 12:00"

  @smoke
  Scénario: Commenter la tâche d'un collègue
    Étant donné que je me connecte avec "sara"
    Quand j'ajoute le commentaire "Je peux aider sur le code promo" sur la tâche "Tester le paiement"
    Alors la tâche "Tester le paiement" a 1 commentaire
    Et le commentaire 1 de la tâche "Tester le paiement" est "Je peux aider sur le code promo" par "sara"
    Et le champ de commentaire de la tâche "Tester le paiement" est vide

  Scénario: Plusieurs QA commentent la même tâche, dans l'ordre
    Étant donné que je me connecte avec "sara"
    Et que j'ajoute le commentaire "Je commence demain" sur la tâche "Tester le paiement"
    Quand je me déconnecte
    Et que je me connecte avec "amal"
    Et que j'ajoute le commentaire "Ok, je relis après" sur la tâche "Tester le paiement"
    Alors la tâche "Tester le paiement" a 2 commentaires
    Et le commentaire 1 de la tâche "Tester le paiement" est "Je commence demain" par "sara"
    Et le commentaire 2 de la tâche "Tester le paiement" est "Ok, je relis après" par "amal"

  Scénario: On peut commenter une tâche terminée
    Étant donné que je me connecte avec "amal"
    Et que je passe la tâche "Tester le paiement" au statut "Terminée"
    Quand j'ajoute le commentaire "Validé en recette" sur la tâche "Tester le paiement"
    Alors la tâche "Tester le paiement" est dans la colonne "Terminées"
    Et la tâche "Tester le paiement" a 1 commentaire

  Scénario: Un commentaire vide n'est pas ajouté
    Étant donné que je me connecte avec "amal"
    Quand j'ajoute le commentaire "   " sur la tâche "Tester le paiement"
    Alors la tâche "Tester le paiement" a 0 commentaire

  Scénario: Les commentaires sont conservés après rechargement
    Étant donné que je me connecte avec "sara"
    Et que j'ajoute le commentaire "À garder" sur la tâche "Tester le paiement"
    Quand je recharge la page
    Alors la tâche "Tester le paiement" a 1 commentaire
