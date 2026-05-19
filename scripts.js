// Selecionar todas as celulas
const cellElements = document.querySelectorAll("[data-cell]");
const board = document.querySelector("[data-board");
const winningMessage = document.querySelector("[data-winning-message]");
const winningMessageTextElement = document.querySelector(
  "[data-winning-message-text]",
);
const restartButton = document.querySelector("[data-restart-button]");

let isCircleTurn;

// Combinações de vitórias
const winningCombinations = [
  // Horizontal
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Vertical
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Diagonal
  [0, 4, 8],
  [2, 4, 6],
];

const startGame = () => {
  isCircleTurn = false;

  for (const cell of cellElements) {
    // Removendo classes adicionadas do ultimo jogo
    cell.classList.remove("circle");
    cell.classList.remove("x");

    cell.removeEventListener("click", handleClick);
    cell.addEventListener("click", handleClick, { once: true }); // once -> evento de click unico
  }

  setBoardHoverClass();

  // Removendo tela de Winner
  winningMessage.classList.remove("show-winning-message");
};

const endGame = (isDraw) => {
  if (isDraw) {
    winningMessageTextElement.innerText = "Empate!";
  } else {
    winningMessageTextElement.innerText = isCircleTurn
      ? "O Venceu!"
      : "X Venceu!";
  }

  winningMessage.classList.add("show-winning-message");
};

// Verifica se o jogador atual ganhou
const checkForWin = (currentPlayer) => {
  // some verifica se há pelo menos uma ocorrência
  return winningCombinations.some((combination) => {
    // Para cada combinação, usar every para verificar se todas as celulas dessa combinação estão ocupadas pelo jogador atual
    return combination.every((index) => {
      return cellElements[index].classList.contains(currentPlayer);
    });
  });
};

const checkForDraw = () => {
  // Checando se todas as celulas possuem classe x ou circle
  return [...cellElements].every((cell) => {
    return cell.classList.contains("x") || cell.classList.contains("circle");
  });
};

const placeMark = (cell, classToAdd) => {
  cell.classList.add(classToAdd);
};

const setBoardHoverClass = () => {
  board.classList.remove("circle");
  board.classList.remove("x");

  if (isCircleTurn) {
    board.classList.add("circle");
  } else {
    board.classList.add("x");
  }
};

const swapTurns = () => {
  isCircleTurn = !isCircleTurn;
  setBoardHoverClass();
};

const handleClick = (e) => {
  // Colocar a marca (X ou O)
  const cell = e.target;
  const classToAdd = isCircleTurn ? "circle" : "x";

  placeMark(cell, classToAdd);

  const isWin = checkForWin(classToAdd); // Checar por vitória
  const isDraw = checkForDraw(); // Checar por empate

  if (isWin) {
    endGame(false);
  } else if (isDraw) {
    endGame(true);
  } else {
    swapTurns(); // Mudar símbolo
  }
};

startGame();
restartButton.addEventListener("click", startGame);
