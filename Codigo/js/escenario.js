// =========================================================
// escenario.js
// El fondo del juego: río, orillas, agua café y árboles.
// =========================================================

// Crear la imagen y decirle de qué archivo cargarse (src).
// El navegador la empieza a descargar desde que abre la página.
const imgFondo = new Image();
imgFondo.src = "../img/fondo.jpg"; // JPG: pesa mucho menos y el fondo no necesita transparencia

const imgArbol = new Image();
imgArbol.src = "../img/arbol.png";

function dibujarEscenario() {
    if (imagenLista(imgFondo)) {
        // Fondo: la imagen se estira para cubrir todo el canvas
        ctx.drawImage(imgFondo, 0, 0, canvas.width, canvas.height);
    } else {
        // Si todavía no hay imagen de fondo, pintamos con colores
        // Orilla izquierda (verde)
        ctx.fillStyle = "#4caf50";
        ctx.fillRect(0, 0, ANCHO_ORILLA, canvas.height);

        // Orilla derecha (verde): empieza donde termina el río
        ctx.fillRect(canvas.width - ANCHO_ORILLA, 0, ANCHO_ORILLA, canvas.height);

        // Río (azul): empieza donde termina la orilla izquierda
        // y su ancho es lo que sobra en medio de las dos orillas
        ctx.fillStyle = "#2196f3";
        ctx.fillRect(ANCHO_ORILLA, 0, canvas.width - ANCHO_ORILLA * 2, canvas.height);
    }

    // Agua café: encima del río pintamos un rectángulo café semitransparente.
    // globalAlpha es la transparencia (0 = invisible, 1 = sólido).
    // Entre más contaminación, más fuerte se ve el café (máximo 0.65 para que se siga viendo el agua).
    ctx.globalAlpha = (contaminacion / 100) * 0.65;
    ctx.fillStyle = "rgb(110, 75, 30)";
    ctx.fillRect(ANCHO_ORILLA, 0, canvas.width - ANCHO_ORILLA * 2, canvas.height);
    ctx.globalAlpha = 1; // regresamos a normal para que lo demás no salga transparente

    // Árboles en las orillas
    // Orilla izquierda
    dibujarObjeto(imgArbol, "🌳", 50, 60, 50);
    dibujarObjeto(imgArbol, "🌳", 70, 310, 50);
    dibujarObjeto(imgArbol, "🌳", 40, 510, 50);
    // Orilla derecha
    dibujarObjeto(imgArbol, "🌳", 700, 140, 50);
    dibujarObjeto(imgArbol, "🌳", 680, 380, 50);
    dibujarObjeto(imgArbol, "🌳", 710, 540, 50);
}
