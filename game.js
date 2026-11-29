const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('scoreDisplay');
const rankEl = document.getElementById('rankDisplay');

// Car object
let car = {
    x: 100,
    y: 300,
    width: 60,
    height: 30,
    vy: 0,
    gravity: 0.6,
    jumpPower: -12,
    grounded: true
};

let score = 0;
let gameOver = false;

// Ground level (canvas ke andar)
const groundY = 350;

// Input handle karein (Space ya Click se jump)
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && car.grounded && !gameOver) {
        car.vy = car.jumpPower;
        car.grounded = false;
    }
});

canvas.addEventListener('click', () => {
    if (car.grounded && !gameOver) {
        car.vy = car.jumpPower;
        car.grounded = false;
    }
});

// Car draw karein (simple rectangle + wheels)
function drawCar() {
    ctx.fillStyle = '#e94560';
    ctx.fillRect(car.x, car.y, car.width, car.height);
    
    // Wheels
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(car.x + 15, car.y + car.height, 8, 0, Math.PI * 2);
    ctx.arc(car.x + car.width - 15, car.y + car.height, 8, 0, Math.PI * 2);
    ctx.fill();
}

// Update loop
function update() {
    if (gameOver) return;

    // Gravity apply karein
    car.vy += car.gravity;
    car.y += car.vy;

    // Ground collision
    if (car.y >= groundY) {
        car.y = groundY;
        car.vy = 0;
        car.grounded = true;

        // Score badhayein jab car ground par wapas aaye (ek successful jump)
        score += 10;
        updateUI();
    }

    // Simple rank system
    if (score >= 500) rankEl.textContent = 'Rank: BADSHAH 👑';
    else if (score >= 200) rankEl.textContent = 'Rank: Stuntman';
    else rankEl.textContent = 'Rank: Beginner';
}

function updateUI() {
    scoreEl.textContent = `Score: ${score}`;
}

// Draw loop
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Ground line
    ctx.strokeStyle = '#533483';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, groundY + car.height);
    ctx.lineTo(canvas.width, groundY + car.height);
    ctx.stroke();

    drawCar();

    if (gameOver) {
        ctx.fillStyle = 'red';
        ctx.font = '40px Arial';
        ctx.fillText('GAME OVER', 250, 180);
    }
}

// Main loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();