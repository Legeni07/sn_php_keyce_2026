<?php
// includes/paie.php : calcul de la paie
// QUESTION 4 - À COMPLÉTER (les règles de calcul sont dans l'énoncé)

/**
 * Calcule l'IRPP mensuel par tranches progressives.
 */
function calculerIrpp(float $baseImposable): int
{
    // TODO 4.1 : appliquer le taux de chaque tranche à la part de la base
    //            comprise dans cette tranche, puis arrondir le total.
    return 0;
}

/**
 * Calcule tous les montants d'un bulletin.
 * Retourne un tableau avec les clés : salaire_brut, cnps, irpp, cac,
 * credit_foncier, total_retenues, salaire_net.
 */
function calculerPaie(int $salaireBase, int $primeLogement, int $primeTransport, int $primeExceptionnelle): array
{
    // TODO 4.2 : calculer puis retourner les montants.
    return [];
}
