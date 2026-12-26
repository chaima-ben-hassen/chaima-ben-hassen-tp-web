const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const reservationForm = document.getElementById("reservation-form");
const formMessage = document.getElementById("form-message");
const dateInput = document.getElementById("date");

// Menu hamburger
menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
});

// Fermer le menu après avoir choisi une section
navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });
});

// Définir la date minimale à aujourd'hui
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// Validation du formulaire de réservation
reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const date = dateInput.value;
    const people = Number(document.getElementById("people").value);

    if (name === "" || date === "" || people === 0) {
        formMessage.textContent = "Veuillez remplir tous les champs.";
        formMessage.style.color = "red";
        return;
    }

    if (people < 1 || people > 20) {
        formMessage.textContent =
            "Le nombre de personnes doit être entre 1 et 20.";
        formMessage.style.color = "red";
        return;
    }

    if (date < dateInput.min) {
        formMessage.textContent =
            "Veuillez choisir une date valide.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent =
        "Votre demande de réservation est validée !";
    formMessage.style.color = "green";

    reservationForm.reset();
    dateInput.min = `${year}-${month}-${day}`;
});