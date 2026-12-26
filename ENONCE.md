# Épreuve de Développement PHP

**Semestre 1, Session Normale, Année Académique 2026-2027**
Classe : B2 | Durée : 2h | Note : /20

**Projet : Gestion des Ressources Humaines avec impression des bulletins de paie**

## 1. Contexte et objectif

Une entreprise souhaite gérer ses employés et imprimer leurs bulletins de paie. L'interface (HTML, CSS, JavaScript) et la base de données sont déjà réalisées et vous sont fournies.

Votre travail consiste à **développer le backend en PHP natif avec PDO** et à le connecter à cette interface. Vous n'avez **ni HTML, ni CSS, ni JavaScript à écrire**.

L'interface appelle vos fichiers PHP avec `fetch()`. Vos fichiers ne produisent pas de HTML : ils renvoient du **JSON**, grâce aux fonctions déjà écrites dans `includes/fonctions.php`.

## 2. Mise en route

- Récupérez le projet `sn_php_keyce_2026` depuis GitHub (`git clone` ou bouton « Code » puis « Download ZIP »).
- Placez le dossier dans `htdocs` (XAMPP) ou `www` (WAMP), puis démarrez Apache et MySQL.
- Dans phpMyAdmin, importez `database/gestion_rh.sql`. La base `gestion_rh` est créée avec ses données de test.
- Ouvrez `http://localhost/sn_php_keyce_2026/`. L'interface s'affiche en mode démonstration : parcourez-la pour voir le résultat attendu.
- Dans `assets/js/config.js`, passez `MODE_DEMO` à `false`. L'interface utilise désormais votre backend.

Compte de test : `admin@gestion-rh.test`, mot de passe `Keyce@2026`.

## 3. Fichiers du projet

| Fichier | Rôle | État |
|---|---|---|
| `config/db.php` | Connexion PDO | À compléter (Q1) |
| `includes/auth.php` | Protection de l'API | À compléter (Q2) |
| `api/connexion.php` | Ouvrir une session | À compléter (Q2) |
| `api/session.php` | Utilisateur connecté | À compléter (Q2) |
| `api/deconnexion.php` | Fermer la session | À compléter (Q2) |
| `api/employes.php` | CRUD des employés | À compléter (Q3) |
| `includes/paie.php` | Calcul de la paie | À compléter (Q4) |
| `api/bulletins.php` | Bulletins de paie | À compléter (Q4) |
| `api/departements.php` | Liste des départements | À compléter (Q5) |
| `api/statistiques.php` | Tableau de bord | À compléter (Q5) |
| `includes/fonctions.php` | Réponses JSON, lecture des données | Fourni, ne pas modifier |
| `database/gestion_rh.sql` | Base de données et données de test | Fourni, ne pas modifier |
| `*.html`, `assets/` | Interface | Fourni, seul `config.js` change |

Chaque fichier à compléter décrit en commentaire les données reçues, la réponse attendue et les étapes (`TODO`). Une fois le travail terminé, supprimez l'appel à `aDevelopper()`.

La base contient quatre tables : `utilisateurs`, `departements`, `employes` et `bulletins`. Un employé appartient à un département ; un bulletin appartient à un employé.

## 4. Fonctions fournies

| Fonction | Utilisation |
|---|---|
| `lireDonnees()` | Retourne dans un tableau les données envoyées en POST ou PUT (`$_POST` est vide ici) |
| `lireId()` | Retourne le paramètre `?id=` de l'URL, ou `null` |
| `repondreSucces($donnees, $message, $code)` | Envoie une réponse de succès et arrête le script |
| `repondreErreur($message, $code, $erreurs)` | Envoie une erreur et arrête le script |

Exemple :

```php
$requete = $pdo->prepare('SELECT id, nom FROM departements WHERE id = ?');
$requete->execute([lireId()]);
$departement = $requete->fetch();

if (!$departement) {
    repondreErreur('Département introuvable.', 404);
}
repondreSucces($departement);
```

Codes HTTP à utiliser : 200 (succès), 201 (création), 401 (non connecté), 404 (introuvable), 409 (conflit), 422 (données invalides).

## 5. Travail à faire

### Question 1 : connexion à la base (2 points)

Complétez `config/db.php` : objet PDO dans `$pdo`, encodage `utf8mb4`, options `ERRMODE_EXCEPTION` et `FETCH_ASSOC`, gestion de l'erreur de connexion.

### Question 2 : authentification (4 points)

- **Connexion** (2 pts) : recherchez l'utilisateur par son email, vérifiez le mot de passe avec `password_verify()`, puis enregistrez `id`, `nom` et `email` dans `$_SESSION['utilisateur']`.
- **Session et déconnexion** (1 pt) : complétez `api/session.php` et `api/deconnexion.php`.
- **Protection** (1 pt) : complétez `exigerConnexion()`, qui répond avec le code 401 si personne n'est connecté.

### Question 3 : gestion des employés (6 points)

