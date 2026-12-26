<?php
// api/departements.php : liste des départements
// QUESTION 5 - À COMPLÉTER
//
// GET
//   200 : donnees = [ { "id": 1, "nom": "..." }, ... ] triés par nom

require __DIR__ . '/../includes/fonctions.php';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/db.php';

exigerConnexion();

// TODO : renvoyer tous les départements triés par nom.

aDevelopper('api/departements.php');
