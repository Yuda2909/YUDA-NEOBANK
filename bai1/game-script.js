// Game Khủng Long - Pixel Art Version
class Game {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // Game state
        this.isRunning = false;
        this.gameOver = false;
        this.score = 0;
        this.level = 1;
        this.speedMultiplier = 1.0;
        this.frameCount = 0;
        
        // Dinosaur
        this.dinosaur = {
            x: 50,
            y: 0,
            width: 40,
            height: 50,
            velocityY: 0,
            jumping: false,
            gravity: 0.8,
            jumpPower: 18,
            groundY: this.canvas.height - 80
        };
        this.dinosaur.y = this.dinosaur.groundY;
        
        // Obstacles
        this.obstacles = [];
        this.nextObstacleX = 800;
        
        // Obstacle types
        this.obstacleTypes = [
            { type: 'tree', width: 25, height: 50 },
            { type: 'rock', width: 30, height: 20 }
        ];
        
        // Input handling
        this.keysPressed = {};
        this.setupEventListeners();
        
        // UI Elements
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        this.speedElement = document.getElementById('speed');
        this.statusElement = document.getElementById('gameStatus');
        
        // Game loop
        this.gameLoopId = null;
    }
    
    setupEventListeners() {
        // Simple global key tracking
        window.spacePressed = false;
        
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.key === ' ') {
                window.spacePressed = true;
                e.preventDefault();
            }
            if (e.key.toLowerCase() === 'w') {
                window.spacePressed = true;
                e.preventDefault();
            }
        }, false);
        
        document.addEventListener('keyup', (e) => {
            if (e.code === 'Space' || e.key === ' ') {
                window.spacePressed = false;
            }
            if (e.key.toLowerCase() === 'w') {
                window.spacePressed = false;
            }
        }, false);
    }
    
    start() {
        if (this.isRunning) {
            this.restart();
            return;
        }
        
        this.reset();
        this.isRunning = true;
        this.gameOver = false;
        this.updateUI();
        this.gameLoopId = setInterval(() => this.update(), 1000/60); // 60 FPS
        document.getElementById('startBtn').textContent = '🔄 Chơi Lại';
    }
    
    restart() {
        clearInterval(this.gameLoopId);
        this.reset();
        this.gameOver = false;
        this.isRunning = true;
        this.gameLoopId = setInterval(() => this.update(), 1000/60); // 60 FPS
        this.updateUI();
    }
    
    reset() {
        this.score = 0;
        this.level = 1;
        this.speedMultiplier = 1.0;
        this.frameCount = 0;
        this.obstacles = [];
        this.nextObstacleX = 800;
        this.dinosaur.velocityY = 0;
        this.dinosaur.jumping = false;
        this.dinosaur.y = this.dinosaur.groundY;
    }
    
    update() {
        if (this.gameOver) return;
        
        this.frameCount++;
        
        // Check for jump input during game
        if (this.isRunning && window.spacePressed && !this.dinosaur.jumping) {
            this.dinosaur.velocityY = -this.dinosaur.jumpPower;
            this.dinosaur.jumping = true;
        }
        
        // Update level and speed every 30 frames
        if (this.frameCount % 30 === 0) {
            this.level = Math.floor(this.score / 100) + 1;
            this.speedMultiplier = 1.0 + (this.level - 1) * 0.1;
        }
        
        // Update dinosaur
        this.updateDinosaur();
        
        // Update obstacles
        this.updateObstacles();
        
        // Check collisions
        this.checkCollisions();
        
        // Draw everything
        this.draw();
        
        this.updateUI();
    }
    
    updateDinosaur() {
        // Apply gravity
        if (this.dinosaur.y < this.dinosaur.groundY) {
            this.dinosaur.velocityY += this.dinosaur.gravity;
        } else {
            this.dinosaur.y = this.dinosaur.groundY;
            this.dinosaur.jumping = false;
            this.dinosaur.velocityY = 0;
        }
        
        this.dinosaur.y += this.dinosaur.velocityY;
        
        // Prevent going above canvas
        if (this.dinosaur.y < 0) {
            this.dinosaur.y = 0;
            this.dinosaur.velocityY = 0;
        }
    }
    
    updateObstacles() {
        const baseSpeed = 6;
        const speed = baseSpeed * this.speedMultiplier;
        
        // Move existing obstacles
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            this.obstacles[i].x -= speed;
            
            // Remove off-screen obstacles and add score
            if (this.obstacles[i].x + this.obstacles[i].width < 0) {
                this.obstacles.splice(i, 1);
                this.score += 10;
            }
        }
        
        // Add new obstacles
        if (this.nextObstacleX <= 0) {
            const obstacleType = this.obstacleTypes[
                Math.floor(Math.random() * this.obstacleTypes.length)
            ];
            
            this.obstacles.push({
                x: this.canvas.width,
                y: this.canvas.height - 80 - obstacleType.height,
                width: obstacleType.width,
                height: obstacleType.height,
                type: obstacleType.type
            });
            
            const baseGap = 180;
            this.nextObstacleX = baseGap / this.speedMultiplier;
        }
        
        this.nextObstacleX -= speed;
    }
    
    checkCollisions() {
        const dino = this.dinosaur;
        const dinoBox = {
            left: dino.x + 8,
            right: dino.x + dino.width - 8,
            top: dino.y + 8,
            bottom: dino.y + dino.height
        };
        
        for (let obstacle of this.obstacles) {
            const obsBox = {
                left: obstacle.x,
                right: obstacle.x + obstacle.width,
                top: obstacle.y,
                bottom: obstacle.y + obstacle.height
            };
            
            if (dinoBox.left < obsBox.right &&
                dinoBox.right > obsBox.left &&
                dinoBox.top < obsBox.bottom &&
                dinoBox.bottom > obsBox.top) {
                this.endGame();
                return;
            }
        }
    }
    
    endGame() {
        this.gameOver = true;
        clearInterval(this.gameLoopId);
        this.isRunning = false;
        
        this.statusElement.textContent = `💀 GAME OVER! Điểm: ${this.score} | Level: ${this.level}`;
        this.statusElement.className = 'game-status gameover';
        
        document.getElementById('startBtn').textContent = '▶️ Chơi Lại';
    }
    
    draw() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        const bgColor = isDarkMode ? '#000' : '#fff';
        const fgColor = isDarkMode ? '#fff' : '#000';
        
        // Clear canvas
        this.ctx.fillStyle = bgColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw ground line
        this.ctx.strokeStyle = fgColor;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.dinosaur.groundY);
        this.ctx.lineTo(this.canvas.width, this.dinosaur.groundY);
        this.ctx.stroke();
        
        // Draw dinosaur
        this.drawDinosaur(fgColor);
        
        // Draw obstacles
        this.drawObstacles(fgColor);
    }
    
    drawDinosaur(color) {
        const d = this.dinosaur;
        this.ctx.fillStyle = color;
        
        // Body (cute round shape)
        this.ctx.fillRect(d.x + 5, d.y + 18, 28, 22);
        
        // Head (bigger and rounder)
        this.ctx.fillRect(d.x + 28, d.y + 8, 14, 18);
        
        // Snout
        this.ctx.fillRect(d.x + 40, d.y + 13, 6, 8);
        
        // Eye (opposite color - cute)
        const eyeColor = document.body.classList.contains('dark-mode') ? '#000' : '#fff';
        this.ctx.fillStyle = eyeColor;
        this.ctx.fillRect(d.x + 32, d.y + 11, 4, 4);
        
        // Eye shine
        this.ctx.fillStyle = color;
        this.ctx.fillRect(d.x + 33, d.y + 12, 2, 2);
        
        // Ear
        this.ctx.fillStyle = color;
        this.ctx.fillRect(d.x + 38, d.y + 6, 4, 6);
        
        // Back leg
        this.ctx.fillRect(d.x + 8, d.y + 40, 6, 12);
        
        // Front leg
        this.ctx.fillRect(d.x + 23, d.y + 40, 6, 12);
        
        // Tail (cute wavy)
        this.ctx.fillRect(d.x + 2, d.y + 22, 6, 10);
    }
    
    drawObstacles(color) {
        this.ctx.fillStyle = color;
        
        for (let obstacle of this.obstacles) {
            if (obstacle.type === 'tree') {
                // Tree trunk
                this.ctx.fillRect(obstacle.x + 8, obstacle.y + 25, 9, 25);
                
                // Tree top (triangle)
                this.ctx.beginPath();
                this.ctx.moveTo(obstacle.x + 12, obstacle.y);
                this.ctx.lineTo(obstacle.x, obstacle.y + 25);
                this.ctx.lineTo(obstacle.x + 25, obstacle.y + 25);
                this.ctx.closePath();
                this.ctx.fill();
            } else if (obstacle.type === 'rock') {
                // Rock (simple square)
                this.ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            }
        }
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.levelElement.textContent = this.level;
        this.speedElement.textContent = this.speedMultiplier.toFixed(1) + 'x';
        
        if (this.isRunning && !this.gameOver) {
            this.statusElement.textContent = '▶️ ĐANG CHƠI - Nhấn SPACE để nhảy';
            this.statusElement.className = 'game-status playing';
        }
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    const game = new Game('gameCanvas');
    
    // Button controls
    document.getElementById('startBtn').addEventListener('click', () => game.start());
    
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    const gameContents = document.querySelectorAll('.game-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const gameType = button.dataset.game;
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            gameContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(gameType + '-game').classList.add('active');
            
            // Stop current game
            if (gameType === 'dino') {
                if (window.ballGameInstance) {
                    clearInterval(window.ballGameInstance.gameLoopId);
                    window.ballGameInstance.isRunning = false;
                }
                game.draw(); // Redraw dino game
            } else if (gameType === 'ball') {
                clearInterval(game.gameLoopId);
                game.isRunning = false;
                if (window.ballGameInstance) {
                    window.ballGameInstance.draw();
                }
            }
        });
    });
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Load theme preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '☀️';
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '☀️' : '🌙';
        game.draw(); // Redraw dino game
        if (window.ballGameInstance) {
            window.ballGameInstance.draw();
        }
    });
    
    // Draw initial state
    game.draw();
});
