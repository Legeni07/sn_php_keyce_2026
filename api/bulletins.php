<?php
// api/bulletins.php : gestion des bulletins de paie
// À COMPLÉTER
//
// GET                              liste ; filtres facultatifs ?mois=11&annee=2026
// GET     ?id=1                    un bulletin complet, pour l'impression (404 sinon)
// POST    { employe_id, mois, annee, jours_travailles, prime_exceptionnelle }   génération (201)
// DELETE  ?id=1                    suppression (200)
//
// Chaque bulletin renvoyé contient toutes les colonnes de la table bulletins et,
// pour l'employé : matricule, nom, prenom, poste, date_embauche, numero_cnps,
// departement.

require __DIR__ . '/../includes/fonctions.php';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../includes/paie.php';
require __DIR__ . '/../config/db.php';

exigerConnexion();

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        // TODO 4.4 : un bulletin si lireId() est renseigné, sinon la liste filtrée
        //            (jointures avec employes et departements).
        aDevelopper('api/bulletins.php (GET)');
        break;

    case 'POST':
        // TODO 4.3 : - contrôler le mois, l'année, les jours (0 à 31) et la prime (422) ;
        //            - vérifier que l'employé existe et qu'il est actif (422) ;
        //            - refuser un second bulletin pour la même période (409) ;
        //            - appeler calculerPaie() puis enregistrer le bulletin ;
        //            - renvoyer donnees = { "id": ... } avec le code 201.
        aDevelopper('api/bulletins.php (POST)');
        break;

    case 'DELETE':
        // TODO 4.5 : supprimer le bulletin.
        aDevelopper('api/bulletins.php (DELETE)');
        break;

    default:
        repondreErreur('Méthode non autorisée.', 405);
}
