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
function getHumanChoice() {
    //Ask for user input using prompt() and covert the input to lowercase
    let choice = prompt("Make your choice now! (Write rock, paper or scissors)").toLocaleLowerCase();
    //Return the user choice as a string
    return choice;
}
// console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

