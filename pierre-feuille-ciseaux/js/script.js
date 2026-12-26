const choiceButtons = document.querySelectorAll(".choice");
const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");
const result = document.getElementById("result");

const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const drawScore = document.getElementById("draw-score");

const resetButton = document.getElementById("reset-button");

// Initialisation des scores
let playerPoints = 0;
let computerPoints = 0;
let draws = 0;

// Choix possibles
const choices = ["pierre", "feuille", "ciseaux"];

// Fonction pour jouer
function playGame(userChoice) {

    // Choix aléatoire de l'ordinateur
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computer = choices[randomIndex];

    // Affichage des choix
    playerChoiceElement(userChoice);
    computerChoice.textContent = computer;

    // Détermination du gagnant
    if (userChoice === computer) {
        result.textContent = "Égalité !";
        draws++;
    } 
    else if (
        (userChoice === "pierre" && computer === "ciseaux") ||
        (userChoice === "feuille" && computer === "pierre") ||
        (userChoice === "ciseaux" && computer === "feuille")
    ) {
        result.textContent = "Bravo ! Vous avez gagné !";
        playerPoints++;
    } 
    else {
        result.textContent = "L'ordinateur a gagné !";
        computerPoints++;
    }

    // Mise à jour des scores
    playerScore.textContent = playerPoints;
    computerScore.textContent = computerPoints;
    drawScore.textContent = draws;
}

// Affichage du choix du joueur
function playerChoiceElement(choice) {
    playerChoice.textContent = choice;
}

// Événements des boutons
choiceButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const userChoice = button.dataset.choice;
        playGame(userChoice);
    });
});

// Réinitialisation du jeu
resetButton.addEventListener("click", function() {
    playerPoints = 0;
    computerPoints = 0;
    draws = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;
    drawScore.textContent = 0;

    playerChoice.textContent = "-";
    computerChoice.textContent = "-";
    result.textContent = "Faites votre choix pour commencer !";
});