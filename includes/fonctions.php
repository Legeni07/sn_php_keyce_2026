<?php
// includes/fonctions.php : fonctions utilitaires (FOURNI, NE PAS MODIFIER)
// Toutes les réponses de l'API sont au format JSON :
//   succès : { "succes": true,  "donnees": ..., "message": "..." }
//   échec  : { "succes": false, "message": "...", "erreurs": { "champ": "..." } }

/** Envoie une réponse JSON de succès puis arrête le script. */
function repondreSucces($donnees = null, string $message = '', int $code = 200): void
{
    envoyerJson(['succes' => true, 'donnees' => $donnees, 'message' => $message], $code);
}

/** Envoie une réponse JSON d'erreur puis arrête le script. */
function repondreErreur(string $message, int $code = 400, array $erreurs = []): void
{
    envoyerJson(['succes' => false, 'message' => $message, 'erreurs' => (object) $erreurs], $code);
}

/** Réponse des fichiers qui ne sont pas encore développés. */
function aDevelopper(string $fichier): void
{
    repondreErreur("Backend à développer : $fichier", 501);
}

/** Retourne les données JSON envoyées par l'interface (POST et PUT). */
function lireDonnees(): array
{
    $donnees = json_decode(file_get_contents('php://input'), true);
    return is_array($donnees) ? $donnees : [];
}

/** Retourne le paramètre ?id=... de l'URL, ou null s'il est absent. */
function lireId(): ?int
{
    $id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    return $id ?: null;
}

function envoyerJson(array $contenu, int $code): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($contenu, JSON_UNESCAPED_UNICODE);
    exit;
}

// Les erreurs PHP sont renvoyées en JSON : l'interface peut ainsi les afficher.
// (Pratique pour développer. En production, on n'affiche jamais ces détails.)
set_error_handler(function ($niveau, $message, $fichier, $ligne) {
    throw new ErrorException($message, 0, $niveau, $fichier, $ligne);
});
set_exception_handler(function (Throwable $e) {
    repondreErreur('Erreur PHP : ' . $e->getMessage()
        . ' (' . basename($e->getFile()) . ', ligne ' . $e->getLine() . ')', 500);
});
