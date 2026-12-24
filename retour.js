// Rend le code de la banque à l'app, ou l'affiche. Rien n'est enregistré ni envoyé à un site.
const params = new URLSearchParams(location.search);
const code = params.get('code');
const erreur = params.get('error');
const $ = id => document.getElementById(id);

// Retire le code de la barre d'adresse et de l'historique
if (code || erreur) history.replaceState(null, '', location.pathname);

// Sur le téléphone, un bouton rouvre l'app avec le résultat
const surAndroid = /Android/i.test(navigator.userAgent) && (code || erreur);
if (surAndroid) {
  const retour = new URLSearchParams();
  for (const cle of ['code', 'state', 'error']) if (params.get(cle)) retour.set(cle, params.get(cle));
  $('ouvrir').href = 'mesfinances://banque?' + retour;
  $('retour-app').hidden = false;
}

if (erreur) {
  $('titre').textContent = 'Accord non terminé';
  $('message').textContent = "La banque n'a pas confirmé l'accès. Tu peux recommencer. Détail : " + erreur;
} else if (code) {
  $('titre').textContent = 'Accord reçu';
  $('message').textContent = surAndroid ? 'Retourne dans l\'app pour terminer la connexion.' : 'Copie ce code pour terminer la connexion.';
  $('code').value = code;
  $('bloc').hidden = surAndroid;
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
