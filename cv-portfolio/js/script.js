console.log("Bienvenue sur le portfolio de Chaima !");
const annee = new Date().getFullYear();

const copyright = document.querySelector("footer p");

if (copyright) {
    copyright.textContent = `© ${annee} Chaima Ben Hassen - Tous droits réservés.`;
}
const formulaire = document.querySelector("#contact-form");

if (formulaire) {
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();

        const nom = document.querySelector("#nom").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();
        const resultat = document.querySelector("#form-message");

        if (nom === "" || email === "" || message === "") {
            resultat.textContent = "Veuillez remplir tous les champs.";
            resultat.style.color = "red";
        } else if (!email.includes("@") || !email.includes(".")) {
            resultat.textContent = "Veuillez entrer un email valide.";
            resultat.style.color = "red";
        } else {
            resultat.textContent = "Votre formulaire est valide !";
            resultat.style.color = "#c084fc";
            formulaire.reset();
        }
    });
}
const boutonHaut = document.getElementById("back-to-top");

if (boutonHaut) {
    boutonHaut.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}