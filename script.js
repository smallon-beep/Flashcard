const flashcards = [
    { term: "HTML", definition: "HyperText Markup Language" },
    { term: "CSS", definition: "Cascading Style Sheets" },
    { term: "JavaScript", definition: "Programming language of the web" }
];

// You can use flashcards.length to get the length of the array

// These two variables will come in handy
let currentIndex = 0;
let showingTerm = true;
let cardText = document.getElementById("card-content");
let newTerm = document.getElementById("new-term");
let newDef = document.getElementById("new-definition");
const card = document.getElementById("flashcard");
const next = document.getElementById("next-btn");
const prev = document.getElementById("prev-btn");
const add = document.getElementById("add-card-btn");

// Start with this function to simply display the card
function displayCard() {
    cardText.innerText = flashcards[currentIndex].term;
}

function flip() {
    if (!showingTerm) {
        cardText.innerText = flashcards[currentIndex].term;
    }
    else {
        cardText.innerText = flashcards[currentIndex].definition;
    }

    showingTerm = !showingTerm;
}

function nextCard() {
    currentIndex++;

    if (currentIndex >= flashcards.length) {
        currentIndex = 0;
    }

    displayCard();
}

function prevCard() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();
}

function addCard() {
    newTerm = document.getElementById("new-term").value;
    newDef = document.getElementById("new-definition").value;

    if (newTerm != null && newTerm != "" && newDef != null && newDef != "") {
        flashcards.push({term: document.getElementById("new-term").value, definition: document.getElementById("new-definition").value});

        document.getElementById("new-term").value = "";
        document.getElementById("new-definition").value = "";
    }
}

// The rest of the code you will write is apart of event listeners
card.addEventListener("click", flip);
next.addEventListener("click", nextCard);
prev.addEventListener("click", prevCard);
add.addEventListener("click", addCard);

// This line will display the card when the page is refreshed
window.onload = displayCard;
