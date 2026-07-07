// ============================================
// CASO 1: JUEGO DE MARIO - PLATAFORMAS
// ============================================

const marioConfig = {
    type: Phaser.AUTO,
    parent: 'gameContainer',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: {
        create: createMario,
        update: updateMario
    }
};

let marioGame = null;
let marioState = {
    player: null,
    platforms: null,
    coins: null,
    cursors: null,
    score: 0,
    scoreText: null,
    gameActive: true,
    scene: null
};

function createMario() {
    marioState.scene = this;
    
    // Crear texturas
    createMarioTextures(this);
    
    // Fondo
    this.cameras.main.setBackgroundColor(0x87ceeb);
    
    // Plataformas
    marioState.platforms = this.physics.add.staticGroup();
    marioState.platforms.create(400, 568, 'ground');
    marioState.platforms.create(600, 400, 'platform');
    marioState.platforms.create(50, 250, 'platform');
    marioState.platforms.create(750, 220, 'platform');
    marioState.platforms.create(300, 320, 'platform');
    
    // Jugador
    marioState.player = this.physics.add.sprite(100, 450, 'mario');
    marioState.player.setBounce(0.2);
    marioState.player.setCollideWorldBounds(true);
    this.physics.add.collider(marioState.player, marioState.platforms);
    
    // Controles
    marioState.cursors = this.input.keyboard.createCursorKeys();
    
    // Monedas
    marioState.coins = this.physics.add.group();
    for (let i = 0; i < 12; i++) {
        const x = 75 + (i * 70);
        const y = Phaser.Math.Between(100, 500);
        const coin = marioState.coins.create(x, y, 'coin');
        coin.setBounce(Phaser.Math.FloatBetween(0.2, 0.4));
        coin.setCollideWorldBounds(true);
    }
    this.physics.add.collider(marioState.coins, marioState.platforms);
    this.physics.add.overlap(marioState.player, marioState.coins, collectMarioCoin, null, this);
    
    // Score
    marioState.scoreText = this.add.text(16, 16, 'Puntuación: 0', {
        fontSize: '32px',
        fill: '#fff',
        fontStyle: 'bold'
    });
    marioState.scoreText.setScrollFactor(0);
}

function updateMario() {
    if (!marioState.gameActive) return;
    
    // Movimiento
    if (marioState.cursors.left.isDown) {
        marioState.player.setVelocityX(-160);
        marioState.player.flipX = true;
    } else if (marioState.cursors.right.isDown) {
        marioState.player.setVelocityX(160);
        marioState.player.flipX = false;
    } else {
        marioState.player.setVelocityX(0);
    }
    
    // Salto
    if (marioState.cursors.up.isDown && marioState.player.body.touching.down) {
        marioState.player.setVelocityY(-330);
    }
}

function collectMarioCoin(player, coin) {
    coin.disableBody(true, true);
    marioState.score += 10;
    marioState.scoreText.setText('Puntuación: ' + marioState.score);
    
    if (marioState.coins.countActive() === 0) {
        marioState.gameActive = false;
        marioState.scene.physics.pause();
        marioState.scene.add.text(400, 300, '¡GANASTE!\nPuntuación: ' + marioState.score, {
            fontSize: '48px',
            fill: '#ffff00',
            align: 'center',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(200);
    }
}

function createMarioTextures(scene) {
    // Suelo
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0x2d5016, 1)
        .fillRect(0, 0, 800, 32)
        .generateTexture('ground', 800, 32)
        .destroy();
    
    // Plataformas
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0x4a7023, 1)
        .fillRect(0, 0, 200, 24)
        .generateTexture('platform', 200, 24)
        .destroy();
    
    // Mario
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0xff0000, 1)
        .fillRect(0, 0, 32, 48)
        .fillStyle(0xffcc00, 1)
        .fillRect(8, 8, 16, 16)
        .generateTexture('mario', 32, 48)
        .destroy();
    
    // Moneda
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0xffff00, 1)
        .fillCircle(8, 8, 8)
        .generateTexture('coin', 16, 16)
        .destroy();
}

// ============================================
// CASO 2: JUEGO DE PAC-MAN - LABERINTO
// ============================================

const pacmanConfig = {
    type: Phaser.AUTO,
    parent: 'gameContainer',
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: {
        create: createPacman,
        update: updatePacman
    }
};

