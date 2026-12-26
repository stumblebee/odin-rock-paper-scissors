function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function gameOver(humanScore, computerScore) {
    return humanScore === 5 || computerScore === 5;
}

function getFinalResults(humanScore, computerScore) {
    let result;
    if (humanScore > computerScore) {
        result = "win";
    } else if (humanScore < computerScore) {
        result = "lose";
    } else {
        result = "draw";
    }
    return `GAME OVER! Final results: || You: ${humanScore} | Computer: ${computerScore} || You ${result}!`;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let roundNumber = 1;
    const results = document.querySelector("#results");

    function playRound(humanChoice, computerChoice) {
        const roundResult = document.createElement("p");
        const currentScore = document.createElement("p");

        humanChoice = humanChoice.toLowerCase();
        if (humanChoice === computerChoice) {
            roundResult.textContent = `It's a draw! Both players chose ${humanChoice}.`;
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            roundResult.textContent = `Computer chose ${computerChoice}. You win! ${humanChoice} beats ${computerChoice}.`;
            humanScore += 1;
        } else {
            roundResult.textContent = `Computer chose ${computerChoice}. You lose! ${computerChoice} beats ${humanChoice}.`;
            computerScore += 1;
        }
        currentScore.textContent = `Running score after round ${roundNumber} is: || You: ${humanScore} | Computer: ${computerScore} ||`;
        results.appendChild(roundResult);
        results.appendChild(currentScore);
        roundNumber += 1;

        if (gameOver(humanScore, computerScore)) {
            const finalResults = document.createElement("p");
            finalResults.textContent = getFinalResults(humanScore, computerScore);
            results.appendChild(finalResults);
            choices.removeEventListener("click", handleClick);
        }
    }

    const handleClick = (event) => {
        let humanChoice = event.target.id;
        playRound(humanChoice, getComputerChoice());
    }

    let choices = document.querySelector("#choices");
    choices.addEventListener("click", handleClick);
}

playGame();