// ROCK PAPER SCISSORS

const choices = ["Rock", "Paper", "Scissors"];
const playerDisplay = document.getElementById("playerDispaly");
const computerDisplay = document.getElementById("computerDispaly");
const resultsDisplay = document.getElementById("resultsDispaly");
const playerScoreDispaly = document.getElementById("playerScoreDisplay");
const computerScoreDispaly = document.getElementById("computerScoreDisplay");
let playerScore = 0;
let computerScore = 0;


function playGame(playerChoice){

    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if(playerChoice === computerChoice){
        result = "IT'S A TIE";
    }
    else{
        switch(playerChoice){
             case "Rock":
             result = (computerChoice === "Scissors") ? "YOU WIN!" : "YOU LOSE!" ;             break;
              case "Paper":
             result = (computerChoice === "Rock") ? "YOU WIN!" : "YOU LOSE!" ;
             break;
              case "Scissors":
             result = (computerChoice === "Paper") ? "YOU WIN!" : "YOU LOSE!" ;
             break;
        }
    }

    playerDisplay.textContent = 'PLAYER: ${playerChoice}' ;    
    computerDisplay.textContent = 'Computer: ${computerChoice}' ; 
    playerDisplay.textContent = results;
    
    
    resultsDisplay.classList.remove("brownText", "aquaText");


    switch(result){
        case "YOU WIN!":
            resultDispaly.clasList.add("brownText");
            playerScore++;
            playerScoreDispaly.textContent = playerScore
            break;

        case "YOU LOSE!":
            resultDispaly.clasList.add("aquaText");
            computerScoreScore++;
            computerScoreDispaly.textContent = computerScoreScore
            break;

    }
    }