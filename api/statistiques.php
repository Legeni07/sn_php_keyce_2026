<?php
// api/statistiques.php : chiffres du tableau de bord
// QUESTION 5 - À COMPLÉTER
//
// GET
//   200 : donnees = {
//     "nb_employes": 7,           employés actifs
//     "nb_departements": 5,
//     "nb_bulletins": 3,
//     "masse_salariale": 2860000, somme (salaire de base + primes fixes) des actifs
//     "repartition": [ { "departement": "...", "total": 2 }, ... ]
//   }
//   repartition : nombre d'employés actifs par département, y compris les
//   départements qui n'en ont aucun.

require __DIR__ . '/../includes/fonctions.php';
require __DIR__ . '/../includes/auth.php';
require __DIR__ . '/../config/db.php';

exigerConnexion();

// TODO : calculer les indicateurs avec COUNT, SUM et GROUP BY.

aDevelopper('api/statistiques.php');
