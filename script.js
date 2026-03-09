let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".image");
const message = document.querySelector('.result-msg')
const userScoreResult = document.querySelector('#user')
const compScoreResult = document.querySelector('#comp')

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx]

};

const showWinner = (userWin) => {
    if (userWin) {
        userScore++;
        userScoreResult.innerText = userScore;
       message.innerText =  "You win!";
       message.style.backgroundColor = "green";
    }else{
        compScore++;
        compScoreResult.innerText = compScore;
        message.innerText =  "You lose!";
        message.style.backgroundColor = "red";
    }
}

const drawGame = ()=>{
    message.innerText =  "Game was Draw!";
    message.style.backgroundColor = "#1c143d";
}

const playGame = (userChoice) => {
    const  compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    }else{
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }else{
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin);
    }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    console.log(`choice was clicked ${userChoice}`);
    playGame(userChoice);
  });
});
