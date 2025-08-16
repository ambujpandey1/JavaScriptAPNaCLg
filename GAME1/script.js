// let userScore=0;
// let compScore=0;

// const choices=document.querySelector(".choice");

// choices.forEach((choice) =>{
//     console.log(choice);
//     choice.addEventListener("click", ()=>{
//        console.log("choiced was clicked")
//     })
// })



let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const resultDisplay = document.querySelector(".result");
const userScoreDisplay = document.querySelector("#user-score");
const compScoreDisplay = document.querySelector("#comp-score");

choices.forEach((choice) => {
    choice.addEventListener("click", (event) => {
        const userChoice = event.target.id;
        const compChoice = getCompChoice();
        const result = determineWinner(userChoice, compChoice);
        updateScores(result);
        displayResult(userChoice, compChoice, result);
    });
});

function getCompChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(userChoice, compChoice) {
    if (userChoice === compChoice) {
        return "draw";
    } else if (
        (userChoice === "rock" && compChoice === "scissors") ||
        (userChoice === "paper" && compChoice === "rock") ||
        (userChoice === "scissors" && compChoice === "paper")
    ) {
        return "user";
    } else {
        return "comp";
    }
}

function updateScores(result) {
    if (result === "user") {
        userScore++;
    } else if (result === "comp") {
        compScore++;
    }
    userScoreDisplay.textContent = userScore;
    compScoreDisplay.textContent = compScore;
}

function displayResult(userChoice, compChoice, result) {
    let resultMessage = `You chose ${userChoice}, computer chose ${compChoice}. `;
    if (result === "user") {
        resultMessage += "You win!";
    } else if (result === "comp") {
        resultMessage += "You lose!";
    } else {
        resultMessage += "It's a draw!";
    }
    resultDisplay.textContent = resultMessage;
}
