const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverElement = document.getElementById('gameOver');
const finalScoreElement = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

const gridSize = 30;
const tileCountX = 20;
const tileCountY = 20;

let snake = [
    {x: 10, y: 10}
];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let gameRunning = true;

function randomFood() {
    food = {
        x: Math.floor(Math.random() * tileCountX),
        y: Math.floor(Math.random() * tileCountY)
    };
    
    // Проверяем, чтобы еда не появилась на змейке
    for (let segment of snake) {
        if (food.x === segment.x && food.y === segment.y) {
            randomFood();
            return;
        }
    }
}

function clearCanvas() {
    ctx.fillStyle = '#0a3d62'; // Игровое поле - темно-синий
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Рисуем сетку
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= tileCountX; i++) {
        ctx.beginPath();
        ctx.moveTo(i * gridSize, 0);
        ctx.lineTo(i * gridSize, canvas.height);
        ctx.stroke();
    }
    for (let i = 0; i <= tileCountY; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * gridSize);
        ctx.lineTo(canvas.width, i * gridSize);
        ctx.stroke();
    }
}

function drawSnake() {
    ctx.fillStyle = '#00ff88'; // Змейка - ярко-зеленая
    for (let segment of snake) {
        ctx.fillRect(segment.x * gridSize + 1, segment.y * gridSize + 1, 
                     gridSize - 2, gridSize - 2);
    }
    
    // Голова ярче
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(snake[0].x * gridSize + 1, snake[0].y * gridSize + 1, 
                 gridSize - 2, gridSize - 2);
}

function drawFood() {
    ctx.fillStyle = '#ff4444'; // Яблоко - красное
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2 - 3,
        0,
        2 * Math.PI
    );
    ctx.fill();
    
    // Отблеск на яблоке
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 3,
        food.y * gridSize + gridSize / 3,
        gridSize / 6,
        0,
        2 * Math.PI
    );
    ctx.fill();
}

function moveSnake() {
    if (!gameRunning) return;
    
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    
    // Проверка столкновения со стенами
    if (head.x < 0 || head.y < 0 || head.y >= tileCountY) {
        gameOver();
        return;
    }
    
    // Проверка столкновения с телом (кроме хвоста, т.к. он сдвинется)
    for (let i = 0; i < snake.length - 1; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }
    
    snake.unshift(head);
    
    // Проверка поедания еды
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        randomFood();
    } else {
        snake.pop();
    }
}

function gameOver() {
    gameRunning = false;
    finalScoreElement.textContent = score;
    gameOverElement.classList.remove('hidden');
}

function gameLoop() {
    clearCanvas();
    drawFood();
    moveSnake();
    drawSnake();
    
    setTimeout(gameLoop, 150);
}

// Управление клавишами
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;
    
    const LEFT = 37, UP = 38, RIGHT = 39, DOWN = 40;
    
    // Предотвращаем разворот в противоположную сторону
    if (e.keyCode === LEFT && dx !== 1) { 
        dx = -1; 
        dy = 0; 
    }
    else if (e.keyCode === UP && dy !== 1) { 
        dx = 0; 
        dy = -1; 
    }
    else if (e.keyCode === RIGHT && dx !== -1) { 
        dx = 1; 
        dy = 0; 
    }
    else if (e.keyCode === DOWN && dy !== -1) { 
        dx = 0; 
        dy = 1; 
    }
});
// Перезапуск
restartBtn.addEventListener('click', () => {
    snake = [{x: 10, y: 10}];
    dx = 0;
    dy = 0;
    score = 0;
    scoreElement.textContent = '0';
    gameRunning = true;
    gameOverElement.classList.add('hidden');
    randomFood();
});

// Старт игры
randomFood();
gameLoop();
