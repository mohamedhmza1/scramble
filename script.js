// Word Bank
const words = [
  "computer",
  "javascript",
  "keyboard",
  "function",
  "browser",
  "variable",
  "internet",
  "developer",
  "algorithm",
  "programming",
];

// Game States
let remainingWords = [];
let currentWord = "";
let score = 0;
let round = 0;

// Element References
const scoreDisplay = document.querySelector("#score");
const wordDisplay = document.querySelector("#scrambled-word");
const feedbackDisplay = document.querySelector("#feedback");
const roundDisplay = document.querySelector("#round");

const guessForm = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess-input");
const nextButton = document.querySelector("#next-button");

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));

    [array[i], array[random]] = [array[random], array[i]];
  }
}

function scrambleWord(word) {
  const letters = word.split("");
  shuffleArray(letters);
  return letters.join("");
}

function getNextWord() {
  if (remainingWords.length === 0) {
    endGame();
    return;
  }
  currentWord = remainingWords[0];
  remainingWords.splice(0, 1);
  round++;
  displayWord(currentWord);
}

function displayWord(word) {
  const scrambledWord = scrambleWord(word);
  wordDisplay.textContent = scrambledWord;
}

function checkGuess(guess) {
  guess = guess.trim().toLowerCase();
  return guess === currentWord;
}

function updateScore() {
  score++;
  scoreDisplay.textContent = score;
}

function handleGuessSubmit(event) {
  event.preventDefault();
  if (checkGuess(guessInput.value)) {
    updateScore();

    feedbackDisplay.textContent = "Correct!";
    guessInput.disabled = true;
  } else {
    feedbackDisplay.textContent = "Incorrect, try again!";
  }
}

function handleNextWord() {
  guessInput.disabled = false;
  guessInput.value = "";
  feedbackDisplay.textContent = "Enter your guess below.";
  getNextWord();
  roundDisplay.textContent = `Round ${round}`;
}

function endGame() {
  guessInput.disabled = true;
  nextButton.disabled = true;
  feedbackDisplay.textContent = "Game over!";
  scoreDisplay.textContent = score;
}

function startGame() {
  score = 0;
  round = 0;
  remainingWords = [...words];

  shuffleArray(remainingWords);

  guessInput.disabled = false;
  nextButton.disabled = false;

  scoreDisplay.textContent = 0;

  feedbackDisplay.textContent = "Enter your guess below.";
  getNextWord();
  roundDisplay.textContent = `Round ${round}`;
}

function setupEventListeners() {
  guessForm.addEventListener("submit", handleGuessSubmit);
  nextButton.addEventListener("click", handleNextWord);
}

setupEventListeners();
startGame();
