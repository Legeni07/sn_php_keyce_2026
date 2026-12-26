// Page de connexion
const formulaire = $('#form-connexion');

if (MODE_DEMO) $('#aide-demo').hidden = false;

formulaire.addEventListener('submit', async evenement => {
    evenement.preventDefault();
    const message = $('#message-connexion');
    message.textContent = '';
    try {
        await api('connexion.php', 'POST', Object.fromEntries(new FormData(formulaire)));
        location.href = 'tableau-de-bord.html';
    } catch (e) {
        message.textContent = e.message;
    }
});
