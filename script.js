let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissors = document.querySelector(".scissors");
let p = document.querySelector(".para");
let result = document.querySelector(".result");
let ys = document.querySelector(".ys");
let cs = document.querySelector(".cs");

rock.addEventListener("click", () => {
  game(0);
});
paper.addEventListener("click", () => {
  game(1);
});
scissors.addEventListener("click", () => {
  game(2);
});
let userScore = 0;
let compScore = 0;

ys.innerText = `${userScore}`;
cs.innerText = `${compScore}`;

function game(userChoice) {
  let compchoice = randomgen();
  if (userChoice === 0) {
    if (compchoice === 0) {
      p.innerText = "Computer chose rock its a draw";
      result.style.backgroundColor = "purple";
    } else if (compchoice === 1) {
      p.innerText = "Computer chose paper you loose";
      result.style.backgroundColor = "red";
      compScore++;
    } else {
      p.innerText = "Computer chose scissors you win";
      result.style.backgroundColor = "green";
      userScore++;
    }
  }

  if (userChoice === 1) {
    if (compchoice === 1) {
      p.innerText = "Computer chose paper its a draw";
      result.style.backgroundColor = "purple";
    } else if (compchoice === 2) {
      p.innerText = "Computer chose scissors you loose";
      result.style.backgroundColor = "red";
      compScore++;
    } else {
      p.innerText = "Computer chose rock you win";
      result.style.backgroundColor = "green";
      userScore++;
    }
  }

  if (userChoice === 2) {
    if (compchoice === 2) {
      p.innerText = "Computer chose scissors its a draw";
      result.style.backgroundColor = "purple";
    } else if (compchoice === 0) {
      p.innerText = "Computer chose rock you loose";
      result.style.backgroundColor = "red";
      compScore++;
    } else {
      p.innerText = "Computer chose paper you win";
      result.style.backgroundColor = "green";
      userScore++;
    }
  }
  ys.innerText = userScore;
  cs.innerText = compScore;
}

function randomgen() {
  let random = Math.floor(Math.random() * 3);
  return random;
  //   let compchoice;
  //   if (random === 0) {
  //     compchoice = "rock";
  //   } else if (random === 1) {
  //     compchoice = "paper";
  //   } else {
  //     compchoice = "scissor";
  //   }
}
