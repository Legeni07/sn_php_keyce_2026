// Affichage et impression d'un bulletin de paie
demarrerPage('bulletins.html', async () => {
    const id = Number(new URLSearchParams(location.search).get('id'));
    if (!id) throw erreurApi('Aucun bulletin sélectionné.', 0);
    const { donnees: b } = await api('bulletins.php?id=' + id);

    // Le titre de la page devient le nom du fichier lors d'un « Enregistrer en PDF ».
    document.title = `${b.reference} ${b.nom} ${b.prenom}`;
    document.querySelectorAll('[data-champ]').forEach(element => {
        element.textContent = b[element.dataset.champ] || '-';
    });
    $('#periode').textContent = periode(b);
    $('#date-embauche').textContent = dateFr(b.date_embauche);
    $('#date-generation').textContent = dateFr(b.date_generation);

    const ligne = (titre, base, taux, gain, retenue, classe = '') => `<tr class="${classe}"><td>${titre}</td>
        ${[base, taux, gain, retenue].map(v => `<td class="nombre">${v}</td>`).join('')}</tr>`;
    // Une prime nulle n'est pas imprimée.
    const prime = (titre, valeur, base = '', taux = '') =>
        Number(valeur) > 0 ? ligne(titre, base, taux, montant(valeur), '') : '';
    const baseLogement = Number(b.salaire_base) + Number(b.prime_anciennete);

    $('#lignes').innerHTML =
        ligne('Salaire de base', '', '', montant(b.salaire_base), '')
        + prime("Prime d'ancienneté", b.prime_anciennete, montant(b.salaire_base))
        + prime('Indemnité de logement', b.indemnite_logement, montant(baseLogement))
        + prime('Prime exceptionnelle', b.prime_exceptionnelle)
        + ligne('Salaire taxable', '', '', montant(b.salaire_taxable), '', 'sous-total')
        + prime('Indemnité de transport (non taxée)', b.indemnite_transport, `${Number(b.jours_travailles)} jours`)
        + ligne('Salaire brut', '', '', montant(b.salaire_brut), '', 'sous-total')
        + ligne('CNPS (pension vieillesse)', montant(Math.min(b.salaire_taxable, 750000)), '4,2 %', '', montant(b.cnps))
        + ligne('IRPP', '', 'barème', '', montant(b.irpp))
        + ligne('Centimes additionnels communaux', montant(b.irpp), '10 %', '', montant(b.cac))
        + ligne('Crédit foncier', montant(b.salaire_taxable), '1 %', '', montant(b.credit_foncier))
        + ligne('Redevance audiovisuelle', montant(b.salaire_taxable), 'barème', '', montant(b.rav))
        + ligne('Taxe de développement local', montant(b.salaire_base), 'barème', '', montant(b.tdl))
        + ligne('Total des retenues', '', '', '', montant(b.total_retenues), 'sous-total');
    $('#net').textContent = montant(b.salaire_net) + ' FCFA';

    $('#feuille').hidden = false;
    $('#imprimer').disabled = false;
});

$('#imprimer').addEventListener('click', () => window.print());
