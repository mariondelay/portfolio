/* ----------------------------
   Code pour la Galerie (section "Culture")
---------------------------- */
const petitImageEls = document.querySelectorAll("#gallery img");
const grandeImageEls = document.getElementById("zoomed");

// Fonction pour changer l'image agrandie au survol
function imgHover() {
    grandeImageEls.src = this.src;
}

// Ajout des événements de survol (desktop) et clic (mobile) sur chaque petite image
petitImageEls.forEach(image => {
    // Survol pour ordinateurs
    image.addEventListener("mouseover", imgHover);

    // Clic pour les écrans tactiles
    image.addEventListener("click", imgHover);
});


/* ----------------------------
   Code pour les Monuments (section "Monuments")
---------------------------- */

// Sélectionner toutes les images dans la section des monuments
const imagesMonuments = document.querySelectorAll("#monuments-wrap img");

// Ajouter un événement pour modifier la taille des images au survol
imagesMonuments.forEach(image => {
    image.addEventListener("mouseover", function() {
        image.style.transform = "scale(1.1)";  // Agrandir l'image
        image.style.transition = "transform 0.3s";  // Ajout d'une transition fluide
    });

    // Réinitialiser l'image à sa taille normale au sortir du survol
    image.addEventListener("mouseout", function() {
        image.style.transform = "scale(1)";
    });
});

const plusInfosEls = document.querySelectorAll(".bouton-etendre");

// Fonction pour afficher/masquer les informations supplémentaires
function plusInfos() {
    const infoEl = this.parentElement.querySelector(".extension");
    infoEl.classList.toggle("cachee"); // Alterne la classe 'cachee'
}

// Ajout des événements de clic sur chaque bouton "étendre"
for (let i = 0; i < plusInfosEls.length; i++) {
  plusInfosEls[i].addEventListener("click", plusInfos);
}


/* ----------------------------
   Anecdotes culinaires (section "Cuisine")
---------------------------- */
// Liste des anecdotes
const funFacts = [
    "La pizza Margherita est née à Naples en 1889 et porte les couleurs du drapeau italien : rouge (tomate), blanc (mozzarella), et vert (basilic).",
    "Les spaghettis n'étaient pas toujours servis avec de la sauce tomate – avant le 16e siècle, ils étaient consommés nature ou avec du fromage.",
    "L’espresso est une tradition sérieuse en Italie, où il est bu rapidement au comptoir pour un moment de pause intense.",
    "Le tiramisu est originaire de la région de Venise, créé dans les années 1960 pour remonter le moral grâce à sa combinaison de café et de mascarpone.",
    "Chaque région italienne a sa propre pâte signature, des lasagnes larges d'Émilie-Romagne aux orecchiette rondes des Pouilles.",
    "Les Italiens consomment plus de 60 millions de litres de gelato par an, pratiquement un litre par habitant !"
];

// Fonction pour afficher une anecdote aléatoire
function displayRandomFact() {
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    const funFactElement = document.getElementById("funFact");
    funFactElement.textContent = funFacts[randomIndex]; // Met à jour le texte
    funFactElement.style.display = "block"; // Affiche la div
}

// Ajout de l'événement clic au bouton d'anecdotes
document.getElementById("funFactButton").addEventListener("click", displayRandomFact);

/* ----------------------------
   Quiz (section "Quiz")
---------------------------- */
// Questions du quiz
const questions = [
    {
        question: "Quelle est la période historique associée à l’art de Michel-Ange et Léonard de Vinci ?",
        options: ["Moyen Âge", "Renaissance", "Baroque", "Antiquité"],
        answer: 1
    },
    {
        question: "Quel monument est connu pour sa célèbre inclinaison ?",
        options: ["Le Colisée", "La Tour de Pise", "Le Duomo de Florence", "La Basilique Saint-Pierre"],
        answer: 1
    },
    {
        question: "Quels sont les modes de transport typiques à Venise ?",
        options: ["Voiture et vélo", "Métro et bus", "Gondole et vaporetto", "Train et avion"],
        answer: 2
    },
    {
        question: "Quel est le plat traditionnel italien souvent servi avec des pâtes et des tomates fraîches ?",
        options: ["Lasagnes", "Risotto", "Pizza margherita", "Spaghetti à la bolognese"],
        answer: 3
    },
    {
        question: "Quand a été construit le Colisée ?",
        options: ["50 avant J.-C.", "80 après J.-C.", "200 après J.-C.", "1000 après J.-C."],
        answer: 1
    }
];

// Variables globales pour le quiz
let currentQuestionIndex = 0;
let score = 0;
let timer = 20;
let interval;

// Éléments du DOM
const startButton = document.getElementById("start-button");
const startContainer = document.getElementById("start-container");
const quizContent = document.getElementById("quiz-content");
const timerElement = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-button");

// Fonction pour charger une question
function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsElement.innerHTML = ""; // Vide les options précédentes
    
    // Crée et ajoute les options de réponse
    for (let i = 0; i < currentQuestion.options.length; i++) {
      const li = document.createElement("li");
      li.textContent = currentQuestion.options[i];
      li.addEventListener("click", () => selectAnswer(i));
      optionsElement.appendChild(li);
  }  
}

// Fonction pour gérer la sélection de réponse
function selectAnswer(selectedIndex) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (selectedIndex === correctAnswer) score++;
    currentQuestionIndex++;
    currentQuestionIndex < questions.length ? loadQuestion() : endQuiz();
}

// Fonction pour démarrer le timer
function startTimer() {
    interval = setInterval(() => {
        timer--;
        timerElement.textContent = `Temps restant : ${timer}s`;
        if (timer === 0) endQuiz();
    }, 1000);
}

// Fonction pour terminer le quiz
function endQuiz() {
    clearInterval(interval);
    questionText.textContent = `Quiz terminé ! Vous avez obtenu ${score} / ${questions.length} corrects.`;
    optionsElement.innerHTML = ""; // Vide les options
    nextButton.style.display = "none"; // Masque le bouton "Suivant"
}

// Gestion du bouton "Suivant"
nextButton.addEventListener("click", loadQuestion);

// Gestion du bouton "Démarrer le Quiz"
startButton.addEventListener("click", () => {
    startContainer.style.display = "none";
    quizContent.style.display = "block";  
    loadQuestion();// Charge la première question
    startTimer();// Démarre le timer
});

/* ----------------------------
   Menu burger
---------------------------- */
const burger = document.getElementById("burger-icon");
const navMenu = document.querySelector("header nav");

burger.addEventListener("click", () => {
    navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
});

