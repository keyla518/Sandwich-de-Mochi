class ecrainicio extends Phaser.Scene {
  constructor() {
    super("ecrainicio");
  }

  preload() {
    this.load.image("fondoinicio", "assets/fondoimagen.png");
  }

  create() {
        this.add.image(400, 300, "fondoinicio").setDisplaySize(800, 600);
        

        const jugar = this.add.text(340, 300, "▶ JOGAR", { fontSize: "36px", fill: "#00ff00" })
        .setInteractive();

        jugar.on("pointerdown", () => {
        this.scene.start("ecrajogo");
        });

        this.input.keyboard.on('keydown-ENTER', () => {
        this.scene.start('ecrajogo'); // o el nombre de tu escena principal
        });
    }
}

