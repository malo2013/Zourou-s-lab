const rememberCheckbox = document.getElementById('remember');
const monFormulaire = document.getElementById('form');
const emailInput = document.getElementById('emailInput');
const passInput = document.getElementById('passInput');

// Au chargement : pré-remplir l'e-mail s'il a été mémorisé
if (rememberCheckbox) {
  const emailMemorise = localStorage.getItem('emailMemorise');
  if (emailMemorise) {
    emailInput.value = emailMemorise;
    rememberCheckbox.checked = true;
  }
}

if (monFormulaire) {
  monFormulaire.addEventListener('submit', function(event) {
    event.preventDefault();

   
    if (window.location.pathname.includes('/login/')) {
      const nouveauCompte = {
        email: emailInput.value,
        password: passInput.value
      };

      localStorage.setItem('compteUtilisateur', JSON.stringify(nouveauCompte));
      alert("Compte créé avec succès ! Connectez-vous maintenant.");
      window.location.href = '../index.html';
    } 
    
    else {
      const donnees = localStorage.getItem('compteUtilisateur');
      const compteEnregistre = JSON.parse(donnees);

      if (compteEnregistre && emailInput.value === compteEnregistre.email && passInput.value === compteEnregistre.password) {
        
        if (rememberCheckbox.checked) {
          localStorage.setItem('emailMemorise', emailInput.value);
        } else {
          localStorage.removeItem('emailMemorise');
        }

        
        localStorage.setItem('estConnecte', 'true');
        window.location.href = 'dashboard/dashboard.html';
      } else {
        alert("Email ou mot de passe incorrect (ou aucun compte créé) !");
      }
    }
  });
}



