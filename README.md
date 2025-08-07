# 🌟 Interactive Starfield

A high-performance, calming interactive starfield that responds to mouse gestures. Built with vanilla JavaScript and HTML5 Canvas for optimal performance and compatibility.

## ✨ Features

- **Smooth Mouse Interactions**: Starfield responds naturally to mouse movement with smooth interpolation
- **High Performance**: Optimized for 60fps with up to 2000 stars using efficient rendering techniques
- **Calming Mode**: Special mode with soft colors and gentle animations for relaxation
- **Touch Support**: Full touch device compatibility for mobile and tablet use
- **Responsive Design**: Adapts to any screen size with proper scaling
- **Keyboard Shortcuts**: Quick controls for enhanced user experience
- **Real-time Performance Monitoring**: Live FPS counter and performance statistics
- **Comprehensive Testing**: Full test suite with unit, integration, and performance tests

## 🚀 Getting Started

### Prerequisites

- Modern web browser with HTML5 Canvas support
- Python 3 (for local development server)

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Start a local server:

```bash
python3 -m http.server 8000
```

4. Open your browser to `http://localhost:8000`

### Quick Start

Simply open `index.html` in your browser to start the interactive starfield immediately.

## 🎮 Controls

### Mouse/Touch
- **Move mouse**: Control starfield direction and speed
- **Touch and drag**: Mobile/tablet interaction

### Keyboard Shortcuts
- `H` - Show help and keyboard shortcuts
- `T` - Toggle star trails on/off
- `C` - Toggle calming mode (soft colors)
- `R` - Reset starfield to initial state

### UI Controls
- **Toggle Trails Button**: Enable/disable star trails
- **Star Count Slider**: Adjust number of stars (100-2000)
- **Performance Panel**: Monitor FPS, star count, and mouse coordinates

## 🔧 Technical Details

### Architecture

The project is built with a modular architecture:

- `starfield.js` - Core starfield engine and particle system
- `app.js` - Application controller and UI management
- `style.css` - Responsive styling and animations
- `index.html` - Main application structure

### Performance Optimizations

1. **Efficient Particle System**: Custom Star class with optimized update/render cycles
2. **Canvas Optimization**: Double buffering and selective rendering
3. **Memory Management**: Proper object pooling and garbage collection friendly code
4. **Smooth Interpolation**: Delta-time based animations for consistent 60fps
5. **Responsive Rendering**: Adaptive quality based on performance

### Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers with Canvas support

## 🧪 Testing

The project includes a comprehensive test suite covering:

### Unit Tests
- Star particle system functionality
- Engine state management
- Mathematical calculations and physics
- Boundary condition handling

### Integration Tests
- Canvas rendering pipeline
- Mouse and touch event handling
- Keyboard shortcut system
- Window resize handling

### Performance Tests
- Frame rate benchmarking
- Memory usage monitoring
- High star count performance
- Rendering optimization validation

### Running Tests

1. Open `test-runner.html` in your browser
2. Click "Run All Tests" to execute the complete test suite
3. View detailed results and performance metrics

Or use the npm script:
```bash
npm test
```

## 📊 Performance Metrics

The starfield is optimized for:

- **Target Performance**: 60 FPS at 1080p resolution
- **Star Capacity**: Up to 2000 stars with stable performance
- **Memory Usage**: < 50MB heap increase during extended use
- **Startup Time**: < 100ms initialization on modern hardware

## 🎨 Customization

### Modifying Star Behavior

Edit the `Star` class in `starfield.js`:

```javascript
// Adjust star speed
this.speed = 10; // Default: 5

// Change star brightness range
this.brightness = Math.random() * 0.5 + 0.5; // Brighter stars

// Modify twinkle effect
this.twinkleSpeed = Math.random() * 0.05 + 0.02; // Faster twinkle
```

### Customizing Visual Effects

Edit the `StarfieldEngine` class:

```javascript
// Change background color
ctx.fillStyle = 'rgba(5, 5, 20, 0.2)'; // Dark blue background

// Modify mouse influence strength
this.mouseInfluence.strength = 100; // Stronger mouse effect

// Adjust trail appearance
const alpha = this.brightness * 0.3; // Fainter trails
```

### Styling Modifications

Edit `style.css` to customize the UI:

```css
/* Change control panel colors */
.controls-panel {
    background: rgba(0, 50, 100, 0.8); /* Blue tint */
}

/* Modify performance panel */
.stats-panel {
    color: #00ffff; /* Cyan text */
}
```

## 🐛 Troubleshooting

### Common Issues

**Low Frame Rate**
- Reduce star count using the slider
- Close other browser tabs
- Check if hardware acceleration is enabled

**Mouse Not Responding**
- Ensure the canvas has focus (click on it)
- Check browser console for JavaScript errors
- Try refreshing the page

**Mobile Touch Issues**
- Ensure touch events are not being blocked by other elements
- Check that touch-action is properly set in CSS

### Debug Mode

Add to the browser console:
```javascript
// Enable debug logging
window.starfieldApp.getStarfieldEngine().debug = true;

// Monitor performance
console.log(window.starfieldApp.getStarfieldEngine().getFPS());
```

## 📁 File Structure

```
starfield-interactive/
├── index.html          # Main application page
├── starfield.js        # Core starfield engine
├── app.js             # Application controller
├── style.css          # Responsive styling
├── tests.js           # Comprehensive test suite
├── test-runner.html   # Test execution interface
├── package.json       # Project configuration
├── README.md          # This file
└── sketch.js          # Legacy p5.js implementation
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Ensure all tests pass: Open `test-runner.html`
5. Commit your changes: `git commit -m "Add feature"`
6. Push to the branch: `git push origin feature-name`
7. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by classic starfield screensavers
- Built with modern web standards for optimal performance
- Designed for both entertainment and relaxation purposes

---

**Enjoy your journey through the stars! ✨**