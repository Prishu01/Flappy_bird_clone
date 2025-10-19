// Grab canvas and set size
const gameCanvas = document.getElementById("gameCanvas");
const pen = gameCanvas.getContext("2d");

gameCanvas.width = 700; // Bigger canvas
gameCanvas.height = 500;

// Bird setup
let birdX = 100;
let birdY = 250;
let birdRadius = 30; // Larger bird
let birdSpeed = 0;

const gravity = 0.4;
const jumpForce = -8;
const dropBoost = 2;

let pipeList = [];
let frameCount = 0;
let score = 0;
let highScore = localStorage.getItem("flappyHighScore")
  ? parseInt(localStorage.getItem("flappyHighScore"))
  : 0;

let isPaused = false;
let isGameOver = false;
let gameStarted = false; 

// Bird image
const birdImg = new Image();
birdImg.src = "./bird.png";

// Restart everything
function restartGame() {
  birdX = 100;
  birdY = 250;
  birdSpeed = 0;
  pipeList = [];
  frameCount = 0;
  score = 0;
  isGameOver = false;
  isPaused = false;
}

// Create new pipe pair
function createPipe() {
  const gapHeight = 160;
  const topHeight =
    Math.random() * (gameCanvas.height - gapHeight - 100) + 50;
  pipeList.push({
    x: gameCanvas.width,
    top: topHeight,
    bottom: topHeight + gapHeight,
    width: 60,
  });
}

// Game logic update
function updateGame() {
  if (!gameStarted || isPaused || isGameOver) return;

  frameCount++;
  if (frameCount % 90 === 0) createPipe();

  birdSpeed += gravity;
  birdY += birdSpeed;

  pipeList.forEach((pipe) => (pipe.x -= 3));
  pipeList = pipeList.filter((pipe) => pipe.x + pipe.width > 0);

  // Collision and scoring
  pipeList.forEach((pipe) => {
    const hitPipe =
      birdX + birdRadius > pipe.x &&
      birdX - birdRadius < pipe.x + pipe.width &&
      (birdY - birdRadius < pipe.top || birdY + birdRadius > pipe.bottom);

    if (hitPipe) {
      isGameOver = true;
      if (score > highScore) {
        highScore = score;
        localStorage.setItem("flappyHighScore", highScore);
      }
    }

    // Increment score when bird passes a pipe
    if (pipe.x + pipe.width === birdX) {
      score++;
    }
  });

  // Hit floor or ceiling
  if (birdY + birdRadius > gameCanvas.height || birdY - birdRadius < 0) {
    isGameOver = true;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("flappyHighScore", highScore);
    }
  }
}

// Draw everything
function drawGame() {
  pen.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

  // Background
  pen.fillStyle = "#09daffff";
  pen.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

  // Bird
  if (birdImg.complete) {
    pen.drawImage(
      birdImg,
      birdX - birdRadius * 1.8,
      birdY - birdRadius * 1.8,
      birdRadius * 3.6,
      birdRadius * 3.6
    );
  } else {
    pen.beginPath();
    pen.arc(birdX, birdY, birdRadius, 0, Math.PI * 2);
    pen.fillStyle = "yellow";
    pen.fill();
  }

  // Pipes
  pen.fillStyle = "green";
  pipeList.forEach((pipe) => {
    pen.fillRect(pipe.x, 0, pipe.width, pipe.top);
    pen.fillRect(
      pipe.x,
      pipe.bottom,
      pipe.width,
      gameCanvas.height - pipe.bottom
    );
  });

  // Score & High Score
  pen.fillStyle = "#000";
  pen.font = "22px Arial";
  pen.fillText(`Score: ${score}`, 10, 30);
  pen.fillText(`High Score: ${highScore}`, 10, 60);

  // Game states
  if (!gameStarted) {
    pen.fillStyle = "#000";
    pen.font = "26px Arial";
    pen.fillText("Press Start to Play!", gameCanvas.width / 2 - 120, gameCanvas.height / 2);
  } else if (isPaused) {
    pen.fillStyle = "rgba(0,0,0,0.5)";
    pen.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    pen.fillStyle = "#fff";
    pen.fillText("Paused", gameCanvas.width / 2 - 35, gameCanvas.height / 2);
  } else if (isGameOver) {
    pen.fillStyle = "rgba(0,0,0,0.5)";
    pen.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    pen.fillStyle = "#fff";
    pen.font = "26px Arial";
    pen.fillText("Game Over", gameCanvas.width / 2 - 70, gameCanvas.height / 2 - 10);
    pen.font = "20px Arial";
    pen.fillText("Press R to Restart", gameCanvas.width / 2 - 90, gameCanvas.height / 2 + 30);
  }
}

// Game loop
function gameLoop() {
  updateGame();
  drawGame();
  requestAnimationFrame(gameLoop);
}
gameLoop();

// Keyboard controls
document.addEventListener("keydown", (e) => {
  if (!gameStarted && e.code === "Space") {
    restartGame();
    gameStarted = true;
    document.getElementById("startBtn").style.display = "none"; // Hide start button
  }
  if (["Space", "ArrowUp", "KeyW"].includes(e.code)) birdSpeed = jumpForce;
  if (["ArrowDown", "KeyS"].includes(e.code)) birdSpeed += dropBoost;
  if (e.code === "KeyP") isPaused = !isPaused;
  if (e.code === "KeyR") {
    restartGame();
    gameStarted = true;
  }
});

// Button controls
document.getElementById("startBtn").onclick = () => {
  restartGame();
  gameStarted = true;
  document.getElementById("startBtn").style.display = "none"; // Hide button after start
};

document.getElementById("flapBtn").onclick = () => (birdSpeed = jumpForce);
document.getElementById("dropBtn").onclick = () => (birdSpeed += dropBoost);
document.getElementById("pauseBtn").onclick = () => (isPaused = !isPaused);
document.getElementById("restartBtn").onclick = () => {
  restartGame();
  gameStarted = true;
};
