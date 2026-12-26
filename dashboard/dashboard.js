
if (localStorage.getItem('estConnecte') !== 'true') {
    window.location.href = '../index.html';
}


const sidebar = document.querySelector(".sidebar");
const sidebarToggler = document.querySelector(".sidebar-toggler");

sidebarToggler.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
});

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("estConnecte");
    });
}

const navLinks = document.querySelectorAll('.nav_link[data-target]');
const sections = document.querySelectorAll('.page-section');

navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        sections.forEach(sec => sec.classList.remove('active'));

        const cible = link.getAttribute('data-target');
        const sectionActive = document.getElementById(cible);
        if (sectionActive) {
            sectionActive.classList.add('active');
        }
        if (cible === 'pcb' && typeof simcir !== 'undefined') {
            const pcbZone = document.querySelector('#pcb .simcir');
            if (pcbZone && !pcbZone.querySelector('.simcir-workspace')) {
                const config = JSON.parse(pcbZone.textContent);
                simcir.setupSimcir(simcir.$(pcbZone), config);
            }
        }
    });
});

function relierChamp(inputId, previewId, texteParDefaut) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (input && preview) {
        input.addEventListener('input', () => {
            preview.textContent = input.value || texteParDefaut;
        });
    }
}

relierChamp('pdf-nom', 'preview-nom', 'Titre du projet');
relierChamp('pdf-date', 'preview-date', '--/--/----');
relierChamp('pdf-code', 'preview-code', '-');
relierChamp('pdf-notes', 'preview-notes', 'Vos explications apparaîtront ici...');

const compLinkInput = document.getElementById('comp-link');
const previewLink = document.getElementById('preview-link');

if (compLinkInput && previewLink) {
    compLinkInput.addEventListener('input', () => {
        const url = compLinkInput.value.trim();
        if (url) {
            previewLink.innerHTML = `<a href="${url}" target="_blank" style="color:#007aff; word-break:break-all;">${url}</a>`;
        } else {
            previewLink.textContent = '-';
        }
    });
}

const photoFileInput = document.getElementById('comp-photo-file');
const productBox = document.getElementById('preview-product-box');

if (photoFileInput && productBox) {
    photoFileInput.addEventListener('change', () => {
        const file = photoFileInput.files[0];
        if (file) {
            const imgUrl = URL.createObjectURL(file);
            productBox.innerHTML = `<img src="${imgUrl}" alt="Photo composant" style="max-width:140px; margin-top:10px; border-radius:8px; border:1px solid #e2e8f0;">`;
        }
    });
}

const btnImportPcb = document.getElementById('btn-import-pcb');
const previewSchema = document.getElementById('preview-schema');

if (btnImportPcb && previewSchema) {
    btnImportPcb.addEventListener('click', () => {
        const schemaSvg = document.querySelector('#pcb .simcir-workspace');
        if (schemaSvg) {
            const copieSvg = schemaSvg.cloneNode(true);
            copieSvg.style.width = '100%';
            copieSvg.style.height = 'auto';
            previewSchema.innerHTML = '';
            previewSchema.appendChild(copieSvg);
        } else {
            alert("Ouvrez d'abord l'onglet 'Éditer un PCB' pour dessiner votre circuit !");
        }
    });
}

const btnDownloadPdf = document.getElementById('telecharger-le-PDF');
if (btnDownloadPdf) {
    btnDownloadPdf.addEventListener('click', () => {
        window.print();
    });
}
const savedProjectsGrid = document.getElementById('saved-projects-grid');

function afficherProjetsSauvegardes() {
    if (!savedProjectsGrid) return;
    const projets = JSON.parse(localStorage.getItem('mesProjetsZourou')) || [];

    if (projets.length === 0) {
        savedProjectsGrid.innerHTML = '<p style="color:#64748b;">Aucun projet sauvegardé pour le moment. Créez votre première fiche dans l\'onglet "Exporter en PDF" !</p>';
        return;
    }

    savedProjectsGrid.innerHTML = '';
    projets.forEach((projet, index) => {
        const carte = document.createElement('div');
        carte.className = 'project-card';
        carte.innerHTML = `
            <h3>${projet.nom}</h3>
            <p class="meta">Date : ${projet.date || 'Non précisée'} • Langage : ${projet.code || '-'}</p>
            <p style="font-size:0.9rem; color:#334155;">${projet.notes ? projet.notes.slice(0, 90) + '...' : 'Aucune description'}</p>
            <div class="project-card-actions">
                <button class="btn-small btn-open" onclick="chargerProjet(${index})">Ouvrir</button>
                <button class="btn-small btn-delete" onclick="supprimerProjet(${index})">Supprimer</button>
            </div>
        `;
        savedProjectsGrid.appendChild(carte);
    });
}

window.chargerProjet = function(index) {
    const projets = JSON.parse(localStorage.getItem('mesProjetsZourou')) || [];
    const p = projets[index];
    if (!p) return;

    document.getElementById('pdf-nom').value = p.nom;
    document.getElementById('pdf-date').value = p.date;
    document.getElementById('pdf-code').value = p.code;
    document.getElementById('comp-link').value = p.lien;
    document.getElementById('pdf-notes').value = p.notes;

    ['pdf-nom', 'pdf-date', 'pdf-code', 'comp-link', 'pdf-notes'].forEach(id => {
        document.getElementById(id).dispatchEvent(new Event('input'));
    });

    document.querySelector('[data-target="pdf"]').click();
};

window.supprimerProjet = function(index) {
    const projets = JSON.parse(localStorage.getItem('mesProjetsZourou')) || [];
    projets.splice(index, 1);
    localStorage.setItem('mesProjetsZourou', JSON.stringify(projets));
    afficherProjetsSauvegardes();
};

if (btnDownloadPdf) {
    btnDownloadPdf.addEventListener('click', () => {
        const nom = document.getElementById('pdf-nom').value.trim();
        if (nom) {
            const projets = JSON.parse(localStorage.getItem('mesProjetsZourou')) || [];
            projets.unshift({
                nom: nom,
                date: document.getElementById('pdf-date').value,
                code: document.getElementById('pdf-code').value,
                lien: document.getElementById('comp-link').value,
                notes: document.getElementById('pdf-notes').value
            });
            localStorage.setItem('mesProjetsZourou', JSON.stringify(projets));
            afficherProjetsSauvegardes();
        }
    });
}

afficherProjetsSauvegardes();
const compteUsername = document.getElementById('compte-username');
const compteNbProjets = document.getElementById('compte-nb-projets');
const btnResetData = document.getElementById('btn-reset-data');
const logoutBtnCard = document.getElementById('logout-btn-card');

if (compteUsername) {
    const pseudoEnregistre = localStorage.getItem('pseudoUtilisateur') || localStorage.getItem('utilisateur') || 'Invité';
    compteUsername.textContent = pseudoEnregistre;
}

function majCompteurCompte() {
    if (compteNbProjets) {
        const projets = JSON.parse(localStorage.getItem('mesProjetsZourou')) || [];
        compteNbProjets.textContent = projets.length;
    }
}
majCompteurCompte();

if (btnResetData) {
    btnResetData.addEventListener('click', () => {
        if (confirm('Voulez-vous vraiment supprimer tous vos projets sauvegardés ?')) {
            localStorage.removeItem('mesProjetsZourou');
            afficherProjetsSauvegardes();
            majCompteurCompte();
        }
    });
}

if (logoutBtnCard) {
    logoutBtnCard.addEventListener('click', () => {
        localStorage.removeItem('estConnecte');
    });
}
