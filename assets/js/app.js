// Fonctions communes à toutes les pages (FOURNI, NE PAS MODIFIER)

const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet',
    'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

const $ = (selecteur, parent = document) => parent.querySelector(selecteur);

/* ---------- Appels à l'API ---------- */

// Appelle api/<chemin> et retourne la réponse JSON { succes, donnees, message }.
// En cas d'échec, lève une erreur avec .message, .code et .erreurs.
async function api(chemin, methode = 'GET', corps = null) {
    if (MODE_DEMO) return reponseDemo(chemin, methode);

    let reponse;
    try {
        reponse = await fetch('api/' + chemin, {
            method: methode,
            headers: corps ? { 'Content-Type': 'application/json' } : {},
            body: corps ? JSON.stringify(corps) : null,
        });
    } catch {
        throw erreurApi('Serveur injoignable. Ouvrez le projet avec http://localhost/... et vérifiez qu\'Apache est démarré.', 0);
    }

    const texte = await reponse.text();
    let resultat;
    try {
        resultat = JSON.parse(texte);
    } catch {
        const extrait = texte.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 250);
        throw erreurApi(`api/${chemin} n'a pas renvoyé de JSON : ${extrait || 'réponse vide'}`, reponse.status);
    }
    if (!reponse.ok || !resultat || !resultat.succes) {
        const r = resultat || {};
        throw erreurApi(r.message || `Erreur ${reponse.status}`, reponse.status, r.erreurs);
    }
    return resultat;
}

function erreurApi(message, code, erreurs = {}) {
    return Object.assign(new Error(message), { code, erreurs: erreurs || {} });
}

// Réponses du mode démonstration (données dans demo.js).
function reponseDemo(chemin, methode) {
    const url = new URL(chemin, 'http://demo.test/');
    const ressource = url.pathname.slice(1).replace('.php', '');
    const p = url.searchParams;

    if (ressource === 'connexion' || ressource === 'deconnexion') {
        return { succes: true, donnees: DONNEES_DEMO.session };
    }
    if (methode !== 'GET') {
        throw erreurApi('Mode démonstration : cette action fonctionnera avec votre backend PHP.', 0);
    }
    let donnees = DONNEES_DEMO[ressource];
    if (p.get('id')) {
        donnees = donnees.find(x => String(x.id) === p.get('id'));
        if (!donnees) throw erreurApi('Élément introuvable.', 404);
    } else if (ressource === 'employes') {
        const q = (p.get('recherche') || '').toLowerCase();
        donnees = donnees.filter(e =>
            `${e.nom} ${e.prenom} ${e.matricule}`.toLowerCase().includes(q)
            && (!p.get('departement') || String(e.departement_id) === p.get('departement')));
    } else if (ressource === 'bulletins') {
        donnees = donnees.filter(b =>
            (!p.get('mois') || String(b.mois) === p.get('mois'))
            && (!p.get('annee') || String(b.annee) === p.get('annee')));
    }
    return { succes: true, donnees };
}

/* ---------- Affichage ---------- */

// Échappe une valeur avant de l'insérer dans du HTML (protection XSS).
function echapper(valeur) {
    return String(valeur ?? '').replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function montant(valeur) {
    return Math.round(Number(valeur) || 0).toString().replace(/\B(?=(\d{3})+$)/g, '\u00a0');
}

function dateFr(valeur) {
    const [a, m, j] = String(valeur || '').slice(0, 10).split('-');
    return j ? `${j}/${m}/${a}` : '-';
}

function periode(bulletin) {
    return `${MOIS[bulletin.mois - 1] || '?'} ${bulletin.annee}`;
}

function notifier(message, type = 'succes') {
    let zone = $('#notifications');
    if (!zone) {
        zone = document.createElement('div');
        zone.id = 'notifications';
        zone.setAttribute('role', 'status');
        document.body.append(zone);
    }
    // Une fenêtre modale masque le reste de la page : la notification y est déplacée.
    ($('dialog[open]') || document.body).append(zone);
    const note = document.createElement('p');
    note.className = 'notification ' + type;
    note.textContent = message;
    zone.append(note);
    setTimeout(() => note.remove(), type === 'erreur' ? 8000 : 4000);
}

// Affiche sous chaque champ l'erreur renvoyée par le serveur.
function afficherErreurs(formulaire, erreurs = {}) {
    formulaire.querySelectorAll('.erreur-champ').forEach(e => e.remove());
    formulaire.querySelectorAll('[aria-invalid]').forEach(c => c.removeAttribute('aria-invalid'));
    for (const [nom, message] of Object.entries(erreurs)) {
        const champ = formulaire.elements[nom];
        if (!champ) continue;
        champ.setAttribute('aria-invalid', 'true');
        const texte = document.createElement('small');
        texte.className = 'erreur-champ';
        texte.textContent = message;
        champ.after(texte);
    }
}

// Remplit un tableau, ou affiche un message s'il n'y a aucune ligne.
function remplirTableau(corps, lignes, messageVide) {
    const colonnes = corps.closest('table').querySelectorAll('thead th').length;
    corps.innerHTML = lignes.length
        ? lignes.join('')
        : `<tr><td class="vide" colspan="${colonnes}">${echapper(messageVide)}</td></tr>`;
}

/* ---------- Navigation et session ---------- */

const PAGES = [
    ['tableau-de-bord.html', 'Tableau de bord'],
    ['employes.html', 'Employés'],
    ['bulletins.html', 'Bulletins de paie'],
];

// Construit l'en-tête, vérifie la session, puis exécute le code de la page.
async function demarrerPage(pageActive, action) {
    const entete = document.createElement('header');
    entete.className = 'entete';
    entete.innerHTML = `
        <a class="marque" href="tableau-de-bord.html">Gestion RH</a>
        <nav aria-label="Navigation principale">
            ${PAGES.map(([lien, titre]) =>
                `<a href="${lien}"${lien === pageActive ? ' aria-current="page"' : ''}>${titre}</a>`).join('')}
        </nav>
        <div class="compte"><span id="nom-utilisateur"></span>
            <button type="button" class="lien" id="deconnexion">Se déconnecter</button></div>`;
    document.body.prepend(entete);
    if (MODE_DEMO) {
        const bandeau = document.createElement('p');
        bandeau.className = 'bandeau-demo';
        bandeau.textContent = 'Mode démonstration : données d\'exemple en lecture seule, backend PHP non connecté.';
        document.body.prepend(bandeau);
    }

    $('#deconnexion').addEventListener('click', async () => {
        try {
            await api('deconnexion.php', 'POST');
            location.href = 'index.html';
        } catch (e) { notifier(e.message, 'erreur'); }
    });

    try {
        const { donnees } = await api('session.php');
        $('#nom-utilisateur').textContent = donnees.nom;
        await action();
    } catch (e) {
        if (e.code === 401) location.href = 'index.html';
        else notifier(e.message, 'erreur');
    }
}
