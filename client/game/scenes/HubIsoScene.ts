import Phaser from "phaser";

/**
 * Local visual prototype only. This scene does not simulate or synchronize
 * authoritative MMO state. Replace placeholder geometry with atlas-backed
 * renderers after the visual asset pipeline has been defined.
 */
export class HubIsoScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Container;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;
  private speed = 180;

  constructor() {
    super("HubIsoScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#0b1417");
    this.drawBackdrop();
    this.drawIsometricGround();
    this.drawHubProps();
    this.player = this.makePlayer();
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setZoom(1.05);

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = this.input.keyboard.addKeys("W,A,S,D") as Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;
    }
  }

  update(_time: number, delta: number) {
    if (!this.player || !this.cursors || !this.wasd) return;
    const direction = new Phaser.Math.Vector2(0, 0);
    if (this.cursors.left.isDown || this.wasd.A.isDown) direction.x -= 1;
    if (this.cursors.right.isDown || this.wasd.D.isDown) direction.x += 1;
    if (this.cursors.up.isDown || this.wasd.W.isDown) direction.y -= 1;
    if (this.cursors.down.isDown || this.wasd.S.isDown) direction.y += 1;
    if (direction.lengthSq() > 0) {
      direction.normalize().scale(this.speed * (delta / 1000));
      this.player.x += direction.x;
      this.player.y += direction.y;
    }
  }

  private drawBackdrop() {
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x102329, 0x102329, 0x080d12, 0x080d12, 1);
    graphics.fillRect(-1800, -1200, 3600, 2400);
    graphics.lineStyle(1, 0x2d6870, 0.18);
    for (let x = -1600; x <= 1600; x += 160) graphics.lineBetween(x, -1100, x, 1100);
    for (let y = -1100; y <= 1100; y += 160) graphics.lineBetween(-1600, y, 1600, y);
  }

  private drawIsometricGround() {
    const ground = this.add.graphics();
    const halfW = 48;
    const halfH = 24;
    for (let row = -13; row <= 13; row++) {
      for (let col = -17; col <= 17; col++) {
        const x = (col - row) * halfW;
        const y = (col + row) * halfH;
        const points = [
          new Phaser.Math.Vector2(x, y - halfH),
          new Phaser.Math.Vector2(x + halfW, y),
          new Phaser.Math.Vector2(x, y + halfH),
          new Phaser.Math.Vector2(x - halfW, y)
        ];
        const edge = (row + col) % 2 === 0 ? 0x315e56 : 0x294e4a;
        const fill = (row + col) % 3 === 0 ? 0x315d50 : 0x2c554b;
        ground.fillStyle(fill, 1);
        ground.fillPoints(points, true);
        ground.lineStyle(1, edge, 0.55);
        ground.strokePoints(points, true);
      }
    }
  }

  private drawHubProps() {
    this.add.ellipse(80, -110, 340, 90, 0x000000, 0.28);
    this.add.rectangle(80, -190, 210, 145, 0x655b49).setStrokeStyle(3, 0x9d8b63);
    this.add.triangle(80, -292, -135, 95, 135, 95, 0, -105, 0x9b6546).setStrokeStyle(3, 0xd8a36a);
    this.add.rectangle(80, -187, 30, 65, 0x293d43);
    this.add.circle(-330, -25, 30, 0x3e735b);
    this.add.circle(-350, -47, 22, 0x528768);
    this.add.circle(-308, -48, 23, 0x477b61);
    this.add.rectangle(-330, 5, 10, 42, 0x76513a);
    this.add.circle(350, 115, 34, 0x3b755d);
    this.add.circle(330, 87, 24, 0x4e8967);
    this.add.rectangle(350, 145, 12, 48, 0x76513a);
    this.add.text(80, -390, "ZENTRALSTATION", {
      fontFamily: "monospace", fontSize: "18px", color: "#d7f6ec", stroke: "#102329", strokeThickness: 4
    }).setOrigin(0.5);
    this.add.text(-330, 55, "GARTEN", {
      fontFamily: "monospace", fontSize: "11px", color: "#b6d8bc"
    }).setOrigin(0.5);
  }

  private makePlayer() {
    const shadow = this.add.ellipse(0, 17, 34, 15, 0x000000, 0.35);
    const body = this.add.ellipse(0, 0, 27, 31, 0xd88c72).setStrokeStyle(2, 0x542f35);
    const head = this.add.circle(0, -17, 15, 0xe9a18a).setStrokeStyle(2, 0x542f35);
    const earLeft = this.add.ellipse(-12, -30, 9, 15, 0xe9a18a).setAngle(-25);
    const earRight = this.add.ellipse(12, -30, 9, 15, 0xe9a18a).setAngle(25);
    const snout = this.add.ellipse(0, -14, 14, 9, 0xf1b4a1);
    const eyeL = this.add.circle(-5, -20, 1.8, 0x2a2022);
    const eyeR = this.add.circle(5, -20, 1.8, 0x2a2022);
    const player = this.add.container(0, 45, [shadow, body, earLeft, earRight, head, snout, eyeL, eyeR]);
    player.setDepth(1000);
    return player;
  }
}