- **Liste et détail** (1,5 pt) : liste triée par nom, avec le nom du département (jointure). Les filtres `recherche` (nom, prénom ou matricule) et `departement` peuvent être combinés.
- **Création** (2 pts) : contrôlez les données côté serveur. En cas d'erreur, répondez avec le code 422 et un tableau `$erreurs` de la forme `['email' => 'Email invalide.']` : l'interface affiche chaque message sous le champ concerné. Le matricule est généré par le serveur en suivant le dernier attribué (`EMP-0009` après `EMP-0008`).
- **Modification** (1,5 pt) : mêmes contrôles que la création. L'employé peut conserver son propre email. Le matricule ne change jamais.
- **Suppression** (1 pt) : refusez avec le code 409 si l'employé possède des bulletins.

Champs obligatoires : nom, prénom, email, poste, département, date d'embauche, salaire de base. Une prime laissée vide vaut 0.

### Question 4 : bulletins de paie (5 points)

- **Calcul** (2,5 pts) : complétez `includes/paie.php` en appliquant les règles de la section 6.
- **Génération** (1,5 pt) : l'employé doit être actif et ne peut avoir qu'un seul bulletin par mois (code 409 sinon). La référence suit le format `BUL-AAAA-MM-XXXX`, où `XXXX` est l'identifiant de l'employé (exemple : `BUL-2026-12-0001`). Les montants sont calculés par le serveur puis enregistrés.
- **Liste, détail et suppression** (1 pt) : liste filtrable par mois et par année, de la période la plus récente à la plus ancienne. Le détail alimente la page d'impression.

### Question 5 : tableau de bord (2 points)

- `api/departements.php` (0,5 pt) : départements triés par nom.
- `api/statistiques.php` (1,5 pt) : indicateurs décrits dans le fichier, calculés en SQL.

### Qualité du code et rendu (1 point)

Code commenté, noms explicites en français, livrables complets.

## 6. Règles de calcul de la paie

Barème simplifié pour l'épreuve. Les montants sont en FCFA. **Arrondissez chaque retenue à l'entier avec `round()`** avant de l'utiliser dans le calcul suivant.

| Étape | Montant | Formule |
|---|---|---|
| 1 | Salaire brut | Salaire de base + prime de logement + prime de transport + prime exceptionnelle |
| 2 | CNPS | 4,2 % du salaire brut, plafonné à 750 000 |
| 3 | Base imposable | (Salaire brut × 70 %) − CNPS − 41 667. Si le résultat est négatif, la base vaut 0. Ne pas arrondir |
| 4 | IRPP | Barème progressif ci-dessous, appliqué à la base imposable |
| 5 | CAC | 10 % de l'IRPP |
| 6 | Crédit foncier | 1 % du salaire brut |
| 7 | Total des retenues | CNPS + IRPP + CAC + Crédit foncier |
| 8 | Salaire net | Salaire brut − Total des retenues |

Barème de l'IRPP mensuel. Chaque taux s'applique **uniquement à la part de la base comprise dans la tranche** :

| Tranche de la base imposable | Taux |
|---|---|
| De 0 à 166 667 | 10 % |
| De 166 667 à 250 000 | 15 % |
| De 250 000 à 416 667 | 25 % |
| Au-delà de 416 667 | 35 % |

Exemple pour vérifier votre calcul : employée NGONO Clarisse, sans prime exceptionnelle.

| Montant | Détail | Résultat |
|---|---|---|
| Salaire brut | 350 000 + 50 000 + 25 000 | 425 000 |
| CNPS | 425 000 × 4,2 % | 17 850 |
| Base imposable | 297 500 − 17 850 − 41 667 | 237 983 |
| IRPP | 166 667 × 10 % + 71 316 × 15 % | 27 364 |
| CAC | 27 364 × 10 % | 2 736 |
| Crédit foncier | 425 000 × 1 % | 4 250 |
| Total des retenues | 17 850 + 27 364 + 2 736 + 4 250 | 52 200 |
| **Salaire net** | 425 000 − 52 200 | **372 800** |

La base de test contient trois bulletins déjà calculés qui vous permettent d'autres vérifications.

## 7. Contraintes obligatoires

- PDO uniquement : `mysqli` est interdit.
- Requêtes préparées pour toute valeur venant de l'utilisateur : aucune concaténation de variable dans le SQL.
- Identifiants de la base uniquement dans `config/db.php`.
- Fichiers de l'API protégés par `exigerConnexion()`, sauf la connexion et la déconnexion.
- PHP natif : aucun framework ni bibliothèque externe.

En cas d'erreur, l'interface affiche le message renvoyé par PHP. Pour plus de détails, ouvrez les outils du navigateur (F12), onglet « Réseau ».

## 8. Livrables

Remettez une archive `NOM_Prenom_EXAMEN_DEV_PHP.zip` contenant un dossier à votre nom avec :

- le projet complet ;
- un export SQL de votre base à la fin de l'épreuve ;
- un document PDF ou Word avec les captures d'écran : tableau de bord, liste des employés, erreurs de validation du formulaire, et aperçu d'impression d'un bulletin que vous avez généré ;
- un fichier `README.txt` indiquant le serveur local utilisé (XAMPP ou WAMP).

Le travail est individuel. Ne publiez pas votre solution sur GitHub avant la fin de l'épreuve.
