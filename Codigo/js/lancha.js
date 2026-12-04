// =========================================================
// lancha.js
// La lancha del jugador: se mueve con el teclado y no puede salirse del agua.
// =========================================================

const imgLancha = new Image();
imgLancha.src = "../img/lancha.png";

// Una clase es un "molde". Este molde dice qué datos tiene la lancha
// (posición, tamaño, velocidad) y qué sabe hacer (moverse y dibujarse).
class Lancha {
    constructor(x, y, tamano, velocidad) {
        this.x = x;
        this.y = y;
        this.tamano = tamano;
        this.velocidad = velocidad; // cuántos pixeles avanza en cada vuelta del ciclo
    }

    mover() {
        // Moverse según las teclas presionadas
        if (teclas.arriba) {
            this.y = this.y - this.velocidad;
        }
        if (teclas.abajo) {
            this.y = this.y + this.velocidad;
        }
        if (teclas.izquierda) {
            this.x = this.x - this.velocidad;
        }
        if (teclas.derecha) {
            this.x = this.x + this.velocidad;
        }

        // Joystick del celular: joystick.x y joystick.y van de -1 a 1.
        // Si la palanca está a la mitad (0.5), la lancha va a la mitad de su velocidad;
        // si está en la orilla (1), va a toda velocidad. Si no se toca, valen 0 y no pasa nada.
        this.x = this.x + joystick.x * this.velocidad;
        this.y = this.y + joystick.y * this.velocidad;

        // Límites: la lancha no puede salirse del agua
        // Izquierda: no puede entrar a la orilla izquierda
        if (this.x < ANCHO_ORILLA) {
            this.x = ANCHO_ORILLA;
        }
        // Derecha: su lado derecho (x + tamano) no puede pasar donde empieza la orilla derecha
        if (this.x > canvas.width - ANCHO_ORILLA - this.tamano) {
            this.x = canvas.width - ANCHO_ORILLA - this.tamano;
        }
        // Arriba: no puede salirse por arriba del canvas
        if (this.y < 0) {
            this.y = 0;
        }
        // Abajo: su parte de abajo (y + tamano) no puede pasar del fondo del canvas
        if (this.y > canvas.height - this.tamano) {
            this.y = canvas.height - this.tamano;
        }
    }

    // Regresa la lancha a su lugar de inicio: abajo al centro
    // x = 365 para que quede centrada (400 es la mitad del canvas, menos la mitad de la lancha: 35)
    regresarAlInicio() {
        this.x = 365;
        this.y = 500;
    }

    dibujar() {
        dibujarObjeto(imgLancha, "🚣", this.x, this.y, this.tamano);
    }
}

// Creamos la lancha del jugador a partir del molde.
const lancha = new Lancha(365, 500, 70, 5);
