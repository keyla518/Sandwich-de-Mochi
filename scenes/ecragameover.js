class ecragameover extends Phaser.Scene {
  constructor() {
    super("ecragameover");
  }

  init(data) {
    this.puntajeFinal = data.puntajeFinal || 0;
    this.opciones = ["Voltar a jogar", "Home"];
    this.opcionSeleccionada = 0;
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x000000).setAlpha(0.8);
    if (this.game.musica) {
        this.game.musica.stop();
        this.game.musica = null;
    }


    this.add.text(280, 200, "💀 GAME OVER 💀", { fontSize: "40px", fill: "#ff4444" });
    this.add.text(310, 260, `Pontos: ${this.puntajeFinal}`, { fontSize: "24px", fill: "#fff" });

    // Texto de opciones
    this.textVolver = this.add.text(310, 320, "🔁 Voltar a jogar", { fontSize: "24px", fill: "#ffffff" }).setInteractive();
    this.textInicio = this.add.text(310, 360, "🏠 Home", { fontSize: "24px", fill: "#ffffff" }).setInteractive();

    this.opcionesText = [this.textVolver, this.textInicio];

    // Click en opciones
    this.textVolver.on("pointerdown", () => this.seleccionarOpcion(0));
    this.textInicio.on("pointerdown", () => this.seleccionarOpcion(1));

    // Resaltar opción inicial
    this.resaltarOpcion();

    // Teclado
    this.cursors = this.input.keyboard.createCursorKeys();

    this.input.keyboard.on('keydown-UP', () => {
      this.opcionSeleccionada = (this.opcionSeleccionada - 1 + this.opciones.length) % this.opciones.length;
      this.resaltarOpcion();
    });

    this.input.keyboard.on('keydown-DOWN', () => {
      this.opcionSeleccionada = (this.opcionSeleccionada + 1) % this.opciones.length;
      this.resaltarOpcion();
    });

    this.input.keyboard.on('keydown-ENTER', () => {
      this.seleccionarOpcion(this.opcionSeleccionada);
    });

    
  }

    resaltarOpcion() {
        this.opcionesText.forEach((txt, i) => {
            if (i === this.opcionSeleccionada) {
            txt.setStyle({ fill: '#ffff00' }); // Amarillo para seleccionado
            } else {
            txt.setStyle({ fill: '#ffffff' }); // Blanco para no seleccionado
            }
        });
    }


  seleccionarOpcion(indice) {
    if (indice === 0) {
      this.scene.start("ecrajogo");
    } else if (indice === 1) {
      this.scene.start("ecrainicio");
    }
  }
}
