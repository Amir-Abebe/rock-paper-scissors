

playGame();

function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    let round = 0;
    console.log("****Game started with : Your score-" +humanScore+ "and Computer score - " +computerScore +"****");
    /* U sing for loop for iterating through 5 rounds 
    for(i=0; i<5; i++) {
    playRound();
    }
    */
  
    
    playRound();
    playRound();
    playRound();
    playRound();
    playRound();

    let winner = (humanScore > computerScore )? "You!" : (humanScore < computerScore) ? "Computer ": "No winner Tie!";
console.log(`${winner} win! You score ${humanScore}, Computer scores:${computerScore}`);

function playRound(humanSelection,computerSelection){

    ++round;
    console.log( "Round "+ round +" has started");

    humanSelection = getHumanChoice().toLowerCase();
    console.log("You select: " + humanSelection);
    computerSelection = getComputerChoice();
    console.log("Computer selects: " + computerSelection);
    
    if((humanSelection == "rock") && (computerSelection == "scissor")){
        
        console.log(`Round : ${round} You win! Rock beats Scissor`);
        ++humanScore ;
    }
     else if((humanSelection == "scissor") && (computerSelection == "rock")){
        
        console.log(`Round : ${round} You lose! Rock beats Scissor`);
        ++computerScore ;
    }



    else if((humanSelection == "rock") && (computerSelection == "paper")){
        
        console.log(`Round : ${round} You lose! Paper beats Rock`);
        ++computerScore ;
    }
     else if((humanSelection == "paper") && (computerSelection == "rock")){
        
        console.log(`Round : ${round} You win! Paper beats Rock`);
        ++humanScore ;
    }


    else if((humanSelection == "scissor") && (computerSelection == "paper")){
        
        console.log(`Round : ${round} You win! Paper beats Rock`);
        ++humanScore ;
    }
    else if((humanSelection == "paper") && (computerSelection == "scissor")){
        
        console.log(`Round : ${round} You lose! Scissor beats Paper`);
        ++computerScore ;
    }
    
   
    else{
        console.log(`Round : ${round} Tie! Neither you or the Computer wins`);
    }
    

}

}


function getComputerChoice(){
    //const sampleSpace = ["rock","paper","scissor"];
    // computerChoice= sampleSpace[ranNum];
    const ranNum = Math.floor(Math.random() * 3);
    let computerChoice;
    if(ranNum===0){
        computerChoice = "rock";
    }
    else if(ranNum===1){
        computerChoice = "paper";
    }
    else{
      computerChoice = "scissor";
    }
   
    return computerChoice;
     
    }
   
    function getHumanChoice(){
        let humanChoice = prompt("Enter your choice:", "rock").trim();
        return humanChoice;

    }

