class BattleScene extends Phaser.Scene {
  constructor() {
    super("BattleScene");
  }

  create() {
    this.createTextures();
    this.createArena();
    this.createPlayers();
    this.createControls();
    this.createLabels();
  }

  createTextures() {
    const g = this.add.graphics();

    // Player 1
    g.fillStyle(0x8a6cff, 1);
    g.fillRoundedRect(0, 0, 48, 64, 10);
    g.generateTexture("player1", 48, 64);
    g.clear();

    // Player 2
    g.fillStyle(0x54d9ff, 1);
    g.fillRoundedRect(0, 0, 48, 64, 10);
    g.generateTexture("player2", 48, 64);
    g.clear();

    // Platforms
    g.fillStyle(0xf0f2f8, 1);
    g.fillRoundedRect(0, 0, 200, 24, 8);
    g.generateTexture("platform-small", 200, 24);
    g.clear();

    g.fillStyle(0xe8ebf5, 1);
    g.fillRoundedRect(0, 0, 760, 36, 12);
    g.generateTexture("platform-main", 760, 36);
    g.destroy();
  }

  createArena() {
    const width = this.scale.width;
    const height = this.scale.height;

    this.cameras.main.setBackgroundColor("#121624");

    // Decorative grid
    const grid = this.add.grid(
      width / 2,
      height / 2,
      width,
      height,
      48,
      48,
      0x121624,
      1,
      0x20273a,
      0.45
    );
    grid.setDepth(-10);

    this.platforms = this.physics.add.staticGroup();

    this.mainPlatform = this.platforms
      .create(width / 2, height - 105, "platform-main")
      .refreshBody();

    this.leftPlatform = this.platforms
      .create(width / 2 - 250, height - 270, "platform-small")
      .refreshBody();

    this.rightPlatform = this.platforms
      .create(width / 2 + 250, height - 270, "platform-small")
      .refreshBody();

    this.topPlatform = this.platforms
      .create(width / 2, height - 410, "platform-small")
      .refreshBody();
  }

  createPlayers() {
    const width = this.scale.width;
    const height = this.scale.height;

    this.player1 = this.physics.add.sprite(
      width / 2 - 150,
      height - 180,
      "player1"
    );

    this.player2 = this.physics.add.sprite(
      width / 2 + 150,
      height - 180,
      "player2"
    );

    for (const player of [this.player1, this.player2]) {
      player.setCollideWorldBounds(true);
      player.setBounce(0);
      player.body.setSize(42, 60);
      player.body.setMaxVelocity(420, 900);
      player.setDragX(1600);
    }

    this.physics.add.collider(this.player1, this.platforms);
    this.physics.add.collider(this.player2, this.platforms);
    this.physics.add.collider(this.player1, this.player2);
  }

  createControls() {
    this.p1 = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      jump: Phaser.Input.Keyboard.KeyCodes.W
    });

    this.p2 = this.input.keyboard.createCursorKeys();
  }

  createLabels() {
    this.p1Label = this.add.text(18, 18, "P1", {
      fontFamily: "Arial",
      fontSize: "22px",
      fontStyle: "bold",
      color: "#b6a6ff"
    });

    this.p2Label = this.add.text(this.scale.width - 52, 18, "P2", {
      fontFamily: "Arial",
      fontSize: "22px",
      fontStyle: "bold",
      color: "#8be8ff"
    });
  }

  movePlayer(player, controls, jumpKey) {
    const speed = 310;
    const jumpVelocity = -610;

    if (controls.left.isDown) {
      player.setAccelerationX(-1800);
      player.setFlipX(true);
    } else if (controls.right.isDown) {
      player.setAccelerationX(1800);
      player.setFlipX(false);
    } else {
      player.setAccelerationX(0);
    }

    const grounded = player.body.blocked.down || player.body.touching.down;

    if (Phaser.Input.Keyboard.JustDown(jumpKey) && grounded) {
      player.setVelocityY(jumpVelocity);
    }
  }

  update() {
    this.movePlayer(this.player1, this.p1, this.p1.jump);
    this.movePlayer(this.player2, this.p2, this.p2.up);
  }
}

const config = {
  type: Phaser.AUTO,
  parent: "game-container",
  width: 1280,
  height: 720,
  backgroundColor: "#121624",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 1500 },
      debug: false
    }
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: BattleScene
};

new Phaser.Game(config);
