# Web Game Engine

A lightweight, feature-rich 2D game engine for the browser built with JavaScript and HTML5 Canvas.

## Features

- **Game Objects**: Base GameObject class with position, size, velocity, and rotation
- **Sprites**: Image-based game objects with loading support
- **Text Rendering**: Dynamic text objects for UI elements
- **Input Handling**: Keyboard input detection and management
- **Collision Detection**: Rectangle-based collision system
- **Game Loop**: Frame-rate independent game loop with delta time
- **Particle Systems**: Dynamic particle effects
- **Animation Support**: Frame-based animation system
- **Sound Manager**: Audio playback capabilities
- **Physics**: Basic physics including gravity and movement

## Getting Started

### Basic Usage

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Game</title>
</head>
<body>
    <canvas id="gameCanvas" width="800" height="600"></canvas>
    
    <script src="src/engine.js"></script>
    <script>
        // Initialize the game engine
        const engine = new GameEngine('gameCanvas');
        
        // Create a player object
        const player = new GameObject(100, 100, 50, 50);
        player.color = '#00ffff';
        
        // Add to the engine
        engine.addGameObject(player);
        
        // Start the game
        engine.start();
    </script>
</body>
</html>
```

### Game Objects

The engine provides several types of game objects:

- `GameObject`: Basic rectangle object with position, size, and color
- `Sprite`: Image-based object with texture support
- `TextObject`: Text rendering with customizable font and size

### Controls

The engine automatically captures keyboard input. Access keys in your update methods:

```javascript
player.update = function(deltaTime, keys) {
    if (keys['ArrowRight']) {
        this.x += 5;
    }
};
```

## Examples

Check out the `examples/` directory for complete game examples:

- `simple_platformer.html`: A complete platformer game with physics, platforms, and collectibles
- More examples coming soon...

## API Reference

### GameEngine

- `new GameEngine(canvasId, options)`: Create a new game engine instance
  - `options.width`: Canvas width (default: canvas element width)
  - `options.height`: Canvas height (default: canvas element height)
  - `options.fps`: Target frames per second (default: 60)

- `addGameObject(gameObject)`: Add a game object to the engine
- `removeGameObject(gameObject)`: Remove a game object from the engine
- `start()`: Start the game loop
- `stop()`: Stop the game loop

### GameObject

- `new GameObject(x, y, width, height)`: Create a new game object
- `update(deltaTime, keys)`: Update method (override in subclasses)
- `render(ctx)`: Render method (override in subclasses)
- `collidesWith(other)`: Check collision with another object

## Running the Examples

1. Install dependencies: `npm install`
2. Start a local server: `npm start`
3. Open your browser to the provided URL
4. Navigate to the examples directory to play the sample games

## Contributing

Feel free to fork this repository and submit pull requests. Contributions are welcome!
