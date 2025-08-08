let secretNumber;
let attempts;
const guessInput = document.getElementById("guess");

function checkGuess() {
    console.log("Submit button clicked");
    const userGuess = Number(guessInput.value);
    attempts++;

    if (userGuess === secretNumber) {
        document.getElementById("feedback").textContent = `Congratulations! You've guessed the number ${secretNumber}.`;

        //Disable input and submit button after winning
        document.getElementById("guess").disabled = true;
        document.getElementById("submitGuess").disabled = true;
    }
    else if (userGuess < secretNumber) {
        document.getElementById("feedback").textContent = "Too low! Try again.";
    } else if (userGuess > secretNumber) {
        document.getElementById("feedback").textContent = "Too high! Try again.";
    }
    document.getElementById("attempts").textContent = `Total Attempts: ${attempts}`;
}


function initializeGame() {
    guessInput.value = ""; // Clear the input field
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    //Clear previous game data
    document.getElementById("feedback").textContent = "";
    document.getElementById("attempts").textContent = "";
    document.getElementById("submitGuess").value = "";

    //Re-enable the input and submit button
    document.getElementById("guess").disabled = false;
    document.getElementById("submitGuess").disabled = false;
}

document.getElementById("submitGuess").addEventListener("click", checkGuess);
document.getElementById("resetGame").addEventListener("click", initializeGame);

initializeGame();

