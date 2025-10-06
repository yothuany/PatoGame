// Cria as constantes
const duck = document.getElementById("duck");
const gameArea = document.getElementById("game-area");
const timerEl = document.getElementById("timer");

// Sons
const quackSound = new Audio("quack.mp3"); 
const explosionSound = new Audio("explosion.mp3"); 
const screamSound = new Audio("scream.quack.mp3"); 
// Ajusta volume do som 
quackSound.volume = 0.5; 
explosionSound.volume = 0.6; 
screamSound.volume = 0.6; 

let gameTime = 30; // Tempo de jogo em segundos
let duckSpeed = 10; // Velocidade do pato em pixels
let timerInterval; // Para reiniciar o temporizador

// Posiciona o pato aleatoriamente na tela
// Chamado quando inicia o jogo, e quando o pato teletransporta
function randomPosition() {
  // Calcula posições aleatórias dentro da área visível
  const x = Math.random() * (window.innerWidth - duck.offsetWidth);
  const y = Math.random() * (window.innerHeight - duck.offsetHeight);
  duck.style.left = `${x}px`;
  duck.style.top = `${y}px`;
}

// Função que cria a fumaça
function smokeEffect(x, y) {
  // Cria a div, e seta a classe de fumaça nela
  const smoke = document.createElement("div");
  smoke.className = "smoke";
  smoke.style.left = `${x}px`;
  smoke.style.top = `${y}px`;
  gameArea.appendChild(smoke);
  // Remove a fumaça depois de 0.5 segundos
  setTimeout(() => smoke.remove(), 500);
}

// Movimento do pato fugindo do mouse
document.addEventListener("mousemove", (e) => {
  // Calcula a distância do mouse ao pato
  const duckRect = duck.getBoundingClientRect();
  const dx = e.clientX - (duckRect.left + duckRect.width / 2);
  const dy = e.clientY - (duckRect.top + duckRect.height / 2);
  // Distância entre dois pontos
  const distance = Math.hypot(dx, dy);

  if (distance < 150) {
    // se o mouse chegar perto
    // Calcula o ângulo entre o pato e mouse para fugir na direção oposta
    const angle = Math.atan2(dy, dx);
    let newX = duckRect.left - Math.cos(angle) * duckSpeed * 0.05;
    let newY = duckRect.top - Math.sin(angle) * duckSpeed * 0.05;

    // Se encurralado perto da borda, faz efeito de fumaça e teletransporte
    if (
      newX < 0 ||
      newX > window.innerWidth - duck.offsetWidth ||
      newY < 0 ||
      newY > window.innerHeight - duck.offsetHeight
    ) {
      smokeEffect(duckRect.left, duckRect.top);
     // TOQUE DO SOM QUACK AO TELETRANSPORTAR
      quackSound.currentTime = 0; // Reinicia o som do começo
      quackSound.play(); // Toca som do pato
      randomPosition();
    } else {
      duck.style.left = `${newX}px`;
      duck.style.top = `${newY}px`;
    }
  }
});

// Inicializa o pato
randomPosition();

// Temporizador de 30 segundos
function startTimer() {
  gameTime = 30;
  timerEl.textContent = `${gameTime}s`;
  timerInterval = setInterval(() => {
    gameTime--;
    timerEl.textContent = `${gameTime}s`;
    if (gameTime <= 0) {
      clearInterval(timerInterval);
      if (confirm("Tempo esgotado! O pato escapou! Deseja recomeçar?")) {
        resetGame();
      }
    }
  }, 1000);
}

// Reinicia o jogo
function resetGame() {
  randomPosition();
  startTimer();
}

// Clique no pato
duck.addEventListener("click", () => {
  clearInterval(timerInterval);

  // Pega a posição atual do pato
  const duckRect = duck.getBoundingClientRect();

  // Cria a imagem da explosão
  const explosion = document.createElement("img");
  explosion.src = "explosion.png";
  explosion.className = "explosion";
  explosion.style.left = `${duckRect.left}px`;
  explosion.style.top = `${duckRect.top}px`;

  // Remove o pato momentaneamente
  duck.style.display = "none";

  // Adiciona explosão na tela
  gameArea.appendChild(explosion);

  // treme a tela
  document.body.classList.add("shake");
  setTimeout(() => document.body.classList.remove("shake"), 300);

  // Toca os sons simultaneamente (scream. quack e explosion)
  explosionSound.currentTime = 0;
  screamSound.currentTime = 0;
  explosionSound.play();
  screamSound.play();

   setTimeout(() => {
    explosion.remove();
    alert("💥 Parabéns! Você clicou no pato!"); // Remove a imagem da explosão após 1s
    duck.style.display = "block"; // Mostra o pato novamente
    resetGame();
  }, 1000);
});

startTimer();
