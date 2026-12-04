// =========================================================
// teclado.js
// Controles: flechas o W A S D.
// =========================================================

// Guardamos qué teclas están presionadas EN ESTE MOMENTO.
// Así se pueden presionar dos a la vez (por ejemplo arriba + derecha = diagonal).
const teclas = {
    arriba: false,
    abajo: false,
    izquierda: false,
    derecha: false
};

// Marca una tecla como presionada (true) o soltada (false).
function cambiarTecla(evento, presionada) {
    // toLowerCase() convierte a minúsculas: así "W" y "w" cuentan igual (por si está activado Bloq Mayús)
    const tecla = evento.key.toLowerCase();

    // Las flechas mueven la página hacia abajo/arriba; con preventDefault() evitamos eso
    if (tecla === "arrowup" || tecla === "arrowdown" || tecla === "arrowleft" || tecla === "arrowright") {
        evento.preventDefault();
    }

    if (tecla === "arrowup" || tecla === "w") {
        teclas.arriba = presionada;
    }
    if (tecla === "arrowdown" || tecla === "s") {
        teclas.abajo = presionada;
    }
    if (tecla === "arrowleft" || tecla === "a") {
        teclas.izquierda = presionada;
    }
    if (tecla === "arrowright" || tecla === "d") {
        teclas.derecha = presionada;
    }
}

function teclaPresionada(evento) {
    cambiarTecla(evento, true);
}

function teclaSoltada(evento) {
    cambiarTecla(evento, false);
}

// Suelta todas las teclas (se usa cuando termina la partida)
function soltarTodasLasTeclas() {
    teclas.arriba = false;
    teclas.abajo = false;
    teclas.izquierda = false;
    teclas.derecha = false;

    // También soltamos el joystick del celular (está en joystick.js).
    // Se puede usar aunque joystick.js se cargue después, porque esta función
    // no se ejecuta al cargar la página, sino hasta que empieza o termina un nivel.
    soltarJoystick();
}

// keydown = cuando se aprieta una tecla, keyup = cuando se suelta
document.addEventListener("keydown", teclaPresionada);
document.addEventListener("keyup", teclaSoltada);
