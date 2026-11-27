const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Abrir e fechar menu
if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        const aberto = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", aberto);

    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

// Atualizar ano automaticamente
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
