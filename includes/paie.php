<?php
// includes/paie.php : calcul de la paie
// À COMPLÉTER (les formules sont dans l'énoncé, section 4)

// Indemnité de transport par jour travaillé (Convention du commerce, art. 74)
const TRANSPORT_JOUR = 1300;

// Barèmes FOURNIS : [ borne supérieure incluse, retenue mensuelle en FCFA ]
// Redevance audiovisuelle, selon le salaire taxable
const BAREME_RAV = [
    [50000, 0], [100000, 750], [200000, 1950], [300000, 3250],
    [400000, 4550], [500000, 5850], [600000, 7150], [700000, 8450],
    [800000, 9750], [900000, 11050], [1000000, 12350], [PHP_INT_MAX, 13000],
];
// Taxe de développement local, selon le salaire de base
const BAREME_TDL = [
    [61999, 0], [75000, 250], [100000, 500], [125000, 750], [150000, 1000],
    [200000, 1250], [250000, 1500], [300000, 2000], [500000, 2250],
    [PHP_INT_MAX, 2500],
];

/** Nombre d'années complètes entre l'embauche et le dernier jour du mois payé. */
function calculerAnciennete(string $dateEmbauche, int $mois, int $annee): int
{
    // TODO 1 : utiliser DateTime et diff().
    return 0;
}

/** Retourne la retenue correspondant au montant dans BAREME_RAV ou BAREME_TDL. */
function chercherBareme(int $montant, array $bareme): int
{
    // TODO 2 : parcourir le barème jusqu'à la bonne tranche.
    return 0;
}

/** Calcule l'IRPP mensuel par tranches progressives. */
function calculerIrpp(float $netImposable): int
{
    // TODO 3 : appliquer chaque taux à la seule part comprise dans sa tranche,
    //          puis arrondir le total.
    return 0;
}

/**
 * Calcule tous les montants d'un bulletin.
 * $employe : ligne de la table employes (salaire_base, date_embauche, taux_logement).
 * Retourne un tableau avec les clés : prime_anciennete, indemnite_logement,
 * indemnite_transport, salaire_taxable, salaire_brut, cnps, irpp, cac,
 * credit_foncier, rav, tdl, total_retenues, salaire_net.
 */
function calculerPaie(array $employe, int $mois, int $annee, int $joursTravailles, int $primeExceptionnelle): array
{
    // TODO 4 : calculer puis retourner les montants.
    return [];
}
