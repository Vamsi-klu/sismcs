/**
 * Simple Node.js demo to test core functionality
 */

// Mock DOM environment for testing
global.document = {
    createElement: () => ({
        getContext: () => ({
            fillStyle: '',
            fillRect: () => {},
            strokeStyle: '',
            lineWidth: 0,
            beginPath: () => {},
            arc: () => {},
            fill: () => {},
            stroke: () => {},
            createLinearGradient: () => ({
                addColorStop: () => {}
            }),
            moveTo: () => {},
            lineTo: () => {},
            getImageData: () => ({ data: new Uint8ClampedArray(400) })
        }),
        width: 800,
        height: 600,
        addEventListener: () => {},
        dispatchEvent: () => {}
    }),
    addEventListener: () => {},
    body: { appendChild: () => {}, removeChild: () => {} }
};

global.window = {
    innerWidth: 1024,
    innerHeight: 768,
    addEventListener: () => {},
    dispatchEvent: () => {},
    gc: null
};

global.performance = {
    now: () => Date.now(),
    memory: {
        usedJSHeapSize: 10000000
    }
};

global.requestAnimationFrame = (callback) => {
    setTimeout(callback, 16);
};

global.MouseEvent = function(type, options) {
    this.type = type;
    this.clientX = options.clientX || 0;
    this.clientY = options.clientY || 0;
    this.bubbles = options.bubbles || false;
};

global.TouchEvent = function(type, options) {
    this.type = type;
    this.touches = options.touches || [];
    this.bubbles = options.bubbles || false;
};

global.Touch = function(options) {
    this.identifier = options.identifier || 0;
    this.target = options.target || null;
    this.clientX = options.clientX || 0;
    this.clientY = options.clientY || 0;
};

global.KeyboardEvent = function(type, options) {
    this.type = type;
    this.code = options.code || '';
    this.bubbles = options.bubbles || false;
};

global.Event = function(type) {
    this.type = type;
};

// Load the starfield module
const { Star, StarfieldEngine } = require('./starfield.js');

console.log('🌟 Interactive Starfield Demo');
console.log('================================');

// Test Star class
console.log('\n📍 Testing Star class...');
const star = new Star(800, 600);
console.log(`✓ Star created at (${star.x.toFixed(2)}, ${star.y.toFixed(2)}, ${star.z.toFixed(2)})`);
console.log(`✓ Brightness: ${star.brightness.toFixed(2)}`);

// Test star update
const mouseInfluence = { x: 400, y: 300, strength: 50, smoothX: 400, smoothY: 300 };
const originalZ = star.z;
star.update(5, mouseInfluence, 800, 600, 0.016);
console.log(`✓ Star updated, z changed from ${originalZ.toFixed(2)} to ${star.z.toFixed(2)}`);

// Test StarfieldEngine
console.log('\n🚀 Testing StarfieldEngine...');
const canvas = global.document.createElement('canvas');
const engine = new StarfieldEngine(canvas);
console.log(`✓ Engine created with ${engine.stars.length} stars`);
console.log(`✓ Initial speed: ${engine.speed}`);

// Test engine methods
engine.setStarCount(500);
console.log(`✓ Star count set to ${engine.getStarCount()}`);

engine.toggleTrails();
console.log(`✓ Trails toggled to ${engine.showTrails}`);

engine.toggleCalmingMode();
console.log(`✓ Calming mode toggled to ${engine.calmingMode}`);

// Test performance
console.log('\n⚡ Performance Test...');
const iterations = 100;
const startTime = performance.now();

for (let i = 0; i < iterations; i++) {
    engine.update(0.016);
}

const endTime = performance.now();
const avgTime = (endTime - startTime) / iterations;
console.log(`✓ Average update time: ${avgTime.toFixed(2)}ms per frame`);

if (avgTime < 16.67) {
    console.log('✓ Performance: Excellent (60+ FPS capable)');
} else if (avgTime < 33.33) {
    console.log('✓ Performance: Good (30+ FPS capable)');
} else {
    console.log('⚠ Performance: Needs optimization');
}

console.log('\n🎉 Demo completed successfully!');
console.log('\nTo run the full interactive version:');
console.log('1. Start a local server: python3 -m http.server 8000');
console.log('2. Open http://localhost:8000 in your browser');
console.log('3. Run tests at http://localhost:8000/test-runner.html');