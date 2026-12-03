// =========================================================
// basura.js
// La basura que baja por el río: aparece arriba, la corriente la baja,
// si la recoges ganas puntos y si se escapa sube la contaminación.
// =========================================================

// Imágenes de la basura
const imgBotella = new Image();
imgBotella.src = "../img/botella.png";

const imgBolsa = new Image();
imgBolsa.src = "../img/bolsa.png";

const imgLata = new Image();
imgLata.src = "../img/lata.png";

const imgEnvase = new Image();
imgEnvase.src = "../img/envase.png";

// Arreglo con los 4 tipos de basura: cada uno tiene su imagen y su emoji de respaldo
const tiposBasura = [
    { imagen: imgBotella, emoji: "🧴" },
    { imagen: imgBolsa, emoji: "🛍️" },
    { imagen: imgLata, emoji: "🥫" },
    { imagen: imgEnvase, emoji: "🥡" }
];

// Arreglo con todas las basuras que están en el río en este momento
let basuras = [];

// Cada cuántos cuadros sale una basura nueva (60 cuadros ≈ 1 segundo). Cada nivel lo cambia.
let cuadrosParaBasura = 90;
let cuadrosDesdeUltimaBasura = 60; // empieza en 60 para que la primera basura salga rápido
// Qué tan rápido bajan las basuras nuevas (pixeles por cuadro). Cada nivel lo cambia.
let velocidadBasura = 1.5;
// Cuántos cuadros lleva el nivel (sirve para subir la dificultad del nivel 4)
let cuadrosJugados = 0;

// ===== CLASE BASURA =====
// Molde para cada basura que baja por el río.
class Basura {
    constructor() {
        this.tamano = 40;

        // x al azar, pero siempre dentro del agua:
        // Math.random() da un número entre 0 y 1, lo multiplicamos por el espacio libre del río
        // y le sumamos ANCHO_ORILLA para que empiece después de la orilla izquierda.
        const anchoRio = canvas.width - ANCHO_ORILLA * 2;
        this.x = ANCHO_ORILLA + Math.random() * (anchoRio - this.tamano);

        // Empieza justo arriba del canvas (fuera de la vista) para que se vea "entrar"
        this.y = -this.tamano;

        this.velocidad = velocidadBasura;  // hacia abajo (si es negativa, va hacia arriba)
        this.velocidadX = 0;               // de lado: la basura normal no se mueve de lado
        this.corriente = velocidadBasura;  // la rapidez con la que la corriente la lleva hacia abajo
        // (velocidadX y corriente solo cambian en la basura que sale volando cuando explota Basurón)

        // Elegir un tipo de basura al azar del arreglo tiposBasura
        // Math.floor quita los decimales: así sale 0, 1, 2 o 3
        const tipo = tiposBasura[Math.floor(Math.random() * tiposBasura.length)];
        this.imagen = tipo.imagen;
        this.emoji = tipo.emoji;
    }

    mover() {
        this.x = this.x + this.velocidadX;
        this.y = this.y + this.velocidad;

        // La corriente: poco a poco deja la basura a la velocidad del río.
        // Si va más lento (o va hacia arriba), la jala hacia abajo; si va más rápido, la frena.
        // La basura normal ya va a la velocidad de la corriente, así que no cambia.
        if (this.velocidad < this.corriente) {
            this.velocidad = this.velocidad + 0.05;
        } else if (this.velocidad > this.corriente) {
            this.velocidad = this.velocidad - 0.05;
        }

        // El agua la va frenando de lado: cada cuadro conserva el 98% de su velocidad
        this.velocidadX = this.velocidadX * 0.98;

        // Rebota en las orillas: si toca el pasto, se regresa al agua y cambia de dirección
        if (this.x < ANCHO_ORILLA) {
            this.x = ANCHO_ORILLA;
            this.velocidadX = -this.velocidadX;
        }
        if (this.x > canvas.width - ANCHO_ORILLA - this.tamano) {
            this.x = canvas.width - ANCHO_ORILLA - this.tamano;
            this.velocidadX = -this.velocidadX;
        }

        // Si sale volando hacia arriba y llega al borde de arriba, rebota hacia abajo
        if (this.y < 0 && this.velocidad < 0) {
            this.y = 0;
            this.velocidad = -this.velocidad;
        }
    }

    dibujar() {
        dibujarObjeto(this.imagen, this.emoji, this.x, this.y, this.tamano);
    }
}

// Hace salir una basura nueva arriba del río cada cierto tiempo
// (en el nivel del jefe no se usa: ahí la basura la avienta Basurón)
function generarBasura() {
    cuadrosDesdeUltimaBasura = cuadrosDesdeUltimaBasura + 1;
    if (cuadrosDesdeUltimaBasura >= cuadrosParaBasura) {
        basuras.push(new Basura());
        cuadrosDesdeUltimaBasura = 0;
    }
}

// Mueve cada basura y revisa si se recogió o se escapó.
function actualizarBasura() {
    // Recorremos el arreglo AL REVÉS (del último al primero) porque vamos a borrar
    // elementos con splice; si fuéramos hacia adelante, al borrar uno nos saltaríamos el siguiente.
    for (let i = basuras.length - 1; i >= 0; i--) {
        const basura = basuras[i];
        basura.mover();

        if (seTocan(lancha, basura)) {
            // La lancha la recogió: +10 puntos, cuenta para la meta del nivel y la quitamos del río
            puntos = puntos + 10;
            basuraDelNivel = basuraDelNivel + 1;
            basuras.splice(i, 1);
        } else if (basura.y > canvas.height) {
            // Se escapó por abajo: +10% de contaminación y la quitamos
            contaminacion = contaminacion + 10;
            if (contaminacion > 100) {
                contaminacion = 100;
            }
            basuras.splice(i, 1);
        }
    }
}

// Dificultad (solo en el nivel 4): cada 10 segundos (600 cuadros)
// la basura sale más seguido y baja más rápido
function subirDificultad() {
    cuadrosJugados = cuadrosJugados + 1;
    if (cuadrosJugados % 600 === 0) {
        if (cuadrosParaBasura > 35) {
            cuadrosParaBasura = cuadrosParaBasura - 10;
        }
        velocidadBasura = velocidadBasura + 0.3;
    }
}

function dibujarBasuras() {
    for (let i = 0; i < basuras.length; i++) {
        basuras[i].dibujar();
    }
}

// Quita toda la basura del río (se usa al empezar cada nivel).
// La rapidez de la basura la pone después cada nivel (en niveles.js).
function reiniciarBasura() {
    basuras = [];
    cuadrosDesdeUltimaBasura = 60;
    cuadrosJugados = 0;
}
