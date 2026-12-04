// =========================================================
// config.js
// Lo básico que usan todos los demás archivos:
// el canvas, las medidas del río y los datos de la partida.
// (Ya no se gana con 500 puntos: ahora se gana pasando los 5 niveles, ver niveles.js)
// (Este archivo se carga PRIMERO en index.html)
// =========================================================

// El canvas es la "hoja" y ctx es el "pincel" con el que dibujamos en ella
const canvas = document.getElementById("juego");
const ctx = canvas.getContext("2d");

// Ancho de cada orilla (pasto) en pixeles. El río queda en medio.
// Lo medimos en la imagen del fondo: el agua empieza más o menos en el pixel 145.
const ANCHO_ORILLA = 145;

// ===== DATOS DE LA PARTIDA =====
// Con cuántas vidas empieza la partida. Las vidas NO se recuperan al pasar de nivel.
const VIDAS_INICIALES = 5;

let puntos = 0;
let vidas = VIDAS_INICIALES;
let contaminacion = 0; // de 0 a 100 (%). Tampoco se limpia al pasar de nivel.
let jugando = false;   // true cuando el ciclo del juego ya está corriendo
