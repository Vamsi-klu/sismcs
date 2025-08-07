/**
 * Optimized Starfield Engine
 * High-performance particle system with advanced mouse interactions
 */

class Star {
    constructor(canvasWidth, canvasHeight) {
        this.reset(canvasWidth, canvasHeight);
        this.prevX = this.x;
        this.prevY = this.y;
        this.brightness = Math.random() * 0.8 + 0.2;
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
    }

    reset(canvasWidth, canvasHeight) {
        this.x = (Math.random() - 0.5) * canvasWidth * 2;
        this.y = (Math.random() - 0.5) * canvasHeight * 2;
        this.z = Math.random() * canvasWidth + 1;
        this.prevZ = this.z;
    }

    update(speed, mouseInfluence, canvasWidth, canvasHeight, deltaTime) {
        this.prevX = this.x / this.prevZ;
        this.prevY = this.y / this.prevZ;
        this.prevZ = this.z;

        this.z -= speed * deltaTime * 60; // Normalize for 60fps

        if (this.z <= 1) {
            this.reset(canvasWidth, canvasHeight);
        }

        // Mouse influence with smooth falloff
        const screenX = (this.x / this.z) * canvasWidth / 2 + canvasWidth / 2;
        const screenY = (this.y / this.z) * canvasHeight / 2 + canvasHeight / 2;
        
        const mouseDistance = Math.sqrt(
            Math.pow(mouseInfluence.x - screenX, 2) + 
            Math.pow(mouseInfluence.y - screenY, 2)
        );
        
        const maxInfluenceDistance = Math.min(canvasWidth, canvasHeight) * 0.3;
        const influenceStrength = Math.max(0, 1 - (mouseDistance / maxInfluenceDistance));
        
        if (influenceStrength > 0) {
            const pushForce = influenceStrength * mouseInfluence.strength * deltaTime;
            const angle = Math.atan2(screenY - mouseInfluence.y, screenX - mouseInfluence.x);
            this.x += Math.cos(angle) * pushForce;
            this.y += Math.sin(angle) * pushForce;
        }

        // Update twinkle
        this.twinklePhase += this.twinkleSpeed * deltaTime * 60;
    }

    render(ctx, canvasWidth, canvasHeight, showTrails = true, calmingMode = false) {
        const screenX = (this.x / this.z) * canvasWidth / 2 + canvasWidth / 2;
        const screenY = (this.y / this.z) * canvasHeight / 2 + canvasHeight / 2;

        if (screenX < -50 || screenX > canvasWidth + 50 || 
            screenY < -50 || screenY > canvasHeight + 50) {
            return;
        }

        const size = Math.max(0, (1 - this.z / canvasWidth) * 4);
        const twinkleBrightness = calmingMode ? 
            0.6 + 0.4 * Math.sin(this.twinklePhase) : 1;
        
        const alpha = this.brightness * twinkleBrightness * (1 - this.z / canvasWidth);

        if (calmingMode) {
            // Soft, calming colors
            const hue = (this.z / canvasWidth * 60 + 200) % 360;
            ctx.fillStyle = `hsla(${hue}, 70%, 80%, ${alpha * 0.8})`;
        } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        }

        // Draw star
        ctx.beginPath();
        ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
        ctx.fill();

