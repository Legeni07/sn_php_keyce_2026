<?php
// includes/auth.php : protection des fichiers de l'API
// QUESTION 2 - À COMPLÉTER

/**
 * Bloque l'accès si aucun utilisateur n'est connecté.
 * À appeler au début de chaque fichier protégé de l'API.
 */
function exigerConnexion(): void
{
    // TODO 2.1 : démarrer la session.
    // TODO 2.2 : si $_SESSION['utilisateur'] n'existe pas, appeler
    //            repondreErreur('Veuillez vous connecter.', 401);
}
