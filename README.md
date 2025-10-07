# Collect Yellow Squares

A simple and fun browser-based game built with Phaser.js where you control a blue square to collect yellow squares while avoiding red enemies.

![Game Screenshot](screenshot.png)

## How to Play

- **Objective**: Collect all 10 yellow squares to win the game
- **Movement**: Use WASD keys or Arrow keys to move your blue square
- **Avoid**: Red enemies that will end the game if you touch them
- **Score**: Each yellow square collected gives you 10 points

## Game Features

- **Physics-based gameplay** with realistic movement and bouncing
- **Collision detection** between player, collectibles, and enemies
- **Visual effects** including particle explosions when collecting items
- **Responsive controls** supporting both WASD and Arrow key inputs
- **Win/Lose conditions** with game over screens
- **Modern UI** with a beautiful gradient background and glass-morphism effects

## How to Run

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start playing immediately!

No installation or build process required - it's a pure HTML/CSS/JavaScript game that runs directly in the browser.

## Technical Details

- **Framework**: Phaser.js 3.70.0
- **Physics Engine**: Arcade Physics
- **Game Size**: 800x600 pixels
- **Graphics**: Programmatically generated colored rectangles
- **Browser Support**: All modern browsers that support HTML5 Canvas

## File Structure

```
├── index.html          # Main HTML file
├── game.js            # Game logic and Phaser.js implementation
├── style.css          # Styling and UI design
├── screenshot.png     # Game screenshot
└── README.md          # This file
```

## Game Mechanics

- **Player**: Blue square (32x32 pixels) with smooth movement and drag
- **Collectibles**: 10 yellow squares (20x20 pixels) scattered randomly
- **Enemies**: 3 red squares (30x30 pixels) that move around the screen
- **World Bounds**: All objects bounce off the edges of the game area
- **Score System**: 10 points per yellow square collected

Enjoy the game and try to beat your high score! 🎮
