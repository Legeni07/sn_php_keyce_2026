// Gestion des employés
const STATUTS = { actif: 'Actif', suspendu: 'Suspendu', sorti: 'Sorti' };
const fenetre = $('#fenetre-employe');
const formulaire = $('#form-employe');
const filtres = $('#filtres');
let idEnCours = null;

async function chargerEmployes() {
    const parametres = new URLSearchParams(new FormData(filtres));
    const { donnees } = await api('employes.php?' + parametres);
    $('#compteur').textContent = donnees.length + (donnees.length > 1 ? ' employés' : ' employé');
    remplirTableau($('#liste-employes'), donnees.map(e => `
        <tr><td>${echapper(e.matricule)}</td>
            <td><strong>${echapper(e.nom)}</strong> ${echapper(e.prenom)}</td>
            <td>${echapper(e.poste)}</td>
            <td>${echapper(e.departement)}</td>
            <td class="nombre">${montant(e.salaire_base)}</td>
            <td><span class="etat ${echapper(e.statut)}">${echapper(STATUTS[e.statut] || e.statut)}</span></td>
            <td class="actions">
                <button type="button" class="lien" data-modifier="${Number(e.id)}">Modifier</button>
                <button type="button" class="lien danger" data-supprimer="${Number(e.id)}"
                    data-nom="${echapper(e.nom + ' ' + e.prenom)}">Supprimer</button></td></tr>`),
        'Aucun employé ne correspond à la recherche.');
}

async function ouvrirFenetre(id = null) {
    formulaire.reset();
    afficherErreurs(formulaire);
    idEnCours = id;
    $('#titre-fenetre').textContent = id ? 'Modifier un employé' : 'Nouvel employé';
    if (id) {
        const { donnees } = await api('employes.php?id=' + id);
        for (const champ of formulaire.elements) {
            if (champ.name) champ.value = donnees[champ.name] ?? '';
        }
    }
    fenetre.showModal();
}

// Exécute une action et affiche l'erreur éventuelle.
async function essayer(action) {
    try { await action(); } catch (e) {
        if (e.code === 401) location.href = 'index.html';
        else notifier(e.message, 'erreur');
    }
}

demarrerPage('employes.html', async () => {
    const { donnees } = await api('departements.php');
    const options = donnees.map(d => `<option value="${Number(d.id)}">${echapper(d.nom)}</option>`).join('');
    filtres.elements.departement.insertAdjacentHTML('beforeend', options);
    formulaire.elements.departement_id.insertAdjacentHTML('beforeend', options);
    await chargerEmployes();
});

let minuterie;
filtres.addEventListener('submit', e => e.preventDefault());
filtres.addEventListener('input', () => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => essayer(chargerEmployes), 250);
});

$('#nouvel-employe').addEventListener('click', () => essayer(() => ouvrirFenetre()));
$('#annuler').addEventListener('click', () => fenetre.close());

$('#liste-employes').addEventListener('click', evenement => essayer(async () => {
    const { modifier, supprimer, nom } = evenement.target.dataset;
    if (modifier) await ouvrirFenetre(modifier);
    if (supprimer && confirm(`Supprimer définitivement ${nom} ?`)) {
        await api('employes.php?id=' + supprimer, 'DELETE');
        notifier('Employé supprimé.');
        await chargerEmployes();
    }
}));

formulaire.addEventListener('submit', evenement => {
    evenement.preventDefault();
    essayer(async () => {
        const donnees = Object.fromEntries(new FormData(formulaire));
        try {
            if (idEnCours) await api('employes.php?id=' + idEnCours, 'PUT', donnees);
            else await api('employes.php', 'POST', donnees);
        } catch (e) {
            afficherErreurs(formulaire, e.erreurs);
            throw e;
        }
        fenetre.close();
        notifier(idEnCours ? 'Employé modifié.' : 'Employé ajouté.');
        await chargerEmployes();
    });
});
