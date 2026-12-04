// =========================================================
// joystick.js
// Joystick para jugar en celular: pones el dedo en el círculo y arrastras la palanca.
// Entre más lejos del centro la arrastras, más rápido va la lancha.
// (Solo se ve en pantallas táctiles; en la PC se sigue usando el teclado)
// =========================================================

const baseJoystick = document.getElementById("joystick");
const palanca = document.getElementById("palanca");

// Cuántos pixeles se puede alejar la palanca del centro
const RADIO_JOYSTICK = 45;

// Hacia dónde apunta el joystick. x e y van de -1 a 1:
//   x = -1 izquierda, x = 1 derecha, y = -1 arriba, y = 1 abajo, (0, 0) = quieto
// La lancha lee estos números en su método mover().
const joystick = {
    x: 0,
    y: 0,
    activo: false // true mientras hay un dedo en el joystick
};

// Centro del joystick en la pantalla (se calcula al tocarlo)
let centroJoystickX = 0;
let centroJoystickY = 0;

// Al poner el dedo en el joystick
function empezarJoystick(evento) {
    evento.preventDefault(); // evita que el celular haga zoom o mueva la página

    // "Capturar" el dedo: así seguimos recibiendo sus movimientos aunque se salga del círculo
    baseJoystick.setPointerCapture(evento.pointerId);

    // getBoundingClientRect dice dónde está el círculo en la pantalla;
    // su centro es la esquina + la mitad del ancho (y del alto)
    const caja = baseJoystick.getBoundingClientRect();
    centroJoystickX = caja.left + caja.width / 2;
    centroJoystickY = caja.top + caja.height / 2;

    joystick.activo = true;
    baseJoystick.classList.add("activo");
    moverJoystick(evento);
}

// Mientras se arrastra el dedo
function moverJoystick(evento) {
    if (joystick.activo === false) {
        return; // no hay dedo en el joystick
    }

    // Qué tan lejos está el dedo del centro, de lado (dx) y hacia arriba/abajo (dy)
    let dx = evento.clientX - centroJoystickX;
    let dy = evento.clientY - centroJoystickY;

    // Distancia en línea recta (teorema de Pitágoras)
    const distancia = Math.sqrt(dx * dx + dy * dy);

    // Si el dedo se alejó más que el radio, dejamos la palanca en la orilla del círculo
    // (achicamos dx y dy en la misma proporción para que siga apuntando hacia el dedo)
    if (distancia > RADIO_JOYSTICK) {
        dx = dx / distancia * RADIO_JOYSTICK;
        dy = dy / distancia * RADIO_JOYSTICK;
    }

    // Mover la bolita en la pantalla
    palanca.style.transform = "translate(" + dx + "px, " + dy + "px)";

    // Pasarlo a números de -1 a 1 para la lancha
    joystick.x = dx / RADIO_JOYSTICK;
    joystick.y = dy / RADIO_JOYSTICK;
}

// Al quitar el dedo: la palanca regresa al centro y la lancha se detiene
function soltarJoystick() {
    joystick.activo = false;
    joystick.x = 0;
    joystick.y = 0;
    palanca.style.transform = "translate(0px, 0px)";
    baseJoystick.classList.remove("activo");
}

// "pointer" sirve para dedo y para mouse.
// pointerdown = tocar, pointermove = arrastrar, pointerup = soltar,
// pointercancel = el celular canceló el toque (por ejemplo, llegó una notificación)
baseJoystick.addEventListener("pointerdown", empezarJoystick);
baseJoystick.addEventListener("pointermove", moverJoystick);
baseJoystick.addEventListener("pointerup", soltarJoystick);
baseJoystick.addEventListener("pointercancel", soltarJoystick);

// Evita el menú que sale al dejar el dedo presionado mucho tiempo
baseJoystick.addEventListener("contextmenu", function (evento) {
    evento.preventDefault();
});
