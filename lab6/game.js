// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start the game after validating player name
function startGame() {
    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;
    document.getElementById("welcomeMsg").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML = "Game started on: " + new Date();
}

// Randomly pick rock, paper, or scissors for the computer
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Play a single round
function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let resultText = "";
    let resultEl = document.getElementById("result");

    // Update images
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Determine winner
    if (playerChoice === computerChoice) {
        resultText = "Draw";
        draws++;
        resultEl.style.color = "grey";
        resultEl.innerHTML = "It's a Draw!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        resultText = "Win";
        wins++;
        resultEl.style.color = "green";
        resultEl.innerHTML = "You Win!";
    } else {
        resultText = "Lose";
        losses++;
        resultEl.style.color = "red";
        resultEl.innerHTML = "You Lose!";
    }

    // Store result & update scoreboard
    results.push(resultText);
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Add row to history table
    let roundNumber = results.length;
    document.getElementById("historyBody").innerHTML +=
        "<tr><td>" + roundNumber + "</td><td>" + playerChoice + "</td><td>" + computerChoice + "</td><td>" + resultText + "</td></tr>";
}

// Show summary using a for loop and Math.round()
function showSummary() {
    let totalRounds = results.length;
    if (totalRounds === 0) {
        document.getElementById("summary").innerHTML = "No rounds played yet.";
        return;
    }

    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    let winPercent = Math.round((winCount / totalRounds) * 100);
    document.getElementById("summary").innerHTML =
        "You played " + totalRounds + " rounds and won " + winPercent + "%.";
}

// Reset game state and UI
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;
    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
}