

let myScore =  JSON.parse(localStorage.getItem('score')) ||{
  win: 0,
  lost: 0,
  tie: 0
};
function saveScore() {
  localStorage.setItem('score', JSON.stringify(myScore));
}

function resetScore(){
  localStorage.removeItem('score');
  myScore = {
    win: 0,
    lost: 0,
    tie: 0,
  };
  document.querySelector('#user-move').innerText = '';
  document.querySelector('#comp-move').innerText = '';
  document.querySelector('#result').innerText = '';
  document.querySelector('#score').innerText = displayScore();
}

function displayScore() {
  return `Win: ${myScore.win}, Lost: ${myScore.lost}, Tie: ${myScore.tie}`;
}


function computerChoice() {
  let random = Math.random() * 3;
  if (random < 1) return 'Bat';
  if (random < 2) return 'Ball';
  return 'Stump';
}

function gameResult(userChoice, compChoice) {
  if (userChoice === compChoice) {
    myScore.tie++;
    return "It's a Draw 🤝";
  }

  if (
    (userChoice === 'Bat' && compChoice === 'Ball') ||
    (userChoice === 'Ball' && compChoice === 'Stump') ||
    (userChoice === 'Stump' && compChoice === 'Bat')
  ) {
    myScore.win++;
    return 'Congratulations! You Won 🎉!';
  }

  myScore.lost++;
  return 'Sorry! You Lose 😢';
}

function cricketGame(userChoice) {
  const comp = computerChoice();
  const result = gameResult(userChoice, comp);
  document.querySelector('#user-move').innerText= `You chose: ${userChoice}`;
  document.querySelector('#comp-move').innerText=`Computer chose: ${comp}`;
  document.querySelector('#result').innerText=`${result}`;
  document.querySelector('#score').innerText=`${displayScore()}`;
  saveScore();
}

