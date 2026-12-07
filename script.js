
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const restartButton = document.getElementById("restartButton");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

const maxAttempts = 10;

let randomNumber;
let attempts;

function startGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    guessInput.value = "";
    guessInput.disabled = false;
    guessButton.disabled = false;

    message.textContent = "Good luck! 🍀";
    message.className = "";

    attemptsText.textContent = "Attempts remaining: 10";
}

guessButton.addEventListener("click", function() {

    let userGuess = Number(guessInput.value);

    // Validate input
    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(userGuess) ||
        userGuess < 1 ||
        userGuess > 100
    ) {
        message.textContent = "Enter a valid number between 1 and 100!";
        message.className = "error";
        return;
    }

    attempts++;

    // WIN condition
    if (userGuess === randomNumber) {
        message.textContent = "🎉 Congratulations! You won in " + attempts + " attempts!";
        message.className = "success";
        endGame();
        return;
    }

    // Hint
    if (userGuess < randomNumber) {
        message.textContent = "Too low! Try again. ⬆️";
    } else {
        message.textContent = "Too high! Try again. ⬇️";
    }

    message.className = "";

    // Update attempts
    let remainingAttempts = maxAttempts - attempts;

    attemptsText.textContent = "Attempts remaining: " + remainingAttempts;

    // LOSE condition
    if (attempts === maxAttempts) {
        message.textContent = "😢 Game Over! Number was " + randomNumber;
        message.className = "error";
        endGame();
    }

});

function endGame() {
    guessButton.disabled = true;
    guessInput.disabled = true;
}

restartButton.addEventListener("click", function() {
    startGame();
});

// Initialize game
startGame();
