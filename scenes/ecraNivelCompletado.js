class ecraNivelCompletado extends Phaser.Scene {
  constructor() {
    super("ecraNivelCompletado");
  }

  init(data) {
    this.puntaje = data.puntaje || 0;
    this.nivel = data.nivel || 1;
    this.opciones = ['➡️ Proximo Nivel', '🏠 Voltar ao Inicio'];
    this.opcionSeleccionada = 0;
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x000000, 0.7); // fondo semi-transparente

    this.add.text(400, 150, `¡Nivel ${this.nivel - 1} completado!`, {
      fontSize: '36px',
      fill: '#fff'
    }).setOrigin(0.5);

    this.add.text(400, 220, `Pontos acumulado: ${this.puntaje}`, {
      fontSize: '28px',
      fill: '#fff'
    }).setOrigin(0.5);

    // Crear textos interactivos para opciones
    this.textSiguiente = this.add.text(400, 320, this.opciones[0], {
      fontSize: '28px',
      fill: '#ffffff'
    }).setOrigin(0.5).setInteractive();

    this.textInicio = this.add.text(400, 400, this.opciones[1], {
      fontSize: '28px',
      fill: '#ffffff'
    }).setOrigin(0.5).setInteractive();

    this.opcionesText = [this.textSiguiente, this.textInicio];

    // Eventos click
    this.textSiguiente.on('pointerdown', () => this.seleccionarOpcion(0));
    this.textInicio.on('pointerdown', () => this.seleccionarOpcion(1));

    // Resaltar la opción inicial
    this.resaltarOpcion();

    // Eventos teclado para navegación y selección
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
        txt.setStyle({ fill: '#ffff00' }); // Amarillo
      } else {
        txt.setStyle({ fill: '#ffffff' }); // Blanco
      }
    });
  }

  seleccionarOpcion(indice) {
    if (indice === 0) {
      this.scene.start("ecrajogo", { nivel: this.nivel, puntaje: this.puntaje });
    } else if (indice === 1) {
      this.scene.start("ecrainicio");
    }
  }
}

