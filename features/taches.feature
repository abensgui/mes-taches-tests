# language: fr
@US-02 @regression
Fonctionnalité: Tâches sur le tableau partagé
  En tant que QA de l'équipe
  Je veux ajouter des tâches avec leurs dates de début et de fin et suivre leur statut
  Afin que toute l'équipe voie qui fait quoi et quand

  Contexte:
    Étant donné que j'ouvre le tableau des tâches QA
    Et que les comptes "amal, youssef, sara" existent
    Et que je me connecte avec "amal"

  @smoke
  Scénario: Ajouter une tâche signée par son auteur
    Quand j'ajoute la tâche "Tester la connexion" du "12/12/2026 09:00" au "12/12/2026 12:00"
    Alors la tâche "Tester la connexion" est dans la colonne "En cours"
    Et la tâche "Tester la connexion" est créée par "amal"
    Et la tâche "Tester la connexion" commence le "12/12/2026 09:00" et finit le "12/12/2026 12:00"
    Et la colonne "En cours" contient 1 tâche
    Et le formulaire de tâche est vide

  @smoke
  Scénario: Passer une tâche en Terminée puis la remettre En cours
    Étant donné que j'ajoute la tâche "Revue DEMO-3" du "12/12/2026 14:00" au "12/12/2026 17:30"
    Quand je passe la tâche "Revue DEMO-3" au statut "Terminée"
    Alors la tâche "Revue DEMO-3" est dans la colonne "Terminées"
    Et la colonne "En cours" contient 0 tâche
    Quand je passe la tâche "Revue DEMO-3" au statut "En cours"
    Alors la tâche "Revue DEMO-3" est dans la colonne "En cours"
    Et la colonne "Terminées" contient 0 tâche

  @smoke
  Scénario: Les tâches d'un collègue sont visibles et leur statut modifiable par tous
    Étant donné que "youssef" a créé la tâche "Préparer les données" du "13/12/2026 08:00" au "13/12/2026 10:00"
    Quand je me connecte avec "sara"
    Alors la tâche "Préparer les données" est dans la colonne "En cours"
    Et la tâche "Préparer les données" est créée par "youssef"
    Quand je passe la tâche "Préparer les données" au statut "Terminée"
    Alors la tâche "Préparer les données" est dans la colonne "Terminées"

  Scénario: Seul l'auteur peut supprimer sa tâche
    Étant donné que "youssef" a créé la tâche "Rejouer le smoke" du "13/12/2026 08:00" au "13/12/2026 09:00"
    Quand je me connecte avec "sara"
    Alors je ne peux pas supprimer la tâche "Rejouer le smoke"
    Quand je me déconnecte
    Et que je me connecte avec "youssef"
    Et que je supprime la tâche "Rejouer le smoke"
    Alors la tâche "Rejouer le smoke" n'est plus sur le tableau

  Scénario: Les tâches sont triées par date de début
    Quand j'ajoute la tâche "Tâche de l'après-midi" du "12/12/2026 14:00" au "12/12/2026 16:00"
    Et que j'ajoute la tâche "Tâche du matin" du "12/12/2026 09:00" au "12/12/2026 10:00"
    Alors la colonne "En cours" affiche dans l'ordre "Tâche du matin, Tâche de l'après-midi"

  Scénario: Les tâches et leur statut sont conservés après rechargement
    Étant donné que j'ajoute la tâche "Tâche à garder" du "12/12/2026 09:00" au "12/12/2026 10:00"
    Et que je passe la tâche "Tâche à garder" au statut "Terminée"
    Quand je recharge la page
    Alors la tâche "Tâche à garder" est dans la colonne "Terminées"

  Scénario: Un titre de 80 caractères est accepté
    Quand j'ajoute une tâche dont le titre fait 80 caractères
    Alors la colonne "En cours" contient 1 tâche

  Scénario: Un titre de 81 caractères est refusé
    Quand j'ajoute une tâche dont le titre fait 81 caractères
    Alors le message de tâche "Le titre ne doit pas dépasser 80 caractères." est affiché
    Et la colonne "En cours" contient 0 tâche

  Scénario: Un titre contenant du HTML est affiché comme du texte
    Quand j'ajoute la tâche "<b>gras</b>" du "12/12/2026 09:00" au "12/12/2026 10:00"
    Alors la tâche "<b>gras</b>" est dans la colonne "En cours"

  Plan du Scénario: Tâche refusée : <cas>
    Quand j'ajoute la tâche "<titre>" du "<debut>" au "<fin>"
    Alors le message de tâche "<message>" est affiché
    Et la colonne "En cours" contient 0 tâche

    Exemples:
      | cas                   | titre      | debut            | fin              | message                                           |
      | titre vide            |            | 12/12/2026 09:00 | 12/12/2026 10:00 | Saisis le titre de la tâche.                      |
      | date de début absente | Sans début |                  | 12/12/2026 10:00 | Indique la date de début et la date de fin.       |
      | date de fin absente   | Sans fin   | 12/12/2026 09:00 |                  | Indique la date de début et la date de fin.       |
      | fin égale au début    | Durée nulle | 12/12/2026 09:00 | 12/12/2026 09:00 | La date de fin doit être après la date de début. |
      | fin avant le début    | À l'envers | 12/12/2026 10:00 | 12/12/2026 09:00 | La date de fin doit être après la date de début. |

  @a11y
  Scénario: Le tableau ne présente aucune violation d'accessibilité critique ou sérieuse
    Étant donné que j'ajoute la tâche "Tâche accessible" du "12/12/2026 09:00" au "12/12/2026 10:00"
    Et que j'ajoute le commentaire "Commentaire de test" sur la tâche "Tâche accessible"
    Alors le tableau ne présente aucune violation d'accessibilité critique ou sérieuse
