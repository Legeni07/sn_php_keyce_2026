<?php
// api/connexion.php : ouvrir une session
// QUESTION 2 - À COMPLÉTER
//
// POST  { "email": "...", "mot_de_passe": "..." }
//   200 : donnees = { "id": 1, "nom": "...", "email": "..." }
//   401 : identifiants incorrects | 422 : champ vide

require __DIR__ . '/../includes/fonctions.php';
require __DIR__ . '/../config/db.php';

// TODO : lire les données avec lireDonnees() et vérifier qu'elles sont remplies.
// TODO : rechercher l'utilisateur par son email (requête préparée).
// TODO : vérifier le mot de passe avec password_verify().
// TODO : démarrer la session, appeler session_regenerate_id(true) et
//        enregistrer id, nom et email dans $_SESSION['utilisateur'].
// TODO : ne jamais renvoyer le mot de passe haché.

aDevelopper('api/connexion.php');
