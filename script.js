function getComputerchoice() {
    const val = Math.floor(Math.random() * 3);
    switch (val) {
        case 0:
            return "paper";
        case 1:
            return "rock";
        case 2:
            return "scissors";
    }
}
function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, scissors):").toLowerCase();
    while (!["rock", "paper", "scissors"].includes(choice)) {
        choice = prompt("Invalid choice. Please enter rock, paper, or scissors:").toLowerCase();
    }
    return choice;
}
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice = humanChoice.toLowerCase(), computerChoice) {
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return `You win this round! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        return `You lose this round! ${computerChoice} beats ${humanChoice}.`;
    }
}
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function game() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerchoice();

        const result = playRound(humanChoice, computerChoice);
        console.log(result);

        await delay(3000); // wait 3 seconds before next prompt
    }

    console.log(`Scores - You: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game!");
    } else if (humanScore < computerScore) {
        console.log("Sorry! You lost the game.");
    } else {
        console.log("It's a tie game!");
    }
}

game();