// Game configuration
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2c3e50',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

// Game variables
let player;
let cursors;
let collectibles;
let score = 0;
let scoreText;
let gameOver = false;

// Initialize the game
const game = new Phaser.Game(config);

function preload() {
    // Create simple colored rectangles as textures
    this.add.graphics()
        .fillStyle(0x3498db)
        .fillRect(0, 0, 32, 32)
        .generateTexture('player', 32, 32);
    
    this.add.graphics()
        .fillStyle(0xf1c40f)
        .fillRect(0, 0, 20, 20)
        .generateTexture('collectible', 20, 20);
    
    this.add.graphics()
        .fillStyle(0xe74c3c)
        .fillRect(0, 0, 30, 30)
        .generateTexture('enemy', 30, 30);
}

function create() {
    // Create player
    player = this.physics.add.sprite(400, 300, 'player');
    player.setCollideWorldBounds(true);
    player.setBounce(0.2);
    player.setDrag(100);
    player.setMaxVelocity(200);

    // Create collectibles group
    collectibles = this.physics.add.group({
        key: 'collectible',
        repeat: 9,
        setXY: { x: 12, y: 0, stepX: 70 }
    });

    // Randomize collectible positions
    collectibles.children.entries.forEach((collectible) => {
        collectible.x = Phaser.Math.Between(50, 750);
        collectible.y = Phaser.Math.Between(50, 550);
        collectible.setBounce(0.4);
        collectible.setCollideWorldBounds(true);
    });

    // Create enemies
    const enemies = this.physics.add.group();
    for (let i = 0; i < 3; i++) {
        const enemy = enemies.create(
            Phaser.Math.Between(50, 750),
            Phaser.Math.Between(50, 550),
            'enemy'
        );
        enemy.setBounce(0.4);
        enemy.setCollideWorldBounds(true);
        enemy.setVelocity(Phaser.Math.Between(-100, 100), Phaser.Math.Between(-100, 100));
    }

    // Collision detection
    this.physics.add.overlap(player, collectibles, collectItem, null, this);
    this.physics.add.overlap(player, enemies, hitEnemy, null, this);

    // Create score text
    scoreText = this.add.text(16, 16, 'Score: 0', {
        fontSize: '32px',
        fill: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    });

    // Create instructions
    this.add.text(16, 550, 'Use WASD or Arrow Keys to move', {
        fontSize: '16px',
        fill: '#ffffff',
        stroke: '#000000',
        strokeThickness: 2
    });

    // Setup input
    cursors = this.input.keyboard.createCursorKeys();
    wasd = this.input.keyboard.addKeys('W,S,A,D');

    // Add some visual effects
    this.cameras.main.setBackgroundColor('#2c3e50');
}

function update() {
    if (gameOver) {
        return;
    }

    // Player movement
    if (cursors.left.isDown || wasd.A.isDown) {
        player.setVelocityX(-200);
    } else if (cursors.right.isDown || wasd.D.isDown) {
        player.setVelocityX(200);
    } else {
        player.setVelocityX(0);
    }

    if (cursors.up.isDown || wasd.W.isDown) {
        player.setVelocityY(-200);
    } else if (cursors.down.isDown || wasd.S.isDown) {
        player.setVelocityY(200);
    } else {
        player.setVelocityY(0);
    }

    // Check win condition
    if (collectibles.countActive(true) === 0) {
        this.add.text(400, 300, 'YOU WIN!', {
            fontSize: '64px',
            fill: '#2ecc71',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);
        gameOver = true;
    }
}

function collectItem(player, collectible) {
    collectible.disableBody(true, true);
    score += 10;
    scoreText.setText('Score: ' + score);
    
    // Add particle effect
    const particles = this.add.particles(collectible.x, collectible.y, 'collectible', {
        speed: { min: 50, max: 100 },
        scale: { start: 1, end: 0 },
        lifespan: 300
    });
    
    particles.explode(10);
}

function hitEnemy(player, enemy) {
    this.physics.pause();
    player.setTint(0xff0000);
    this.add.text(400, 300, 'GAME OVER', {
        fontSize: '64px',
        fill: '#e74c3c',
        stroke: '#000000',
        strokeThickness: 6
    }).setOrigin(0.5);
    gameOver = true;
}
