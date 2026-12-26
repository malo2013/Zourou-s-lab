const rememberCheckbox = document.getElementById('remember');
const monFormulaire = document.getElementById('form');
const emailInput = document.getElementById('emailInput');
const passInput = document.getElementById('passInput');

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
        email: emailInput.value.trim(),
        password: passInput.value
      };
      localStorage.setItem('compteUtilisateur', JSON.stringify(nouveauCompte));
      localStorage.setItem('estConnecte', 'true');
      localStorage.setItem('pseudoUtilisateur', emailInput.value.trim());
      window.location.href = '../dashboard/dashboard.html';
    } else {
      const donnees = localStorage.getItem('compteUtilisateur');
      const compteEnregistre = JSON.parse(donnees);

      if (compteEnregistre && emailInput.value.trim() === compteEnregistre.email && passInput.value === compteEnregistre.password) {
        if (rememberCheckbox && rememberCheckbox.checked) {
          localStorage.setItem('emailMemorise', emailInput.value.trim());
        } else {
          localStorage.removeItem('emailMemorise');
        }

        localStorage.setItem('estConnecte', 'true');
        localStorage.setItem('pseudoUtilisateur', emailInput.value.trim());
        window.location.href = 'dashboard/dashboard.html';
      } else {
        alert("Email ou mot de passe incorrect (ou aucun compte créé) !");
      }
    }
  });
}
const forgotPassLink = document.getElementById('forgot-pass');
if (forgotPassLink) {
    forgotPassLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (confirm("Réinitialiser l'accès local et créer un nouveau mot de passe ?")) {
            localStorage.removeItem('compteUtilisateur');
            window.location.href = 'login/Inscription.html';
        }
    });
}
const demoBtn = document.getElementById('demo-btn');
if (demoBtn) {
    demoBtn.addEventListener('click', () => {
        localStorage.setItem('estConnecte', 'true');
        localStorage.setItem('pseudoUtilisateur', 'Visiteur Hack Club');
        window.location.href = 'dashboard/dashboard.html';
    });
}





