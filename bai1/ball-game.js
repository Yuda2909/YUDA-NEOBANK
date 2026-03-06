// Game Đá Bóng - Ball Breaker Game
class BallGame {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // Game state
        this.isRunning = false;
        this.gameOver = false;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.ballLaunched = false;
        
        // Paddle
        this.paddle = {
            x: this.canvas.width / 2 - 50,
            y: this.canvas.height - 30,
            width: 100,
            height: 15,
            speed: 8
        };
        
        // Ball
        this.ball = {
            x: this.paddle.x + this.paddle.width / 2,
            y: this.paddle.y - 15,
            radius: 7,
            velocityX: 0,
            velocityY: 0,
            speed: 5
        };
        
        // Bricks
        this.bricks = [];
        this.createBricks();
        
        // Input
        window.leftPressed = false;
        window.rightPressed = false;
        this.setupEventListeners();
        
        // UI Elements
        this.scoreElement = document.getElementById('ballScore');
        this.livesElement = document.getElementById('ballLives');
        this.levelElement = document.getElementById('ballLevel');
        this.statusElement = document.getElementById('ballStatus');
        
        // Game loop
        this.gameLoopId = null;
    }
    
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') window.leftPressed = true;
            if (e.key === 'ArrowRight') window.rightPressed = true;
            if ((e.key === ' ' || e.code === 'Space') && !this.ballLaunched && this.isRunning) {
                this.launchBall();
                e.preventDefault();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowLeft') window.leftPressed = false;
            if (e.key === 'ArrowRight') window.rightPressed = false;
        });
    }
    
    createBricks() {
        this.bricks = [];
        const brickWidth = 60;
        const brickHeight = 15;
        const padding = 10;
        const rows = 4;
        const cols = 10;
        
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = c * (brickWidth + padding) + padding;
                const y = r * (brickHeight + padding) + padding + 30;
                this.bricks.push({
                    x: x,
                    y: y,
                    width: brickWidth,
                    height: brickHeight,
                    active: true,
                    color: this.getBrickColor(r)
                });
            }
        }
    }
    
    getBrickColor(row) {
        const colors = ['#FF6B6B', '#FFA07A', '#FFD700', '#4ECDC4'];
        return colors[row % colors.length];
    }
    
    launchBall() {
        this.ballLaunched = true;
        const angle = (Math.random() - 0.5) * Math.PI / 3;
        this.ball.velocityX = Math.sin(angle) * this.ball.speed;
        this.ball.velocityY = -Math.cos(angle) * this.ball.speed;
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
        document.getElementById('ballStartBtn').textContent = '🔄 Chơi Lại';
    }
    
    restart() {
        clearInterval(this.gameLoopId);
        this.reset();
        this.gameOver = false;
        this.isRunning = true;
        this.gameLoopId = setInterval(() => this.update(), 1000/60);
        this.updateUI();
    }
    
    reset() {
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.ballLaunched = false;
        this.createBricks();
        
        this.paddle.x = this.canvas.width / 2 - 50;
        this.ball.x = this.paddle.x + this.paddle.width / 2;
        this.ball.y = this.paddle.y - 15;
        this.ball.velocityX = 0;
        this.ball.velocityY = 0;
    }
    
    update() {
        if (this.gameOver) return;
        
        // Update paddle
        if (window.leftPressed && this.paddle.x > 0) {
            this.paddle.x -= this.paddle.speed;
        }
        if (window.rightPressed && this.paddle.x + this.paddle.width < this.canvas.width) {
            this.paddle.x += this.paddle.speed;
        }
        
        // Update ball
        if (this.ballLaunched) {
            this.ball.x += this.ball.velocityX;
            this.ball.y += this.ball.velocityY;
            
            // Ball boundaries (left and right)
            if (this.ball.x - this.ball.radius < 0 || this.ball.x + this.ball.radius > this.canvas.width) {
                this.ball.velocityX *= -1;
                this.ball.x = Math.max(this.ball.radius, Math.min(this.canvas.width - this.ball.radius, this.ball.x));
            }
            
            // Ball top boundary
            if (this.ball.y - this.ball.radius < 0) {
                this.ball.velocityY *= -1;
            }
            
            // Ball bottom - lose life
            if (this.ball.y - this.ball.radius > this.canvas.height) {
                this.lives--;
                if (this.lives <= 0) {
                    this.endGame();
                } else {
                    this.resetBall();
                }
            }
        } else {
            // Ball stuck to paddle
            this.ball.x = this.paddle.x + this.paddle.width / 2;
        }
        
        // Collision with paddle
        this.checkPaddleCollision();
        
        // Collision with bricks
        this.checkBrickCollisions();
        
        // Check win condition
        if (this.bricks.every(brick => !brick.active)) {
            this.nextLevel();
        }
        
        // Draw everything
        this.draw();
        
        this.updateUI();
    }
    
    resetBall() {
        this.ballLaunched = false;
        this.ball.x = this.paddle.x + this.paddle.width / 2;
        this.ball.y = this.paddle.y - 15;
        this.ball.velocityX = 0;
        this.ball.velocityY = 0;
    }
    
    checkPaddleCollision() {
        if (this.ballLaunched &&
            this.ball.y + this.ball.radius > this.paddle.y &&
            this.ball.y - this.ball.radius < this.paddle.y + this.paddle.height &&
            this.ball.x > this.paddle.x &&
            this.ball.x < this.paddle.x + this.paddle.width) {
            
            this.ball.velocityY = -Math.abs(this.ball.velocityY);
            
            // Add spin based on where ball hits paddle
            const hitPos = (this.ball.x - this.paddle.x) / this.paddle.width;
            this.ball.velocityX = (hitPos - 0.5) * 8;
            
            this.ball.y = this.paddle.y - this.ball.radius;
        }
    }
    
    checkBrickCollisions() {
        for (let brick of this.bricks) {
            if (!brick.active) continue;
            
            if (this.ball.x > brick.x &&
                this.ball.x < brick.x + brick.width &&
                this.ball.y > brick.y &&
                this.ball.y < brick.y + brick.height) {
                
                brick.active = false;
                this.score += 10;
                
                // Simple bounce
                if (this.ball.y < brick.y + brick.height / 2) {
                    this.ball.velocityY = -Math.abs(this.ball.velocityY);
                } else {
                    this.ball.velocityY = Math.abs(this.ball.velocityY);
                }
            }
        }
    }
    
    nextLevel() {
        this.level++;
        this.ball.speed += 0.5;
        this.resetBall();
        this.createBricks();
    }
    
    endGame() {
        this.gameOver = true;
        clearInterval(this.gameLoopId);
        this.isRunning = false;
        
        this.statusElement.textContent = `💀 GAME OVER! Điểm: ${this.score} | Level: ${this.level}`;
        this.statusElement.className = 'game-status gameover';
        
        document.getElementById('ballStartBtn').textContent = '▶️ Chơi Lại';
    }
    
    draw() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        const bgColor = isDarkMode ? '#000' : '#fff';
        const fgColor = isDarkMode ? '#fff' : '#000';
        
        // Clear canvas
        this.ctx.fillStyle = bgColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw bricks
        for (let brick of this.bricks) {
            if (brick.active) {
                this.ctx.fillStyle = brick.color;
                this.ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
                this.ctx.strokeStyle = fgColor;
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);
            }
        }
        
        // Draw paddle
        this.ctx.fillStyle = fgColor;
        this.ctx.fillRect(this.paddle.x, this.paddle.y, this.paddle.width, this.paddle.height);
        
        // Draw ball
        this.ctx.fillStyle = fgColor;
        this.ctx.beginPath();
        this.ctx.arc(this.ball.x, this.ball.y, this.ball.radius, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.livesElement.textContent = this.lives;
        this.levelElement.textContent = this.level;
        
        if (this.isRunning && !this.gameOver) {
            if (this.ballLaunched) {
                this.statusElement.textContent = '▶️ ĐANG CHƠI - ← → để di chuyển';
            } else {
                this.statusElement.textContent = '⏳ Nhấn SPACE để phát bóng!';
            }
            this.statusElement.className = 'game-status playing';
        }
    }
}

// Initialize ball game when page loads
document.addEventListener('DOMContentLoaded', function() {
    const ballGame = new BallGame('ballCanvas');
    
    document.getElementById('ballStartBtn').addEventListener('click', () => ballGame.start());
    
    // Store game instance globally for tab switching
    window.ballGameInstance = ballGame;
});