let pacmanGame = null;
let pacmanState = {
    player: null,
    ghost: null,
    dots: null,
    walls: null,
    cursors: null,
    score: 0,
    dotsRemaining: 0,
    scoreText: null,
    dotsText: null,
    gameActive: true,
    nextDir: null,
    currentDir: null,
    scene: null
};

function createPacman() {
    pacmanState.scene = this;
    
    // Crear texturas
    createPacmanTextures(this);
    
    // Fondo
    this.cameras.main.setBackgroundColor(0x1a1a2e);
    
    // Paredes
    pacmanState.walls = this.physics.add.staticGroup();
    
    // Bordes
    pacmanState.walls.create(400, 10, 'wall').setScale(12.5, 0.15);
    pacmanState.walls.create(400, 590, 'wall').setScale(12.5, 0.15);
    pacmanState.walls.create(10, 300, 'wall').setScale(0.15, 9.375);
    pacmanState.walls.create(790, 300, 'wall').setScale(0.15, 9.375);
    
    // Centro
    pacmanState.walls.create(400, 300, 'wall');
    
    // Esquinas
    pacmanState.walls.create(200, 150, 'wall');
    pacmanState.walls.create(600, 150, 'wall');
    pacmanState.walls.create(200, 450, 'wall');
    pacmanState.walls.create(600, 450, 'wall');
    
    // Jugador (Pac-Man)
    pacmanState.player = this.physics.add.sprite(100, 300, 'pacman');
    pacmanState.player.setCollideWorldBounds(true);
    this.physics.add.collider(pacmanState.player, pacmanState.walls, () => {
        if (pacmanState.currentDir === 'left') pacmanState.player.setVelocityX(0);
        if (pacmanState.currentDir === 'right') pacmanState.player.setVelocityX(0);
        if (pacmanState.currentDir === 'up') pacmanState.player.setVelocityY(0);
        if (pacmanState.currentDir === 'down') pacmanState.player.setVelocityY(0);
    });
    
    // Fantasma
    pacmanState.ghost = this.physics.add.sprite(700, 300, 'ghost');
    pacmanState.ghost.setCollideWorldBounds(true);
    this.physics.add.collider(pacmanState.ghost, pacmanState.walls);
    
    // Colisión mortal
    this.physics.add.overlap(pacmanState.player, pacmanState.ghost, gameover, null, this);
    
    // Puntos
    pacmanState.dots = this.physics.add.group();
    createPacmanDots();
    this.physics.add.overlap(pacmanState.player, pacmanState.dots, collectPacmanDot, null, this);
    
    // Controles
    pacmanState.cursors = this.input.keyboard.createCursorKeys();
    
    // UI
    pacmanState.scoreText = this.add.text(16, 16, 'Puntuación: 0', {
        fontSize: '24px',
        fill: '#fff',
        fontStyle: 'bold'
    });
    pacmanState.scoreText.setScrollFactor(0);
    
    pacmanState.dotsText = this.add.text(16, 50, 'Puntos: ' + pacmanState.dotsRemaining, {
        fontSize: '24px',
        fill: '#fff',
        fontStyle: 'bold'
    });
    pacmanState.dotsText.setScrollFactor(0);
}

function createPacmanDots() {
    for (let x = 50; x < 800; x += 60) {
        for (let y = 50; y < 600; y += 60) {
            if (!(x > 350 && x < 450 && y > 250 && y < 350) &&
                !(x > 150 && x < 250 && y > 100 && y < 200) &&
                !(x > 550 && x < 650 && y > 100 && y < 200) &&
                !(x > 150 && x < 250 && y > 400 && y < 500) &&
                !(x > 550 && x < 650 && y > 400 && y < 500)) {
                pacmanState.dots.create(x, y, 'dot');
            }
        }
    }
    pacmanState.dotsRemaining = pacmanState.dots.children.entries.length;
}

