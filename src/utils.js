/**
 * Utility functions for the Web Game Engine
 */

// Math utilities
class MathUtils {
    // Generate a random number between min and max (inclusive)
    static random(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    // Generate a random integer between min and max (inclusive)
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    // Clamp a value between min and max
    static clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
    
    // Calculate distance between two points
    static distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    // Check if two circles collide
    static circleCollision(x1, y1, r1, x2, y2, r2) {
        const distance = this.distance(x1, y1, x2, y2);
        return distance < r1 + r2;
    }
    
    // Linear interpolation
    static lerp(start, end, t) {
        return start + (end - start) * MathUtils.clamp(t, 0, 1);
    }
}

// Vector2D class
class Vector2D {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
    
    add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }
    
    subtract(v) {
        this.x -= v.x;
        this.y -= v.y;
        return this;
    }
    
    multiply(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }
    
    magnitude() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    
    normalize() {
        const mag = this.magnitude();
        if (mag === 0) return this;
        this.x /= mag;
        this.y /= mag;
        return this;
    }
    
    static fromAngle(angle, magnitude = 1) {
        return new Vector2D(
            Math.cos(angle) * magnitude,
            Math.sin(angle) * magnitude
        );
    }
    
    static distance(v1, v2) {
        const dx = v2.x - v1.x;
        const dy = v2.y - v1.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
}

// Animation class
class Animation {
    constructor(frames, frameDuration) {
        this.frames = frames;
        this.frameDuration = frameDuration;
        this.currentFrame = 0;
        this.elapsedTime = 0;
        this.isPlaying = true;
        this.loop = true;
    }
    
    update(deltaTime) {
        if (!this.isPlaying) return;
        
        this.elapsedTime += deltaTime;
        
        if (this.elapsedTime >= this.frameDuration) {
            this.currentFrame++;
            this.elapsedTime = 0;
            
            if (this.currentFrame >= this.frames.length) {
                if (this.loop) {
                    this.currentFrame = 0;
                } else {
                    this.currentFrame = this.frames.length - 1;
                    this.isPlaying = false;
                }
            }
        }
    }
    
    getCurrentFrame() {
        return this.frames[this.currentFrame];
    }
    
    reset() {
        this.currentFrame = 0;
        this.elapsedTime = 0;
    }
    
    play() {
        this.isPlaying = true;
    }
    
    pause() {
        this.isPlaying = false;
    }
    
    stop() {
        this.isPlaying = false;
        this.reset();
    }
}

// Particle system
class ParticleSystem {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.particles = [];
    }
    
    emit(color = '#FFFFFF', speed = 100, size = 5, lifetime = 1000) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = new Vector2D(
            Math.cos(angle) * speed,
            Math.sin(angle) * speed
        );
        
        this.particles.push({
            x: this.x,
            y: this.y,
            velocity: velocity,
            color: color,
            size: size,
            lifetime: lifetime,
            age: 0
        });
    }
    
    update(deltaTime) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.velocity.x * (deltaTime / 16);
            p.y += p.velocity.y * (deltaTime / 16);
            p.age += deltaTime;
            
            // Apply gravity
            p.velocity.y += 200 * (deltaTime / 16);
            
            if (p.age >= p.lifetime) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    render(ctx) {
        for (const p of this.particles) {
            const alpha = Math.max(0, 1 - (p.age / p.lifetime));
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MathUtils, Vector2D, Animation, ParticleSystem };
}