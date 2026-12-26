# Épreuve de Développement PHP

**Semestre 1, Session Normale, Année Académique 2026-2027** | Classe : B2 | Durée : 2h

**Projet : Gestion des Ressources Humaines et Bulletins de Paie : Backend PHP natif / MySQL**

## 1. Contexte et Objectif

Une entreprise commerciale souhaite gérer ses employés et imprimer leurs bulletins de paie. L'interface (HTML, CSS, JavaScript) et la base de données sont **fournies** sur GitHub : `https://github.com/Legeni07/sn_php_keyce_2026`. Vous devez **développer le backend PHP** et le connecter à cette interface. Aucun code HTML, CSS ou JavaScript n'est demandé : vos fichiers renvoient du JSON avec les fonctions de `includes/fonctions.php`.

**Mise en route :** placez le projet dans `htdocs` ou `www`, importez `database/gestion_rh.sql` dans phpMyAdmin, puis mettez `MODE_DEMO` à `false` dans `assets/js/config.js`. Compte de test : `admin@gestion-rh.test` / `Keyce@2026`.

## 2. Base de Données (fournie)

| Table | Contenu |
|---|---|
| `utilisateurs` | Comptes de connexion (mot de passe haché) |
| `departements` | Départements de l'entreprise |
| `employes` | Employés, rattachés à un département : salaire de base, taux de logement, date d'embauche, statut |
| `bulletins` | Bulletins rattachés à un employé : période, primes, retenues, salaire net |

## 3. Fonctionnalités à Développer (20 points)

Chaque fichier contient en commentaire les données reçues, la réponse attendue et les étapes à réaliser (`TODO`).

| Fichiers | Travail demandé | Points |
|---|---|---|
| `config/db.php` | Connexion PDO à la base `gestion_rh` (utf8mb4, exceptions, FETCH_ASSOC) et gestion de l'erreur. | 2 |
| `includes/auth.php`, `api/connexion.php`, `api/session.php`, `api/deconnexion.php` | Connexion par email et mot de passe (`password_verify`), session, déconnexion. Code 401 si l'utilisateur n'est pas connecté. | 4 |
| `api/employes.php` | Liste avec recherche et filtre par département, détail, création, modification, suppression. Validation serveur (code 422), email unique, matricule automatique (`EMP-0009` après `EMP-0008`). Suppression refusée (code 409) si l'employé a des bulletins. | 6 |
| `includes/paie.php` | Calcul de la paie selon la section 4, à partir des barèmes fournis. | 3 |
| `api/bulletins.php` | Génération pour un employé actif, un seul bulletin par mois (code 409), référence `BUL-AAAA-MM-XXXX` (XXXX : id de l'employé). Liste filtrée, détail pour l'impression, suppression. | 3 |
| `api/departements.php`, `api/statistiques.php` | Liste des départements et indicateurs du tableau de bord, calculés en SQL. | 2 |

## 4. Règles de Calcul de la Paie (Cameroun, Convention Collective Nationale du Commerce)

Montants mensuels en FCFA. Arrondissez chaque prime et chaque retenue à l'entier avec `round()`.

| Élément | Formule | Référence |
|---|---|---|
| Prime d'ancienneté (PA) | 0 avant 2 ans, puis Salaire de base × [4 % + 2 % × (années complètes − 2)], à la fin du mois payé | Convention art. 73 |
| Indemnité de logement (IL) | (Salaire de base + PA) × taux : 40 % (déplacé non logé), 25 % (cat. IX à XII non logé) ou 0 % | Convention art. 81 |
| Indemnité de transport (IT) | 1 300 × jours travaillés | Convention art. 74 |
| **Salaire taxable (ST)** | Salaire de base + PA + IL + Prime exceptionnelle | CGI art. 32, 33 |
| **Salaire brut** | ST + IT (transport traité comme un remboursement de frais, non taxé) | CGI art. 31 |
| CNPS | 4,2 % × ST, avec ST plafonné à 750 000 | CNPS |
| Net imposable (NI) | ST − 30 % × ST (maximum 400 000) − CNPS − 41 667. Zéro si négatif | CGI art. 29, 34 |
| IRPP | Par tranches de NI : 10 % jusqu'à 166 667 ; 15 % jusqu'à 250 000 ; 25 % jusqu'à 416 667 ; 35 % au-delà. Zéro si Salaire brut < 62 000 | CGI art. 69, 81 |
| CAC | 10 % × IRPP | CGI art. 71 |
| Crédit foncier (CFC) | 1 % × ST | Part salariale |
| Redevance audiovisuelle (RAV) | Barème `BAREME_RAV` fourni, selon ST | Ord. 89/004 |
| Développement local (TDL) | Barème `BAREME_TDL` fourni, selon le salaire de base | CGI art. C 86 |
| **Salaire net** | Salaire brut − (CNPS + IRPP + CAC + CFC + RAV + TDL) | |

| Barème | Retenue mensuelle selon la tranche (borne supérieure incluse) |
|---|---|
| RAV (selon ST) | Jusqu'à 50 000 : 0 ; 100 000 : 750 ; 200 000 : 1 950 ; 300 000 : 3 250 ; 400 000 : 4 550 ; 500 000 : 5 850 ; 600 000 : 7 150 ; 700 000 : 8 450 ; 800 000 : 9 750 ; 900 000 : 11 050 ; 1 000 000 : 12 350 ; au-delà : 13 000 |
| TDL (selon le salaire de base) | Moins de 62 000 : 0 ; jusqu'à 75 000 : 250 ; 100 000 : 500 ; 125 000 : 750 ; 150 000 : 1 000 ; 200 000 : 1 250 ; 250 000 : 1 500 ; 300 000 : 2 000 ; 500 000 : 2 250 ; au-delà : 2 500 |

**Exemple à retrouver :** NGONO Clarisse, novembre 2026, base 350 000, 5 ans d'ancienneté, logement 40 %, 22 jours, prime exceptionnelle 10 000. PA 35 000 ; IL 154 000 ; IT 28 600 ; ST 549 000 ; Brut 577 600 ; CNPS 23 058 ; NI 319 575 ; IRPP 46 560 ; CAC 4 656 ; CFC 5 490 ; RAV 7 150 ; TDL 2 250 ; **Net 488 436**.

## 5. Contraintes Techniques Obligatoires

- **PDO et requêtes préparées** uniquement : `mysqli` et la concaténation de variables dans le SQL sont interdits.
- **Identifiants** de la base uniquement dans `config/db.php` ; API protégée par `exigerConnexion()`, sauf connexion et déconnexion.
- **PHP natif**, sans framework, avec un code commenté et des variables en français. Seul `config.js` peut être modifié dans l'interface.

## 6. Livrables et Modalités de Rendu

Archive `NOM_Prenom_EXAMEN_DEV_PHP.zip` contenant un dossier à votre nom avec :

- **le projet complet** et l'export SQL de votre base ;
- **un fichier PDF ou Word** avec les captures d'écran : tableau de bord, employés, erreurs de validation, bulletin généré ;
- **un fichier README.txt** précisant le serveur local utilisé (XAMPP ou WAMP).

NB : Les archives seront collectées par l'administration sur un support numérique (clé USB). Ne publiez pas votre solution sur GitHub.
