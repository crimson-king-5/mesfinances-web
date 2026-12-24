// Affiche le code renvoyé par la banque. Rien n'est enregistré ni envoyé.
const params = new URLSearchParams(location.search);
const code = params.get('code');
const erreur = params.get('error');
const $ = id => document.getElementById(id);

// Retire le code de la barre d'adresse et de l'historique
if (code || erreur) history.replaceState(null, '', location.pathname);

if (erreur) {
  $('titre').textContent = 'Accord non terminé';
  $('message').textContent = "La banque n'a pas confirmé l'accès. Tu peux recommencer. Détail : " + erreur;
} else if (code) {
  $('titre').textContent = 'Accord reçu';
  $('message').textContent = 'Copie ce code pour terminer la connexion.';
  $('code').value = code;
  $('bloc').hidden = false;
  $('copier').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code);
      $('etat').textContent = 'Code copié.';
    } catch {
      $('code').select();
      $('etat').textContent = 'Copie bloquée : le code est sélectionné, copie-le à la main.';
    }
  });
}
