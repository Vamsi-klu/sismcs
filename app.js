/**
 * Application Controller
 * Manages UI interactions and starfield engine integration
 */

class AppController {
    constructor() {
        this.starfieldEngine = null;
        this.ui = {
            canvas: null,
            fpsCounter: null,
            starCountDisplay: null,
            mouseCoordsDisplay: null,
            toggleTrailsBtn: null,
            starCountSlider: null
        };
        
        this.isInitialized = false;
    }

    async init() {
        try {
            this.setupUI();
            this.setupStarfield();
            this.setupEventListeners();
            this.startPerformanceMonitoring();
            
            this.isInitialized = true;
            console.log('Starfield application initialized successfully');
        } catch (error) {
            console.error('Failed to initialize starfield application:', error);
            this.showError('Failed to initialize application');
        }
    }

    setupUI() {
        // Get UI elements
        this.ui.canvas = document.getElementById('starfield-canvas');
        this.ui.fpsCounter = document.getElementById('fps-counter');
        this.ui.starCountDisplay = document.getElementById('star-count');
        this.ui.mouseCoordsDisplay = document.getElementById('mouse-coords');
        this.ui.toggleTrailsBtn = document.getElementById('toggle-trails');
        this.ui.starCountSlider = document.getElementById('star-count-slider');

        // Validate required elements
        if (!this.ui.canvas) {
            throw new Error('Canvas element not found');
        }

        // Set initial values
        if (this.ui.starCountDisplay) {
            this.ui.starCountDisplay.textContent = this.ui.starCountSlider?.value || '1000';
        }
    }

    setupStarfield() {
        this.starfieldEngine = new StarfieldEngine(this.ui.canvas);
        this.starfieldEngine.start();
    }

    setupEventListeners() {
        // Trail toggle button
        if (this.ui.toggleTrailsBtn) {
            this.ui.toggleTrailsBtn.addEventListener('click', () => {
                this.starfieldEngine.toggleTrails();
                this.ui.toggleTrailsBtn.textContent = 
                    this.starfieldEngine.showTrails ? 'Disable Trails' : 'Enable Trails';
            });
        }

        // Star count slider
        if (this.ui.starCountSlider) {
            this.ui.starCountSlider.addEventListener('input', (e) => {
                const count = parseInt(e.target.value);
                this.starfieldEngine.setStarCount(count);
                if (this.ui.starCountDisplay) {
                    this.ui.starCountDisplay.textContent = count;
                }
            });
        }

        // Keyboard shortcuts info
        document.addEventListener('keydown', (e) => {
            if (e.code === 'KeyH' && !e.repeat) {
                this.showKeyboardShortcuts();
            }
        });

        // Visibility change handling for performance
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('Page hidden - starfield continues running');
            } else {
                console.log('Page visible - starfield active');
            }
        });
    }

    startPerformanceMonitoring() {
        setInterval(() => {
            if (this.starfieldEngine && this.isInitialized) {
                // Update FPS counter
                if (this.ui.fpsCounter) {
                    this.ui.fpsCounter.textContent = this.starfieldEngine.getFPS();
                }

                // Update mouse coordinates
                if (this.ui.mouseCoordsDisplay) {
                    const mousePos = this.starfieldEngine.getMousePosition();
                    this.ui.mouseCoordsDisplay.textContent = `${mousePos.x}, ${mousePos.y}`;
                }
            }
        }, 100); // Update UI every 100ms
    }

    showKeyboardShortcuts() {
        const shortcuts = [
            'H - Show this help',
            'T - Toggle star trails',
            'C - Toggle calming mode',
            'R - Reset starfield'
        ];

        alert('Keyboard Shortcuts:\n\n' + shortcuts.join('\n'));
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 0, 0, 0.8);
            color: white;
            padding: 20px;
            border-radius: 8px;
            z-index: 1000;
            font-family: Arial, sans-serif;
        `;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }

    // Public API methods for testing
    getStarfieldEngine() {
        return this.starfieldEngine;
    }

    isReady() {
        return this.isInitialized && this.starfieldEngine !== null;
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new AppController();
    app.init().catch(error => {
        console.error('Application startup failed:', error);
    });

    // Make app globally available for testing
    window.starfieldApp = app;
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AppController };
}