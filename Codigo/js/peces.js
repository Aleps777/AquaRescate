// =========================================================
// peces.js
// Los peces cruzan el río de un lado al otro.
// Si la lancha choca con uno, pierde una vida y el pez desaparece.
// =========================================================

// Imágenes de los peces (todas miran hacia la DERECHA)
const imgPez1 = new Image();
imgPez1.src = "../img/pez1.png";

const imgPez2 = new Image();
imgPez2.src = "../img/pez2.png";

const imgPez3 = new Image();
imgPez3.src = "../img/pez3.png";

const tiposPez = [
    { imagen: imgPez1, emoji: "🐠" },
    { imagen: imgPez2, emoji: "🐟" },
    { imagen: imgPez3, emoji: "🐡" }
];

// Arreglo con los peces que están en el río ahora
let peces = [];
let maxPeces = 3;            // cuántos peces puede haber a la vez (cada nivel lo cambia)
let cuadrosParaPez = 180;    // cada cuántos cuadros sale un pez, si hay lugar (cada nivel lo cambia)
let cuadrosDesdeUltimoPez = 0;

// ===== CLASE PEZ =====
// Molde para cada pez.
class Pez {
    constructor() {
        this.tamano = 50;

        // Velocidad al azar entre 1.5 y 3 pixeles por cuadro
        this.velocidad = 1.5 + Math.random() * 1.5;

        // Altura al azar en cualquier parte del río (también hasta abajo, donde empieza la lancha,
        // para que en el nivel 2 no se pueda ganar quedándose quieto)
        this.y = Math.random() * (canvas.height - this.tamano);

        // Lanzamos una "moneda": la mitad de las veces nada a la derecha y la otra mitad a la izquierda
        if (Math.random() < 0.5) {
            this.direccion = 1;  // 1 = hacia la derecha
            this.x = ANCHO_ORILLA; // empieza en la orilla izquierda
        } else {
            this.direccion = -1; // -1 = hacia la izquierda
            this.x = canvas.width - ANCHO_ORILLA - this.tamano; // empieza en la orilla derecha
        }

        // Elegir un pez al azar
        const tipo = tiposPez[Math.floor(Math.random() * tiposPez.length)];
        this.imagen = tipo.imagen;
        this.emoji = tipo.emoji;
    }

    mover() {
        // Si direccion es 1 suma (va a la derecha); si es -1 resta (va a la izquierda)
        this.x = this.x + this.velocidad * this.direccion;
    }

    // Regresa true cuando el pez ya llegó a la otra orilla
    llegoAlOtroLado() {
        if (this.direccion === 1) {
            return this.x > canvas.width - ANCHO_ORILLA - this.tamano;
        } else {
            return this.x < ANCHO_ORILLA;
        }
    }

    dibujar() {
        if (this.direccion === 1) {
            // Hacia la derecha: la imagen ya mira a la derecha, se dibuja normal
            dibujarObjeto(this.imagen, this.emoji, this.x, this.y, this.tamano);
        } else {
            // Hacia la izquierda: hay que voltear la imagen como en un espejo.
            // save() guarda cómo estaba el pincel, para regresarlo igual con restore().
            ctx.save();
            // Movemos el punto (0,0) del pincel al lado DERECHO del pez...
            ctx.translate(this.x + this.tamano, this.y);
            // ...y scale(-1, 1) voltea todo de izquierda a derecha (como un espejo)
            ctx.scale(-1, 1);
            dibujarObjeto(this.imagen, this.emoji, 0, 0, this.tamano);
            ctx.restore();
        }
    }
}

// Todo lo que pasa con los peces en cada cuadro
function actualizarPeces() {
    // 1) ¿Toca que salga un pez nuevo? (solo si hay menos de maxPeces)
    cuadrosDesdeUltimoPez = cuadrosDesdeUltimoPez + 1;
    if (cuadrosDesdeUltimoPez >= cuadrosParaPez && peces.length < maxPeces) {
        peces.push(new Pez());
        cuadrosDesdeUltimoPez = 0;
    }

    // 2) Mover cada pez y revisar si chocó con la lancha o ya cruzó el río
    // (al revés, porque vamos a borrar con splice)
    for (let i = peces.length - 1; i >= 0; i--) {
        const pez = peces[i];
        pez.mover();

        if (seTocan(lancha, pez)) {
            // Chocó con la lancha: -1 vida y el pez desaparece
            vidas = vidas - 1;
            if (vidas < 0) {
                vidas = 0;
            }
            peces.splice(i, 1);
        } else if (pez.llegoAlOtroLado()) {
            // Ya cruzó: lo quitamos del río
            peces.splice(i, 1);
        }
    }
}

function dibujarPeces() {
    for (let i = 0; i < peces.length; i++) {
        peces[i].dibujar();
    }
}

// Quita todos los peces del río (se usa al empezar cada nivel)
function reiniciarPeces() {
    peces = [];
    cuadrosDesdeUltimoPez = 0;
}
