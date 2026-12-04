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
}

// keydown = cuando se aprieta una tecla, keyup = cuando se suelta
document.addEventListener("keydown", teclaPresionada);
document.addEventListener("keyup", teclaSoltada);

// ===== FLECHAS PARA CELULAR =====
// En el celular no hay teclado, así que hay 4 botones en la pantalla.
// Cada botón tiene data-direccion="arriba" (o "abajo", "izquierda", "derecha"),
// que es el mismo nombre que usa el objeto teclas. Así la lancha se mueve igual que con el teclado.
const botonesDireccion = document.querySelectorAll(".boton-direccion");

// Cuando se pone el dedo en un botón: esa dirección queda presionada
function presionarBoton(evento) {
    evento.preventDefault(); // evita que el celular haga zoom o seleccione texto
    // dataset.direccion lee el atributo data-direccion del botón que se tocó
    const direccion = evento.currentTarget.dataset.direccion;
    teclas[direccion] = true; // teclas["arriba"] es lo mismo que teclas.arriba
}

// Cuando se quita el dedo: esa dirección se suelta
function soltarBoton(evento) {
    const direccion = evento.currentTarget.dataset.direccion;
    teclas[direccion] = false;
}

// "pointer" sirve para dedo y para mouse.
// pointerdown = tocar, pointerup = soltar, pointerleave = el dedo se salió del botón,
// pointercancel = el celular canceló el toque (por ejemplo, llegó una notificación)
for (let i = 0; i < botonesDireccion.length; i++) {
    botonesDireccion[i].addEventListener("pointerdown", presionarBoton);
    botonesDireccion[i].addEventListener("pointerup", soltarBoton);
    botonesDireccion[i].addEventListener("pointerleave", soltarBoton);
    botonesDireccion[i].addEventListener("pointercancel", soltarBoton);
    // Evita el menú que sale al dejar el dedo presionado mucho tiempo
    botonesDireccion[i].addEventListener("contextmenu", function (evento) {
        evento.preventDefault();
    });
}
