const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Exemplo simples: uma bola que se move
let x = 50;
let y = 50;
let vx = 2;
let vy = 2;

function gameLoop() {
  ctx.fillStyle = '#a8d0a8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'red';
  ctx.beginPath();
  ctx.arc(x, y, 20, 0, Math.PI * 2);
  ctx.fill();

  x += vx;
  y += vy;

  // colisão com as bordas
  if (x + 20 > canvas.width || x - 20 < 0) vx = -vx;
  if (y + 20 > canvas.height || y - 20 < 0) vy = -vy;

  requestAnimationFrame(gameLoop);
}

gameLoop();
