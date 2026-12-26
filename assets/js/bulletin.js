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

    const gain = (titre, valeur) => Number(valeur) > 0
        ? `<tr><td>${titre}</td><td></td><td></td><td class="nombre">${montant(valeur)}</td><td></td></tr>` : '';
    const retenue = (titre, base, taux, valeur) =>
        `<tr><td>${titre}</td><td class="nombre">${base}</td><td class="nombre">${taux}</td><td></td>
            <td class="nombre">${montant(valeur)}</td></tr>`;

    $('#lignes').innerHTML =
        gain('Salaire de base', b.salaire_base)
        + gain('Prime de logement', b.prime_logement)
        + gain('Prime de transport', b.prime_transport)
        + gain('Prime exceptionnelle', b.prime_exceptionnelle)
        + `<tr class="sous-total"><td>Salaire brut</td><td></td><td></td><td class="nombre">${montant(b.salaire_brut)}</td><td></td></tr>`
        + retenue('CNPS (pension vieillesse)', montant(Math.min(b.salaire_brut, 750000)), '4,2 %', b.cnps)
        + retenue('IRPP', '', 'barème', b.irpp)
        + retenue('Centimes additionnels communaux', montant(b.irpp), '10 %', b.cac)
        + retenue('Crédit foncier', montant(b.salaire_brut), '1 %', b.credit_foncier)
        + `<tr class="sous-total"><td>Total des retenues</td><td></td><td></td><td></td><td class="nombre">${montant(b.total_retenues)}</td></tr>`;
    $('#net').textContent = montant(b.salaire_net) + ' FCFA';

    $('#feuille').hidden = false;
    $('#imprimer').disabled = false;
});

$('#imprimer').addEventListener('click', () => window.print());
