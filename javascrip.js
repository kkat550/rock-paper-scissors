console.log("Hello!");

// Create a function that randomly returns "rock", "paper" or "scissors"
// Declare the function
function getComputerChoice() {
    //Create temporary variable and put a random integer between 0 and 2 included
    let temp = Math.floor((Math.random() * 3));
    //Create empty variable res
    let res;
    //Put "rock", "paper" or "scissors" in res, depends on the value of temp
    switch(temp) {
        case 0:
            res = "rock";
            break;
        case 1:
            res = "paper";
            break;
        case 2:
            res = "scissors";
            break;
        // default:
        //     console.error("Problem with computerChoice");
    }
    // Return the string in res
    return res;
}
// console.log(getComputerChoice());

//Create a function that asks user input for their choice
//Declare the function
function getHumanChoice() {
    //Ask for user input using prompt() and covert the input to lowercase
    let choice = prompt("Make your choice now! (Write rock, paper or scissors)").toLocaleLowerCase();
    //Return the user choice as a string
    return choice;
}
// console.log(getHumanChoice());



// playRound(getComputerChoice(), getHumanChoice());

//Play 5 rounds and record scores during the rounds
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    //Create a function that takes the choices and plays one round of the game
    //Declare the function with two arguments
    function playRound(computerChoice, humanChoice) {
        //Create a variable for registering the result as a string "win", "lose" or "draw"
        let gameResult;
        if (computerChoice === humanChoice) {
            gameResult = "draw";
        } else if (computerChoice === "rock") {
            if (humanChoice === "paper") {
                gameResult = "win";
            } else {
                gameResult = "lose";
            }
        } else if (computerChoice === "paper") {
            if (humanChoice === "scissors") {
                gameResult = "win";
            } else {
                gameResult = "lose";
            }
        } else if (computerChoice === "scissors") {
            if (humanChoice === "rock") {
                gameResult = "win";        
            } else {
                gameResult = "lose";
            }
        }
        if (gameResult === "win") {
            humanScore++;
            console.log(`You win, ${humanChoice} beats ${computerChoice}`);
        } else if (gameResult === "lose") {
            computerScore++;
            console.log(`You lose, ${computerChoice} beats ${humanChoice}`);
        }
        if (gameResult === "draw") {
            console.log(`Draw`);
        }
        return gameResult;
    }
    
    playRound(getComputerChoice(), getHumanChoice());
    playRound(getComputerChoice(), getHumanChoice());
    playRound(getComputerChoice(), getHumanChoice());
    playRound(getComputerChoice(), getHumanChoice());
    playRound(getComputerChoice(), getHumanChoice());

    if (humanScore > computerScore) {
        console.log("You are the winner");
    } else if (humanScore < computerScore) {
        console.log("You lost the game");
    } else {
        console.log("This game ended in a draw")
    }
}
playGame()