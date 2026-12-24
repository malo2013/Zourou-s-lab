/* Sécurité désactivée pendant le développement
if (localStorage.getItem('estConnecte') !== 'true') {
    window.location.href = '../index.html';
}
*/

// 2. Animation de la barre latérale
const sidebar = document.querySelector(".sidebar");
const sidebarToggler = document.querySelector(".sidebar-toggler");

sidebarToggler.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
});

// 3. Déconnexion
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("estConnecte");
    });
}

// 4. Navigation instantanée entre les sections (sans rechargement)
const navLinks = document.querySelectorAll('.nav_link[data-target]');
const sections = document.querySelectorAll('.page-section');

navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        // Cache toutes les sections
        sections.forEach(sec => sec.classList.remove('active'));

        // Affiche uniquement la section ciblée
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
