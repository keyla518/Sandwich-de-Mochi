class ecraPausa extends Phaser.Scene {
  constructor() {
    super("ecraPausa");
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x000000, 0.5); // fondo semitransparente
    this.add.text(300, 200, "Jogo em Pausa", { fontSize: "32px", fill: "#fff" });

    const botonReanudar = this.add.text(320, 300, "Reanudar", {
      fontSize: "28px",
      fill: "#0f0",
      backgroundColor: "#000",
      padding: { x: 10, y: 5 }
    }).setInteractive();

    botonReanudar.on("pointerdown", () => {
      this.scene.stop(); // cerramos esta escena
      this.scene.resume("ecrajogo"); // reanudamos el juego
    });

    this.input.keyboard.on('keydown-SPACE', () => {
    this.scene.stop();
    this.scene.resume("ecrajogo");
  });
    }
}