function updatePacman() {
    if (!pacmanState.gameActive) return;
    
    // Input
    if (pacmanState.cursors.left.isDown) pacmanState.nextDir = 'left';
    else if (pacmanState.cursors.right.isDown) pacmanState.nextDir = 'right';
    else if (pacmanState.cursors.up.isDown) pacmanState.nextDir = 'up';
    else if (pacmanState.cursors.down.isDown) pacmanState.nextDir = 'down';
    
    // Movimiento
    if (pacmanState.nextDir === 'left') {
        pacmanState.player.setVelocityX(-200);
        pacmanState.player.setVelocityY(0);
        pacmanState.currentDir = 'left';
    } else if (pacmanState.nextDir === 'right') {
        pacmanState.player.setVelocityX(200);
        pacmanState.player.setVelocityY(0);
        pacmanState.currentDir = 'right';
    } else if (pacmanState.nextDir === 'up') {
        pacmanState.player.setVelocityY(-200);
        pacmanState.player.setVelocityX(0);
        pacmanState.currentDir = 'up';
    } else if (pacmanState.nextDir === 'down') {
        pacmanState.player.setVelocityY(200);
        pacmanState.player.setVelocityX(0);
        pacmanState.currentDir = 'down';
    }
    
    // IA del fantasma
    const distX = pacmanState.player.x - pacmanState.ghost.x;
    const distY = pacmanState.player.y - pacmanState.ghost.y;
    
    pacmanState.ghost.setVelocityX(distX > 0 ? 150 : (distX < 0 ? -150 : 0));
    pacmanState.ghost.setVelocityY(distY > 0 ? 150 : (distY < 0 ? -150 : 0));
    
    // Color del fantasma
    const distance = Phaser.Math.Distance.Between(pacmanState.ghost.x, pacmanState.ghost.y, pacmanState.player.x, pacmanState.player.y);
    pacmanState.ghost.setTint(distance < 150 ? 0xff3333 : 0xff0000);
}

function collectPacmanDot(player, dot) {
    dot.destroy();
    pacmanState.score += 5;
    pacmanState.dotsRemaining--;
    
    pacmanState.scoreText.setText('Puntuación: ' + pacmanState.score);
    pacmanState.dotsText.setText('Puntos: ' + pacmanState.dotsRemaining);
    
    if (pacmanState.dotsRemaining === 0) {
        pacmanState.gameActive = false;
        pacmanState.scene.physics.pause();
        pacmanState.scene.add.text(400, 300, '¡GANASTE!\nPuntuación: ' + pacmanState.score, {
            fontSize: '48px',
            fill: '#00ff00',
            align: 'center',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(200);
    }
}

function gameover() {
    if (!pacmanState.gameActive) return;
    
    pacmanState.gameActive = false;
    pacmanState.scene.physics.pause();
    pacmanState.player.setTint(0xff0000);
    pacmanState.scene.add.text(400, 300, 'GAME OVER\nPuntuación: ' + pacmanState.score, {
        fontSize: '48px',
        fill: '#ff0000',
        align: 'center',
        fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(200);
}

function createPacmanTextures(scene) {
    // Pac-Man
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0xffff00, 1)
        .fillCircle(16, 16, 16)
        .generateTexture('pacman', 32, 32)
        .destroy();
    
    // Fantasma
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0xff0000, 1)
        .fillRect(0, 0, 32, 32)
        .fillCircle(8, 8, 6)
        .fillCircle(24, 8, 6)
        .generateTexture('ghost', 32, 32)
        .destroy();
    
    // Punto
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0xffffff, 1)
        .fillCircle(3, 3, 3)
        .generateTexture('dot', 6, 6)
        .destroy();
    
    // Pared
    scene.make.graphics({ x: 0, y: 0, add: false })
        .fillStyle(0x0066cc, 1)
        .fillRect(0, 0, 64, 64)
        .generateTexture('wall', 64, 64)
        .destroy();
}

// ============================================
// CONTROLES DE LA INTERFAZ
// ============================================

document.getElementById('btnMario').addEventListener('click', () => {
    if (marioGame) marioGame.destroy(true);
    if (pacmanGame) pacmanGame.destroy(true);
    
    document.getElementById('gameContainer').innerHTML = '';
    marioState = {
        player: null,
        platforms: null,
        coins: null,
        cursors: null,
        score: 0,
        scoreText: null,
        gameActive: true,
        scene: null
    };
    marioGame = new Phaser.Game(marioConfig);
});

document.getElementById('btnPacman').addEventListener('click', () => {
    if (marioGame) marioGame.destroy(true);
    if (pacmanGame) pacmanGame.destroy(true);
    
    document.getElementById('gameContainer').innerHTML = '';
    pacmanState = {
        player: null,
        ghost: null,
        dots: null,
        walls: null,
        cursors: null,
        score: 0,
        dotsRemaining: 0,
        scoreText: null,
        dotsText: null,
        gameActive: true,
        nextDir: null,
        currentDir: null,
        scene: null
    };
    pacmanGame = new Phaser.Game(pacmanConfig);
});