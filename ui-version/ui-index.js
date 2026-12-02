let humanScore = 0;
let computerScore = 0;
let countClicks = 0;

const body = document.querySelector("body");
const mainDiv = document.createElement("div");
mainDiv.id = "main-div";
body.appendChild(mainDiv);

const h1 = document.querySelector("h1");
const p = document.querySelector("p");

mainDiv.appendChild(h1);
mainDiv.appendChild(p);

//button creation:
const rockButton = document.createElement("button");
rockButton.textContent = "ROCK";
rockButton.style.color = "#666";
rockButton.style.fontSize = "20px";
mainDiv.appendChild(rockButton);

const paperButton = document.createElement("button");
paperButton.textContent = "PAPER";
paperButton.style.color = "#666";
paperButton.style.fontSize = "20px";
mainDiv.appendChild(paperButton);

const scissorButton = document.createElement("button");
scissorButton.textContent = "SCISSORS";
scissorButton.style.color = "#666";
scissorButton.style.fontSize = "20px";
mainDiv.appendChild(scissorButton);

const divChoice = document.createElement("div");
divChoice.classList.add("text-div");
mainDiv.appendChild(divChoice);

const script = document.querySelector("script");
body.appendChild(script);

const ul = document.createElement("ul");
const liYourChoice = document.createElement("li");
const liCompChoice = document.createElement("li");
divChoice.appendChild(ul);
liYourChoice.style.listStyleType = "none";
liCompChoice.style.listStyleType = "none";

const resultDiv = document.createElement("div");
resultDiv.classList.add("result-div");
mainDiv.appendChild(resultDiv);

const h1result = document.createElement("h1");
resultDiv.appendChild(h1result);

const pScoresHuman = document.createElement("p");
resultDiv.appendChild(pScoresHuman);
const pScoresComp = document.createElement("p");
resultDiv.appendChild(pScoresComp);

const h2round = document.createElement("h2");
resultDiv.appendChild(h2round);
const h2winner = document.createElement("h2");
resultDiv.appendChild(h2winner);

rockButton.addEventListener("click", () => {
  countClicks++;
  if (countClicks <= 5) {
    console.log("countClicks - " + countClicks);
    ul.appendChild(liYourChoice);
    liYourChoice.textContent = "rock";
    const humanSelection = getHumanChoice();
    liYourChoice.textContent = "Your choice: " + humanSelection;
    ul.appendChild(liCompChoice);
    const compSelection = getComputerChoice();
    liCompChoice.textContent = "Computer choice: " + compSelection;
    playRound(humanSelection, compSelection);
    h2round.textContent = " round " + countClicks + " is complete.";
  } else {
    chooseWinner();
  }
});

paperButton.addEventListener("click", () => {
  countClicks++;
  if (countClicks <= 5) {
    console.log("countClicks - " + countClicks);
    ul.appendChild(liYourChoice);
    liYourChoice.textContent = "paper";
    const humanSelection = getHumanChoice();
    liYourChoice.textContent = "Your choice: " + humanSelection;
    ul.appendChild(liCompChoice);
    const compSelection = getComputerChoice();
    liCompChoice.textContent = "Computer choice: " + compSelection;
    playRound(humanSelection, compSelection);
    h2round.textContent = " round " + countClicks + " is complete.";
  } else {
    chooseWinner();
  }
});

scissorButton.addEventListener("click", () => {
  countClicks++;
  if (countClicks <= 5) {
    console.log("countClicks - " + countClicks);
    ul.appendChild(liYourChoice);
    liYourChoice.textContent = "scissors";
    const humanSelection = getHumanChoice();
    liYourChoice.textContent = "Your choice: " + humanSelection;
    ul.appendChild(liCompChoice);
    const compSelection = getComputerChoice();
    liCompChoice.textContent = "Computer choice: " + compSelection;
    playRound(humanSelection, compSelection);
    h2round.textContent = " round " + countClicks + " is complete.";
  } else {
    chooseWinner();
  }
});

//to get human Choice
function getHumanChoice() {
  if (liYourChoice.textContent === "rock") {
    liYourChoice.textContent = "Your choice is: rock";
    return "rock";
  } else if (liYourChoice.textContent === "paper") {
    liYourChoice.textContent = "Your choice is: paper";
    return "paper";
  } else {
    liYourChoice.textContent = "Your choice is: scissors";
    return "scissors";
  }
}

//to get computer choice
function getComputerChoice() {
  const compChoice = Math.floor(Math.random() * 3) + 1;
  if (compChoice === 1) {
    liCompChoice.textContent = "Computer choice is: rock";
    return "rock";
  } else if (compChoice === 2) {
    liCompChoice.textContent = "Computer choice is paper";
    return "paper";
  } else {
    liCompChoice.textContent = "Computer choice is: scissors";
    return "scissors";
  }
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === "paper" && computerChoice === "rock") {
    h1result.textContent = "You win! Paper beats Rock";
    humanScore++;
    pScoresHuman.textContent = "Your score is: " + humanScore;
    pScoresComp.textContent = "Computer score is: " + computerScore;
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    h1result.textContent = "You win! rock beats scissors";
    humanScore++;
    pScoresHuman.textContent = "Your score is: " + humanScore;
    pScoresComp.textContent = "Computer score is: " + computerScore;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    h1result.textContent = "you win! scissors beats paper";
    humanScore++;
    pScoresHuman.textContent = "Your score is: " + humanScore;
    pScoresComp.textContent = "Computer score is: " + computerScore;
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    h1result.textContent = "you lose! paper beats rock";
    computerScore++;
    pScoresHuman.textContent = "Your score is: " + humanScore;
    pScoresComp.textContent = "Computer score is: " + computerScore;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    h1result.textContent = "you lose! scissor beats paper";
    computerScore++;
    pScoresHuman.textContent = "Your score is: " + humanScore;
    pScoresComp.textContent = "Computer score is: " + computerScore;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    h1result.textContent = "you lose! rock beats scissors";
    computerScore++;
    pScoresHuman.textContent = "Your score is: " + humanScore;
    pScoresComp.textContent = "Computer score is: " + computerScore;
  } else {
    h1result.textContent = "Draw!";
  }
}

function chooseWinner() {
  liCompChoice.textContent = " ";
  liYourChoice.textContent = " ";
  h1result.textContent = " ";
  h2round.textContent = "Game over!";
  if (humanScore > computerScore) {
    h2winner.textContent = "You win!";
  } else if (humanScore < computerScore) {
    h2winner.textContent = "Computer wins";
  } else {
    h2winner.textContent = "It's a draw! no one wins";
  }
}
