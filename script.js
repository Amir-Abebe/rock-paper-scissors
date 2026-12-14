
//Generate computer choice

function getComputerChoice() {
    //const sampleSpace = ["rock","paper","scissor"];
    // computerChoice= sampleSpace[ranNum];
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    }
    else if (randomNumber === 1) {
        return "paper";
    }
    else {
        return "scissor";
    }



}
// gET HUMAN choice and Normalize

function getHumanChoice() {
    let humanChoice = prompt("Enter your choice:", "rock");
    if (humanChoice === null) {

        return null;

    }
    return humanChoice.trim().toLowerCase();

}




function playGame() {
    // Initialize and display the starting of the game 
    let humanScore = 0;
    let computerScore = 0;
    let round = 0;
    console.log("****Game started with : Your score-" + humanScore + "and Computer score - " + computerScore + "****");
    /* U sing for loop for iterating through 5 rounds 
    for(i=0; i<5; i++) {
    playRound();
    }
    */
    function playRound(humanSelection, computerSelection) {

        ++round;
        console.log("Round " + round + " has started");

        humanSelection = getHumanChoice().toLowerCase();
        console.log("You select: " + humanSelection);
        computerSelection = getComputerChoice();
        console.log("Computer selects: " + computerSelection);
        if (humanSelection === computerSelection) {
            console.log(`Tie! Neither you or the Computer wins the Round : ${round} ${computerSelection} tie ${humanSelection}`);
        }

        else if ((humanSelection == "rock") && (computerSelection == "scissor") ||
            (humanSelection == "paper") && (computerSelection == "rock") ||
            (humanSelection == "scissor") && (computerSelection == "paper")) {

            console.log(` You win Round : ${round} +  ${humanSelection} beats ${computerSelection}`);
            ++humanScore;
        }
        else if ((humanSelection == "scissor") && (computerSelection == "rock") ||
            (humanSelection == "rock") && (computerSelection == "paper") ||
            (humanSelection == "paper") && (computerSelection == "scissor")) {

            console.log(` You lose Round : ${round}  ${computerSelection} beats ${humanSelection}`);
            ++computerScore;
        }


    }
    playRound();
    playRound();
    playRound();
    playRound();
    playRound();

    let winner = (humanScore > computerScore) ? "You! win! the game" : (humanScore < computerScore) ? "Computer win! the game " : "No winner Tie!";
    console.log(`${winner}  You score ${humanScore}, Computer scores:${computerScore}`);

}
playGame();



