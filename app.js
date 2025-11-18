// Number Guessing Game

let randomNumber;
let attempts = 0;
let guessHistory = [];

// Generate a new random number
function startNewGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  guessHistory = [];

  document.getElementById("hint").textContent = "Make your first guess!";
  document.getElementById("attempts").textContent = "Attempts: 0";
  document.getElementById("history").textContent = "";
  document.getElementById("guessInput").value = "";

  console.log("Hidden number:", randomNumber); // For your testing
}

// Handle guess
function makeGuess() {
  const input = document.getElementById("guessInput");
  const hint = document.getElementById("hint");

  const userGuess = Number(input.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    hint.textContent = "❗ Enter a number between 1 and 100.";
    return;
  }

  attempts++;
  guessHistory.push(userGuess);

  document.getElementById("attempts").textContent = `Attempts: ${attempts}`;
  document.getElementById("history").textContent = `Your guesses: ${guessHistory.join(", ")}`;

  if (userGuess === randomNumber) {
    hint.textContent = `🎉 Correct! You guessed it in ${attempts} attempts.`;
  } else if (userGuess > randomNumber) {
    hint.textContent = "📉 Too high!";
  } else {
    hint.textContent = "📈 Too low!";
  }

  input.value = "";
  input.focus();
}

// Attach event listeners
document.getElementById("guessBtn").addEventListener("click", makeGuess);
document.getElementById("newGameBtn").addEventListener("click", startNewGame);

// Start game on page load
startNewGame();