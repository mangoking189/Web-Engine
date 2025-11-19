/**
 * Web Game Engine
 * A simple 2D game engine for the browser
 */

class GameEngine {
    constructor(canvasId, options = {}) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = options.width || this.canvas.width;
        this.height = options.height || this.canvas.height;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        this.gameObjects = [];
        this.isRunning = false;
        this.lastTime = 0;
        
        // Set up input handling
        this.keys = {};
        this.setupInputHandlers();
        
        // Default settings
        this.fps = options.fps || 60;
        this.frameInterval = 1000 / this.fps;
    }
    
    setupInputHandlers() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }
    
    addGameObject(gameObject) {
        this.gameObjects.push(gameObject);
        gameObject.engine = this;
    }
    
    removeGameObject(gameObject) {
        const index = this.gameObjects.indexOf(gameObject);
        if (index > -1) {
            this.gameObjects.splice(index, 1);
        }
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.lastTime = performance.now();
            this.gameLoop();
        }
    }
    
    stop() {
        this.isRunning = false;
    }
    
    gameLoop(currentTime = performance.now()) {
        if (!this.isRunning) return;
        
        const deltaTime = currentTime - this.lastTime;
        
        // Only update if enough time has passed for the desired frame rate
        if (deltaTime >= this.frameInterval) {
            // Clear the canvas
            this.ctx.clearRect(0, 0, this.width, this.height);
            
            // Update all game objects
            for (const gameObject of this.gameObjects) {
                if (gameObject.active) {
                    gameObject.update(deltaTime, this.keys);
                }
            }
            
            // Render all game objects
            for (const gameObject of this.gameObjects) {
                if (gameObject.active) {
                    gameObject.render(this.ctx);
                }
            }
            
            this.lastTime = currentTime - (deltaTime % this.frameInterval);
        }
        
        requestAnimationFrame((time) => this.gameLoop(time));
    }
    
    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }
}

// Base GameObject class
class GameObject {
    constructor(x = 0, y = 0, width = 50, height = 50) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.rotation = 0;
        this.visible = true;
        this.active = true;
        this.color = '#00ff00';
        this.velocityX = 0;
        this.velocityY = 0;
        this.engine = null;
    }
    
    update(deltaTime, keys) {
        // Update position based on velocity
        this.x += this.velocityX * (deltaTime / 16); // Normalize to 60fps
        this.y += this.velocityY * (deltaTime / 16);
    }
    
    render(ctx) {
        if (!this.visible) return;
        
        ctx.save();
        ctx.translate(this.x + this.width/2, this.y + this.height/2);
        ctx.rotate(this.rotation);
        
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width/2, -this.height/2, this.width, this.height);
        
        ctx.restore();
    }
    
    // Collision detection with another object
    collidesWith(other) {
        return this.x < other.x + other.width &&
               this.x + this.width > other.x &&
               this.y < other.y + other.height &&
               this.y + this.height > other.y;
    }
}

// Sprite class extending GameObject
class Sprite extends GameObject {
    constructor(x, y, width, height, imageUrl) {
        super(x, y, width, height);
        this.imageUrl = imageUrl;
        this.image = new Image();
        this.image.src = imageUrl;
        this.loaded = false;
        
        this.image.onload = () => {
            this.loaded = true;
        };
    }
    
    render(ctx) {
        if (!this.visible) return;
        
        if (this.loaded) {
            ctx.save();
            ctx.translate(this.x + this.width/2, this.y + this.height/2);
            ctx.rotate(this.rotation);
            
            ctx.drawImage(
                this.image, 
                -this.width/2, 
                -this.height/2, 
                this.width, 
                this.height
            );
            
            ctx.restore();
        } else {
            // Draw a placeholder rectangle while loading
            super.render(ctx);
        }
    }
}

// Text class for rendering text
class TextObject extends GameObject {
    constructor(x, y, text, fontSize = 16, color = '#ffffff') {
        super(x, y, 0, 0); // Width and height will be calculated based on text
        this.text = text;
        this.fontSize = fontSize;
        this.color = color;
        this.fontFamily = 'Arial';
    }
    
    render(ctx) {
        if (!this.visible) return;
        
        ctx.save();
        ctx.font = `${this.fontSize}px ${this.fontFamily}`;
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
    
    // Update width and height based on text content
    updateDimensions(ctx) {
        ctx.font = `${this.fontSize}px ${this.fontFamily}`;
        const metrics = ctx.measureText(this.text);
        this.width = metrics.width;
        this.height = this.fontSize;
    }
}

// Sound manager
class SoundManager {
    constructor() {
        this.sounds = {};
        this.enabled = true;
    }
    
    addSound(name, url) {
        this.sounds[name] = new Audio(url);
    }
    
    play(name) {
        if (this.enabled && this.sounds[name]) {
            // Create a new instance to allow overlapping sounds
            const sound = new Audio(this.sounds[name].src);
            sound.play();
            return sound;
        }
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GameEngine, GameObject, Sprite, TextObject, SoundManager };
}