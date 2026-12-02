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

function createButton(bttnElement, bttnName) {
  bttnElement.textContent = bttnName;
  bttnElement.style.color = "#666";
  bttnElement.style.fontSize = "20px";
  mainDiv.appendChild(bttnElement);
}

const rockButton = document.createElement("button");
createButton(rockButton, "ROCK");

const paperButton = document.createElement("button");
createButton(paperButton, "PAPER");

const scissorButton = document.createElement("button");
createButton(scissorButton, "SCISSORS");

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

function chooseWinner() {
  h1result.textContent = "";
  if (humanScore > computerScore) {
    h2winner.textContent = "You win! with first 5 points";
  } else if (humanScore < computerScore) {
    h2winner.textContent = "Computer wins with first 5 points";
  } else {
    h2winner.textContent = "It's a draw! no one wins";
  }
}
function disableAllBttns() {
  rockButton.disabled = true;
  paperButton.disabled = true;
  scissorButton.disabled = true;
}

function bttnEventListener(bttnType) {
  countClicks++;

  console.log("countClicks - " + countClicks);
  ul.appendChild(liYourChoice);
  liYourChoice.textContent = bttnType;
  const humanSelection = getHumanChoice();
  liYourChoice.textContent = "Your choice: " + humanSelection;
  ul.appendChild(liCompChoice);
  const compSelection = getComputerChoice();
  liCompChoice.textContent = "Computer choice: " + compSelection;
  playRound(humanSelection, compSelection);
  h2round.textContent = " round " + countClicks + " is complete.";
  if (humanScore === 5 || computerScore === 5) {
    chooseWinner();
    disableAllBttns();
  }
}

rockButton.addEventListener("click", () => {
  bttnEventListener("rock");
});

paperButton.addEventListener("click", () => {
  bttnEventListener("paper");
});

scissorButton.addEventListener("click", () => {
  bttnEventListener("scissors");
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
function showScores() {
  pScoresHuman.textContent = "Your score is: " + humanScore;
  pScoresComp.textContent = "Computer score is: " + computerScore;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === "paper" && computerChoice === "rock") {
    h1result.textContent = "You win! Paper beats Rock";
    humanScore++;
    showScores();
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    h1result.textContent = "You win! Rock beats Scissors";
    humanScore++;
    showScores();
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    h1result.textContent = " You win! Scissors beats Paper ";
    humanScore++;
    showScores();
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    h1result.textContent = "You lose! Paper beats Rock";
    computerScore++;
    showScores();
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    h1result.textContent = "You lose! Scissors beats Paper";
    computerScore++;
    showScores();
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    h1result.textContent = "You lose! Rock beats Scissors";
    computerScore++;
    showScores();
  } else {
    h1result.textContent = "Draw!";
    showScores();
  }
}
