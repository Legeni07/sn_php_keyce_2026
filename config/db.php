<?php
// config/db.php : connexion PDO à la base gestion_rh
// QUESTION 1 - À COMPLÉTER
// C'est le SEUL fichier qui contient les identifiants de la base.

define('DB_HOST', 'localhost');
define('DB_NAME', 'gestion_rh');
define('DB_USER', 'root');
define('DB_PASS', '');

// TODO 1.1 : créer l'objet PDO dans la variable $pdo (charset utf8mb4).
// TODO 1.2 : activer les options ERRMODE_EXCEPTION et FETCH_ASSOC.
// TODO 1.3 : en cas de PDOException, appeler
//            repondreErreur('Connexion à la base impossible.', 500);
$pdo = null;
