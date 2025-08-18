console.log("Hello!");

// Create a function that randomly returns "rock", "paper" or "scissors"
// Declare the function
function getComputerChoice() {
    //Create temporary variable and put a random integer between 0 and 2 included
    let temp = Math.floor((Math.random() * 3));
    //Create empty variable res
    let res;
    //Put "rock", "paper" or "scissors" in res depending on the value of temp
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
        default:
            console.error("Problem with computerChoice");
    }
    // Return the string in res
    return res;
}
// console.log(getComputerChoice());