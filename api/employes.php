<?php
// api/employes.php : gestion des employés (CRUD)
// À COMPLÉTER
//
// GET                              liste ; filtres facultatifs ?recherche=...&departement=2
// GET     ?id=3                    un employé (404 s'il n'existe pas)
// POST    { nom, prenom, ... }     création (201)
// PUT     ?id=3 { nom, ... }       modification (200)
// DELETE  ?id=3                    suppression (200 ; 409 s'il a des bulletins)
//
// Chaque employé renvoyé contient toutes les colonnes de la table employes
// et le nom du département dans la clé "departement".

require __DIR__ . '/../includes/fonctions.php';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/db.php';

exigerConnexion();

/**
 * Contrôle les données du formulaire.
 * Retourne un tableau [ 'nom_du_champ' => 'message' ], vide si tout est correct.
 */
function validerEmploye(PDO $pdo, array $donnees, ?int $id = null): array
{
    $erreurs = [];
    // TODO 3.1 : champs obligatoires, email valide et unique, date valide,
    //            salaire entier positif, taux de logement (0, 25 ou 40),
    //            département existant, statut autorisé.
    return $erreurs;
}

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        // TODO 3.2 : un employé si lireId() est renseigné, sinon la liste filtrée.
        aDevelopper('api/employes.php (GET)');
        break;

    case 'POST':
        // TODO 3.3 : valider (422 avec les erreurs), générer le matricule, insérer.
        aDevelopper('api/employes.php (POST)');
        break;

    case 'PUT':
        // TODO 3.4 : valider puis modifier. Le matricule ne change jamais.
        aDevelopper('api/employes.php (PUT)');
        break;

    case 'DELETE':
        // TODO 3.5 : refuser (409) si l'employé possède des bulletins, sinon supprimer.
        aDevelopper('api/employes.php (DELETE)');
        break;

    default:
        repondreErreur('Méthode non autorisée.', 405);
}
