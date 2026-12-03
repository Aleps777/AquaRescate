// =========================================================
// herramientas.js
// Funciones de ayuda que usan varios objetos del juego
// (la lancha, la basura, los peces y el escenario).
// =========================================================

// Regresa true si la imagen ya se descargó bien.
// complete = ya terminó de intentar cargarla.
// naturalWidth > 0 = sí encontró el archivo (si no existe, su ancho es 0).
function imagenLista(imagen) {
    return imagen.complete && imagen.naturalWidth > 0;
}

// Dibuja un objeto del juego en (x, y) con el tamaño indicado.
// Si su imagen ya está lista, dibuja la imagen; si no, dibuja el emoji.
function dibujarObjeto(imagen, emoji, x, y, tamano) {
    if (imagenLista(imagen)) {
        ctx.drawImage(imagen, x, y, tamano, tamano);
    } else {
        ctx.font = tamano + "px Arial";
        ctx.textBaseline = "top"; // así el emoji también empieza en (x, y), igual que la imagen
        ctx.fillText(emoji, x, y);
    }
}

// Regresa true si dos objetos (la lancha y una basura, por ejemplo) se están tocando.
// Revisa que los dos cuadros se encimen a lo ancho Y a lo alto.
// El margen hace la caja un poco más chica que la imagen, porque las imágenes
// tienen espacio transparente alrededor (y los remos de la lancha no deben contar).
function seTocan(a, b) {
    const margen = 12;
    return a.x + margen < b.x + b.tamano &&
        a.x + a.tamano - margen > b.x &&
        a.y + margen < b.y + b.tamano &&
        a.y + a.tamano - margen > b.y;
}
