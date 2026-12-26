// Génération et liste des bulletins de paie
const formulaire = $('#form-bulletin');
const filtres = $('#filtres');

const optionsMois = MOIS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
formulaire.elements.mois.innerHTML = optionsMois;
filtres.elements.mois.insertAdjacentHTML('beforeend', optionsMois);
formulaire.elements.mois.value = new Date().getMonth() + 1;
formulaire.elements.annee.value = new Date().getFullYear();

async function chargerBulletins() {
    const { donnees } = await api('bulletins.php?' + new URLSearchParams(new FormData(filtres)));
    $('#compteur').textContent = donnees.length + (donnees.length > 1 ? ' bulletins' : ' bulletin');
    remplirTableau($('#liste-bulletins'), donnees.map(b => `
        <tr><td>${echapper(b.reference)}</td>
            <td><strong>${echapper(b.nom)}</strong> ${echapper(b.prenom)}</td>
            <td>${periode(b)}</td>
            <td class="nombre">${montant(b.salaire_brut)}</td>
            <td class="nombre">${montant(b.total_retenues)}</td>
            <td class="nombre"><strong>${montant(b.salaire_net)}</strong></td>
            <td class="actions"><a href="bulletin.html?id=${Number(b.id)}">Voir et imprimer</a>
                <button type="button" class="lien danger" data-supprimer="${Number(b.id)}"
                    data-reference="${echapper(b.reference)}">Supprimer</button></td></tr>`),
        'Aucun bulletin pour cette période.');
}

async function essayer(action) {
    try { await action(); } catch (e) {
        if (e.code === 401) location.href = 'index.html';
        else notifier(e.message, 'erreur');
    }
}

demarrerPage('bulletins.html', async () => {
    const { donnees } = await api('employes.php');
    formulaire.elements.employe_id.insertAdjacentHTML('beforeend', donnees
        .filter(e => e.statut === 'actif')
        .map(e => `<option value="${Number(e.id)}">${echapper(e.nom)} ${echapper(e.prenom)} (${echapper(e.matricule)})</option>`)
        .join(''));
    await chargerBulletins();
});

let minuterie;
filtres.addEventListener('submit', e => e.preventDefault());
filtres.addEventListener('input', () => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => essayer(chargerBulletins), 250);
});

formulaire.addEventListener('submit', evenement => {
    evenement.preventDefault();
    essayer(async () => {
        afficherErreurs(formulaire);
        try {
            const { donnees } = await api('bulletins.php', 'POST', Object.fromEntries(new FormData(formulaire)));
            location.href = 'bulletin.html?id=' + donnees.id;
        } catch (e) {
            afficherErreurs(formulaire, e.erreurs);
            throw e;
        }
    });
});

$('#liste-bulletins').addEventListener('click', evenement => essayer(async () => {
    const { supprimer, reference } = evenement.target.dataset;
    if (supprimer && confirm(`Supprimer définitivement le bulletin ${reference} ?`)) {
        await api('bulletins.php?id=' + supprimer, 'DELETE');
        notifier('Bulletin supprimé.');
        await chargerBulletins();
    }
}));
