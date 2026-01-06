const cardsArray = [
  { name: 'dog', icon: '<i class="fa-solid fa-dog"></i>' },
  { name: 'hippo', icon: '<i class="fa-solid fa-hippo"></i>' },
  { name: 'fish', icon: '<i class="fa-solid fa-fish"></i>' },
  { name: 'cat', icon: '<i class="fa-solid fa-cat"></i>' },
  { name: 'spider', icon: '<i class="fa-solid fa-spider"></i>' },
  { name: 'frog', icon: '<i class="fa-solid fa-frog"></i>' },
  { name: 'dog', icon: '<i class="fa-solid fa-dog"></i>' },
  { name: 'hippo', icon: '<i class="fa-solid fa-hippo"></i>' },
  { name: 'fish', icon: '<i class="fa-solid fa-fish"></i>' },
  { name: 'cat', icon: '<i class="fa-solid fa-cat"></i>' },
  { name: 'spider', icon: '<i class="fa-solid fa-spider"></i>' },
  { name: 'frog', icon: '<i class="fa-solid fa-frog"></i>' }
];

let flippedCards = [];
let matchedPairs = 0;
let lockBoard = false;

const gameBoard = document.getElementById('gameBoard');

shuffleCards();
displayCards();

function shuffleCards() {
  for (let i = cardsArray.length - 1; i > 0; i--) {
    const randIndex = Math.floor(Math.random() * (i + 1));
    [cardsArray[i], cardsArray[randIndex]] = [cardsArray[randIndex], cardsArray[i]];
  }
}

function displayCards() {
  cardsArray.forEach((_, index) => {
    const card = document.createElement('div');
    card.setAttribute('id', index);
    card.classList.add('cardback', 'active');
    gameBoard.appendChild(card);
    card.addEventListener('click', flipCard);
  });
}

function flipCard() {
  if (lockBoard) return;
  if (!this.classList.contains('active')) return;
  if (flippedCards.includes(this)) return;

  const cardId = this.id;
  this.classList.remove('cardback');
  this.innerHTML = cardsArray[cardId].icon;
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    lockBoard = true;
    setTimeout(checkMatch, 800);
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const card1Id = card1.id;
  const card2Id = card2.id;

  if (cardsArray[card1Id].name === cardsArray[card2Id].name) {
    card1.classList.remove('active');
    card2.classList.remove('active');

    card1.style.border = 'none';
    card2.style.border = 'none';
    card1.style.backgroundColor = '#f5e8ba';
    card2.style.backgroundColor = '#f5e8ba';

    card1.innerHTML = '';
    card2.innerHTML = '';

    matchedPairs++;
    checkGameOver();
  } else {
    card1.innerHTML = '';
    card2.innerHTML = '';
    card1.classList.add('cardback');
    card2.classList.add('cardback');
  }

  flippedCards = [];
  lockBoard = false;
}

function checkGameOver() {
  if (matchedPairs === cardsArray.length / 2) {
    gameBoard.innerHTML = '🎉 You Won!';
    gameBoard.classList.remove('game');
    gameBoard.classList.add('won');
  }
}
