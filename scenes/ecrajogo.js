class ecrajogo extends Phaser.Scene {
  constructor() {
    super("ecrajogo");
    this.vidas = 3;
    this.puntaje = 0;
    this.ingredientesRecolectados = [];

    this.ingredientesBuenos = [
      "pão", "alface", "bacon", "queijo", "fiambre", "tomate", "ketchup", "mayo"
    ];

    this.ingredientesMalos = [
      "maça", "minhoca", "pimento", "cascara"
    ];

    this.escalas = {
      queijo: 0.22,
      pimento: 0.4,
      mayo: 0.15,
      ketchup: 0.15
    };
  }

    init(data) {
    // Guardamos los valores recibidos o asignamos por defecto
    this.nivel = data.nivel || 1;
    this.puntaje = data.puntaje || 0;
    this.vidas = data.vidas || 3;
    this.velocidadIngredienteBase = 100; // velocidad promedio de caída
    this.velocidadGatitoBase = 230; // velocidad de movimiento
    this.multiplicadorDificultad = 1 + (this.nivel - 1) * 0.2; // aumenta 20% por nivel

  }

  preload() {
        this.load.image("fondo", "assets/nevera.jpg");
        this.load.image("gatito", "assets/mochi.png");
        // Ingredientes
        this.load.image("alface", "assets/alface.png");
        this.load.image("alface_s", "assets/lechuga.png");
        this.load.image("bacon", "assets/baconslice.png");
        this.load.image("bacon_s", "assets/tocineta.png");
        this.load.image("queijo", "assets/queijinho.png");
        this.load.image("queijo_s", "assets/quesito.png");
        this.load.image("cascara", "assets/cascaras.png");
        this.load.image("fiambre", "assets/fiambre.png");
        this.load.image("fiambre_s", "assets/jamon.png");
        this.load.image("minhoca", "assets/gusano.png");
        this.load.image("maça", "assets/manzana.png");
        this.load.image("pão", "assets/pancito.png");
        this.load.image("pão_s", "assets/pancitodeitado.png");
        this.load.image("pimento", "assets/pimentofeio.png");
        this.load.image("ketchup", "assets/splashketchup.png");
        this.load.image("ketchup_s", "assets/salsadetomate.png");
        this.load.image("mayo", "assets/splashmayo.png");
        this.load.image("mayo_s", "assets/mayonesa.png");
        this.load.image("tomate", "assets/tomaterodela.png");
        this.load.image("tomate_s", "assets/tomaterode.png");
        this.load.image("corazon", "assets/corazon.png");
        this.load.audio("musicafondo", "assets/musica.wav")
        this.load.audio("collect", "assets/collect.wav");
        this.load.audio("erro","assets/error.mp3");
        this.load.audio("levelup","assets/levelup.mp3");
        this.load.audio("wasted", "assets/wasted.mp3");
        this.load.image("btnPausa", "assets/pause.png"); // Asegurate de tener esta imagen

    }
    

    create() {
        this.add.image(400, 300, "fondo").setDisplaySize(800, 600);

        this.gatito = this.physics.add.image(400, 530, "gatito").setScale(0.45);
        this.gatito.setCollideWorldBounds(true);
        this.gatito.setImmovable(true);
        this.gatito.setOrigin(0.26, 0.52);
        this.gatitoSpeed = this.velocidadGatitoBase * this.multiplicadorDificultad;
        this.gatito.setImmovable(true);  // Para que no se mueva al chocar
        this.gatito.body.allowGravity = false; // Desactiva la gravedad
        

        this.cursors = this.input.keyboard.createCursorKeys();

        this.ingredientes = this.physics.add.group();
        this.physics.add.overlap(this.gatito, this.ingredientes, this.recolectarIngrediente, null, this);

        this.time.addEvent({
            delay: 1000,
            callback: this.lanzarIngrediente,
            callbackScope: this,
            loop: true
        });

        this.ingredientesRecolectados = [];
        this.textoPuntaje = this.add.text(16, 16, 'Pontos: ' + this.puntaje, { fontSize: '24px', fill: '#fff' });
        this.textoNivel = this.add.text(16, 80, 'Nivel: ' + this.nivel, { fontSize: '24px', fill: '#fff' });
        this.corazones = this.add.group();

        this.textoVidas = this.add.text(16, 50, 'Vidas:', { fontSize: '24px', fill: '#fff' });

        this.actualizarCorazones();

        this.botonPausa = this.add.image(760, 40, "btnPausa").setInteractive();
        this.botonPausa.setScale(0.1);
        this.botonPausa.setScrollFactor(0);
        this.botonPausa.setDepth(2);

        this.botonPausa.on("pointerdown", () => {
            this.scene.pause();
            this.scene.launch("ecraPausa");
        });

        // Listener para la tecla SPACE fuera del botón
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.pause();
            this.scene.launch("ecraPausa");
        });

        this.actualizarHitbox();

        if (!this.game.musica) {
            this.game.musica = this.sound.add("musicafondo", {
                loop: true,
                volume: 0.4
            });
            this.game.musica.play();
        }

        this.somCollect = this.sound.add("collect");
        this.somErro = this.sound.add("erro");
        this.somLevelup = this.sound.add("levelup");
        this.somWasted = this.sound.add("wasted");

    }


  



  update() {
    if (this.cursors.left.isDown) {
        this.gatito.setVelocityX(-this.gatitoSpeed);
        this.gatito.y += Math.sin(this.time.now / 20) * 0.5;
        } else if (this.cursors.right.isDown) {
        this.gatito.setVelocityX(this.gatitoSpeed);
        this.gatito.y += Math.sin(this.time.now / 20) * 0.5;
        } else {
        this.gatito.setVelocityX(0);
    }


    this.ingredientes.getChildren().forEach((ingrediente) => {
      if (ingrediente.y > 600) ingrediente.destroy();
    });

    this.ingredientesRecolectados.forEach((ingr) => {
      ingr.x = this.gatito.x;
    });
  }

    lanzarIngrediente() {
        // Lista base sin el pan
        let disponibles = [
            "alface", "bacon", "queijo", "cascara", "fiambre",
            "minhoca", "maça", "pimento", "ketchup",
            "mayo", "tomate"
        ];

        // Si ya recolectó 3 o más ingredientes buenos, agregamos el pan
        if (this.ingredientesRecolectados.length >= 3) {
            disponibles.push("pão");
        }

        const nombre = Phaser.Utils.Array.GetRandom(disponibles);
        const x = Phaser.Math.Between(50, 750);

        const ingrediente = this.ingredientes.create(x, 0, nombre);

        const velocidad = this.velocidadIngredienteBase * this.multiplicadorDificultad;
        ingrediente.setVelocityY(Phaser.Math.Between(velocidad * 0.9, velocidad * 1.1));
        ingrediente.setScale(this.escalas[nombre] || 0.2);
    }


    recolectarIngrediente(gatito, ingrediente) {
        const clave = ingrediente.texture.key;

        // GANAR
        if (clave === "pão") {
            ingrediente.destroy();
            this.puntaje += 20;
            this.nivel++;
            this.vidas = 3;
            this.actualizarCorazones();


            this.ingredientesRecolectados.forEach(i => i.destroy());
            this.ingredientesRecolectados = [];

            this.cameras.main.flash(500, 0, 255, 0);
            this.somLevelup.play();

            this.scene.start("ecraNivelCompletado", {
            puntaje: this.puntaje,
            nivel: this.nivel
            });

            return;
        }

        // BUENO
        if (this.ingredientesBuenos.includes(clave)) {
            ingrediente.destroy();

            const clave_s = clave + "_s";
            const textura = this.textures.exists(clave_s) ? clave_s : clave;

            const nuevo = this.add.image(this.gatito.x, this.gatito.y + this.ingredientesRecolectados.length * -12, textura);
            nuevo.setScale((this.escalas[clave] || 0.2) * 0.7);
            nuevo.setDepth(1);

            this.ingredientesRecolectados.push(nuevo);
            this.puntaje += 10; 
            this.actualizarHitbox();
            this.somCollect.play();

        }

        // MALO
        else if (this.ingredientesMalos.includes(clave)) {
            ingrediente.destroy();
            this.vidas -= 1;
            this.actualizarCorazones();

            this.cameras.main.shake(100, 0.01);
            this.somErro.play();

            if (this.vidas <= 0) {
            this.textoVidas.setText("Vidas: 0");
            this.scene.start("ecragameover", { puntajeFinal: this.puntaje });
            this.somWasted.play();
            return;
           
            }

            
        }

        // Actualiza textos
        this.textoPuntaje.setText('Puntos: ' + this.puntaje);



    }

    actualizarCorazones() {
        // Limpia los corazones anteriores
        this.corazones.clear(true, true);

        for (let i = 0; i < this.vidas; i++) {
            const corazon = this.add.image(120 + i * 40, 60, "corazon");
            corazon.setScale(0.05); // ajustá el tamaño según tu imagen
            corazon.setScrollFactor(0);
            this.corazones.add(corazon);
        }
    }

    actualizarHitbox() {
        const cantidad = this.ingredientesRecolectados.length;
        const nuevaAltura = 30 + cantidad * 20;
        const nuevoOffsetY = 90 - nuevaAltura;

        if (this.gatito.body) {
            this.gatito.body.setSize(150, nuevaAltura);
            this.gatito.body.setOffset(100, nuevoOffsetY);
        }
    }


}
