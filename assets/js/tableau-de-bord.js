// Tableau de bord
demarrerPage('tableau-de-bord.html', async () => {
    const { donnees: s } = await api('statistiques.php');
    $('#nb-employes').textContent = s.nb_employes;
    $('#nb-departements').textContent = s.nb_departements;
    $('#nb-bulletins').textContent = s.nb_bulletins;
    $('#masse-salariale').textContent = montant(s.masse_salariale);

    const maximum = Math.max(1, ...s.repartition.map(r => Number(r.total)));
    $('#repartition').innerHTML = s.repartition.map(r => `
        <li><span>${echapper(r.departement)}</span>
            <span class="barre"><span style="width:${Number(r.total) / maximum * 100}%"></span></span>
            <strong>${Number(r.total)}</strong></li>`).join('');

    const { donnees: bulletins } = await api('bulletins.php');
    remplirTableau($('#derniers-bulletins'), bulletins.slice(0, 5).map(b => `
        <tr><td><a href="bulletin.html?id=${Number(b.id)}">${echapper(b.nom)} ${echapper(b.prenom)}</a></td>
            <td>${periode(b)}</td>
            <td class="nombre">${montant(b.salaire_net)}</td></tr>`), 'Aucun bulletin généré.');
});
