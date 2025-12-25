

function playGame() {

    let playerScore = 0;
    let computerScore = 0;

    function getComputerChoice() {
        let choice = Math.floor((Math.random() * 3) + 1);
        if (choice === 3) {
            return "rock";
        } else if (choice === 2) {
            return "scissors";
        } else if (choice === 1) {
            return "paper";
        }
    }
    function getHumanChoice() {
        let playerChoice = prompt("Enter rock, paper, or scissors");
        playerChoice = playerChoice.toLowerCase();
        return playerChoice;
    }

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === "rock" && computerChoice === "scissors") {
            playerScore++;
            return "Rock beats scissors. You won!" + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore++;
            return "Rock loses against scissors. You lost." + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "rock" && computerChoice === "rock") {
            return "Rock ties against rock. It's a tie." + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            playerScore++;
            return "Paper beats rock. You won." + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore++;
            return "Paper loses against scissors. You lost." + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "paper" && computerChoice === "paper") {
            return "Paper ties against paper. It's a tie." + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            playerScore++;
            return "Scissors beats paper. You won!" + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore++;
            return "Scissors loses against rock. You lost." + " The score is Player: " + playerScore + " and Computer: " + computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "scissors") {
            return "Scissors ties against scissors It's a tie." + "The score is Player: " + playerScore + " and Computer: " + computerScore;
        }

    }
    for (i = 0; i < 5; i++) {
        console.log(playRound(getHumanChoice(), getComputerChoice()));
        console.log(computerScore);
        console.log(playerScore);
    }

}

console.log(playGame());
