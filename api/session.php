<?php
// api/session.php : utilisateur actuellement connecté
// QUESTION 2 - À COMPLÉTER
//
// GET
//   200 : donnees = { "id": 1, "nom": "...", "email": "..." }
//   401 : personne n'est connecté

require __DIR__ . '/../includes/fonctions.php';
require __DIR__ . '/../includes/auth.php';

// TODO : exiger la connexion, puis renvoyer $_SESSION['utilisateur'].

aDevelopper('api/session.php');