        // Draw trail if enabled
        if (showTrails && this.prevZ > 1) {
            const prevScreenX = (this.prevX) * canvasWidth / 2 + canvasWidth / 2;
            const prevScreenY = (this.prevY) * canvasHeight / 2 + canvasHeight / 2;
            
            const gradient = ctx.createLinearGradient(prevScreenX, prevScreenY, screenX, screenY);
            gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
            gradient.addColorStop(1, `rgba(255, 255, 255, ${alpha * 0.5})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = size * 0.5;
            ctx.beginPath();
            ctx.moveTo(prevScreenX, prevScreenY);
            ctx.lineTo(screenX, screenY);
            ctx.stroke();
        }
    }
}

class StarfieldEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.numStars = 1000;
        this.speed = 5;
        this.showTrails = true;
        this.calmingMode = false;
        
        // Mouse interaction
        this.mouseInfluence = {
            x: 0,
            y: 0,
            strength: 50,
            smoothX: 0,
            smoothY: 0,
            smoothFactor: 0.1
        };

        // Performance tracking
        this.fps = 60;
        this.lastTime = 0;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;

        // Resize handling
        this.resizeCanvas();
        this.initializeStars();

        // Event listeners
        this.setupEventListeners();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initializeStars() {
        this.stars = [];
        for (let i = 0; i < this.numStars; i++) {
            this.stars.push(new Star(this.canvas.width, this.canvas.height));
        }
    }

    setupEventListeners() {
        // Mouse movement with smooth interpolation
        this.canvas.addEventListener('mousemove', (e) => {
            this.mouseInfluence.x = e.clientX;
            this.mouseInfluence.y = e.clientY;
        });

        // Touch support
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches.length > 0) {
                this.mouseInfluence.x = e.touches[0].clientX;
                this.mouseInfluence.y = e.touches[0].clientY;
            }
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.initializeStars();
        });

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            switch (e.code) {
                case 'KeyT':
                    this.toggleTrails();
                    break;
                case 'KeyC':
                    this.toggleCalmingMode();
                    break;
                case 'KeyR':
                    this.resetStarfield();
                    break;
            }
        });
    }

    updateMouseInfluence(deltaTime) {
        // Smooth mouse movement
        this.mouseInfluence.smoothX += 
            (this.mouseInfluence.x - this.mouseInfluence.smoothX) * 
            this.mouseInfluence.smoothFactor * deltaTime * 60;
        
        this.mouseInfluence.smoothY += 
            (this.mouseInfluence.y - this.mouseInfluence.smoothY) * 
            this.mouseInfluence.smoothFactor * deltaTime * 60;

        // Dynamic speed based on mouse position
        const mouseSpeedFactor = Math.sqrt(
            Math.pow(this.mouseInfluence.x - this.canvas.width / 2, 2) +
            Math.pow(this.mouseInfluence.y - this.canvas.height / 2, 2)
        ) / (Math.min(this.canvas.width, this.canvas.height) / 2);

        this.speed = 2 + mouseSpeedFactor * 8;
    }

    update(deltaTime) {
        this.updateMouseInfluence(deltaTime);
        
        // Update all stars
        for (let i = 0; i < this.stars.length; i++) {
            this.stars[i].update(
                this.speed, 
                this.mouseInfluence, 
                this.canvas.width, 
                this.canvas.height,
                deltaTime
            );
        }
    }

    render() {
        // Clear canvas with fade effect for calming mode
        if (this.calmingMode) {
            this.ctx.fillStyle = 'rgba(5, 5, 20, 0.1)';
        } else {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        }
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Render all stars
        for (let i = 0; i < this.stars.length; i++) {
            this.stars[i].render(
                this.ctx, 
                this.canvas.width, 
                this.canvas.height, 
                this.showTrails,
                this.calmingMode
            );
        }
    }

    animate(currentTime) {
        const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.1);
        this.lastTime = currentTime;

        this.update(deltaTime);
        this.render();

        // Update FPS
        this.frameCount++;
        if (currentTime - this.lastFpsUpdate > 1000) {
            this.fps = Math.round(this.frameCount * 1000 / (currentTime - this.lastFpsUpdate));
            this.frameCount = 0;
            this.lastFpsUpdate = currentTime;
        }

        requestAnimationFrame((time) => this.animate(time));
    }

    // Public methods
    setStarCount(count) {
        this.numStars = Math.max(10, Math.min(2000, count));
        this.initializeStars();
    }

    toggleTrails() {
        this.showTrails = !this.showTrails;
    }

    toggleCalmingMode() {
        this.calmingMode = !this.calmingMode;
    }

    resetStarfield() {
        this.initializeStars();
    }

    start() {
        this.animate(performance.now());
    }

    // Getters for performance monitoring
    getFPS() {
        return this.fps;
    }

    getStarCount() {
        return this.numStars;
    }

    getMousePosition() {
        return {
            x: Math.round(this.mouseInfluence.x),
            y: Math.round(this.mouseInfluence.y)
        };
    }
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Star, StarfieldEngine };
}