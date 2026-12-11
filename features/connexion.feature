# language: fr
@US-01 @regression
Fonctionnalité: Compte QA et connexion par nom d'utilisateur
  En tant que QA de l'équipe
  Je veux un compte à mon nom d'utilisateur
  Afin de retrouver le tableau et de signer mes tâches et commentaires

  Contexte:
    Étant donné que j'ouvre le tableau des tâches QA

  @smoke
  Scénario: Créer un compte connecte directement au tableau
    Quand je crée le compte "amal"
    Alors je suis connecté en tant que "amal"
    Et la colonne "En cours" contient 0 tâche
    Et la colonne "Terminées" contient 0 tâche

  @smoke
  Scénario: Se connecter avec un compte existant
    Étant donné que les comptes "amal, youssef, sara" existent
    Quand je me connecte avec "youssef"
    Alors je suis connecté en tant que "youssef"

  Scénario: La connexion ne tient pas compte des majuscules
    Étant donné que les comptes "amal" existent
    Quand je me connecte avec "AMAL"
    Alors je suis connecté en tant que "amal"

  Scénario: La session reste ouverte après rechargement de la page
    Étant donné que les comptes "sara" existent
    Et que je me connecte avec "sara"
    Quand je recharge la page
    Alors je suis connecté en tant que "sara"

  Scénario: Se déconnecter ramène à l'écran de connexion
    Étant donné que les comptes "sara" existent
    Et que je me connecte avec "sara"
    Quand je me déconnecte
    Alors l'écran de connexion est affiché
    Et après rechargement l'écran de connexion est toujours affiché

  Scénario: Se connecter avec un compte qui n'existe pas
    Quand je me connecte avec "inconnu"
    Alors le message de connexion "Compte introuvable. Crée d’abord ton compte." est affiché
    Et l'écran de connexion est affiché

  Scénario: Créer un compte avec un nom déjà pris (majuscules comprises)
    Étant donné que les comptes "amal" existent
    Quand je crée le compte "Amal"
    Alors le message de connexion "Ce nom d'utilisateur existe déjà. Connecte-toi avec." est affiché

  Plan du Scénario: Nom d'utilisateur refusé : <cas>
    Quand je crée le compte "<nom>"
    Alors le message de connexion "<message>" est affiché
    Et l'écran de connexion est affiché

    Exemples:
      | cas                  | nom                   | message                                                                                          |
      | vide                 |                       | Saisis ton nom d'utilisateur.                                                                    |
      | 2 caractères         | ab                    | Le nom d'utilisateur doit faire 3 à 20 caractères : lettres, chiffres, point, tiret ou tiret bas. |
      | 21 caractères        | abcdefghijklmnopqrstu | Le nom d'utilisateur doit faire 3 à 20 caractères : lettres, chiffres, point, tiret ou tiret bas. |
      | espace au milieu     | amal b                | Le nom d'utilisateur doit faire 3 à 20 caractères : lettres, chiffres, point, tiret ou tiret bas. |
      | caractère interdit   | amal@qa               | Le nom d'utilisateur doit faire 3 à 20 caractères : lettres, chiffres, point, tiret ou tiret bas. |

  Scénario: Nom d'utilisateur fait seulement d'espaces
    Quand je crée un compte avec un nom fait de 3 espaces
    Alors le message de connexion "Saisis ton nom d'utilisateur." est affiché

  Scénario: Les espaces autour du nom sont retirés
    Quand je crée le compte "  karim  "
    Alors je suis connecté en tant que "karim"

  Plan du Scénario: Nom d'utilisateur accepté aux limites : <cas>
    Quand je crée le compte "<nom>"
    Alors je suis connecté en tant que "<nom>"

    Exemples:
      | cas                        | nom                  |
      | 3 caractères               | abc                  |
      | 20 caractères              | abcdefghijklmnopqrst |
      | point, tiret et tiret bas  | qa.amal-2_b          |
