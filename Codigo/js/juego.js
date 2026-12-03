// =========================================================
// juego.js
// El "director" del juego: el ciclo que se repite 60 veces por segundo,
// cómo se pasa de nivel, cómo se gana o se pierde, y los botones.
// (Este archivo se carga AL FINAL, porque usa cosas de todos los demás)
// =========================================================

const menu = document.getElementById("menu");
const btnJugar = document.getElementById("btnJugar");
const pantallaJuego = document.getElementById("pantallaJuego");

// Cómo terminó la última partida: "gano", "contaminacion" o "vidas"
let motivoFinal = "";

// ===== CICLO DEL JUEGO =====
// Se repite unas 60 veces por segundo: mover, borrar dibujando el fondo encima, y dibujar todo otra vez.
function cicloJuego() {
    const nivel = nivelEnJuego();

    // 1) Mover y revisar todo... pero si se está viendo la pantalla del nivel,
    //    el juego espera a que se pique el botón (no se mueve nada, solo se dibuja)
    if (esperandoBoton === false) {
        lancha.mover();

        // Cada nivel dice qué cosas salen en él
        if (nivel.hayBasura) {
            generarBasura();
        }
        if (nivel.subeDificultad) {
            subirDificultad();
        }
        if (nivel.hayJefe) {
            actualizarJefe(); // el jefe avienta su propia basura
        }
        actualizarBasura(); // mueve la basura que haya, venga de donde venga
        if (nivel.hayPeces) {
            actualizarPeces();
        }

        cuadrosDelNivel = cuadrosDelNivel + 1;
    }
    actualizarMarcador();

    // 2) Dibujar todo (el orden importa: lo último queda encima)
    dibujarEscenario();
    dibujarBasuras();
    dibujarPeces();
    dibujarJefe();    // encima de la basura, para que se vea que sale de él
    lancha.dibujar(); // va al final para que quede ENCIMA de todo

    // 3) ¿Se perdió, se pasó de nivel o se ganó?
    revisarFinDelNivel();

    // 4) Si se sigue jugando, pedimos la siguiente vuelta.
    // Si el juego terminó, ya no la pedimos y el ciclo se detiene (el dibujo se queda congelado).
    if (jugando) {
        requestAnimationFrame(cicloJuego); // "cuando estés listo, vuelve a llamar a cicloJuego"
    }
}

// ===== PERDER, PASAR DE NIVEL O GANAR =====
function revisarFinDelNivel() {
    // Primero revisamos si se perdió: así, si la última basura se escapa justo
    // cuando desaparece el jefe, cuenta como perder y no como ganar.
    if (contaminacion >= 100) {
        terminarJuego("contaminacion");
    } else if (vidas <= 0) {
        terminarJuego("vidas");
    } else if (nivelCompletado()) {
        if (nivelActual === niveles.length) {
            terminarJuego("gano"); // era el último nivel (el jefe)
        } else {
            pasarAlSiguienteNivel();
        }
    }
}

// motivo puede ser: "gano", "contaminacion" o "vidas"
function terminarJuego(motivo) {
    jugando = false;          // esto detiene el ciclo del juego
    motivoFinal = motivo;
    soltarTodasLasTeclas();   // por si el jugador tenía una tecla apretada al terminar
    mostrarPantallaFinal(motivo);
}

// ===== EMPEZAR / REINTENTAR =====
// Muestra la pantalla del juego y arranca el ciclo
function mostrarJuego() {
    menu.classList.add("oculto");
    ocultarPantallaFinal();
    pantallaJuego.classList.remove("oculto");

    // Solo arrancamos el ciclo si no está corriendo; si se arrancara dos veces, todo iría al doble de velocidad
    if (jugando === false) {
        jugando = true;
        cicloJuego();
    }

    // Ahora que ya se ve la pantalla del juego, ponemos el foco en el botón del nivel
    // (antes estaba escondida y el navegador no deja enfocar cosas escondidas)
    btnComenzarNivel.focus();
}

// Botón "Jugar" del menú (y "Jugar de nuevo" después de ganar):
// desde el nivel 1, con 0 puntos, todas las vidas y el río limpio
function jugarDesdeElPrincipio() {
    puntos = 0;
    vidas = VIDAS_INICIALES;
    contaminacion = 0;
    iniciarNivel(1);
    mostrarJuego();
    console.log("¡Juego iniciado!");
}

// Después de perder: repite el MISMO nivel, con los puntos, vidas y contaminación
// que tenías al empezarlo (lo que perdiste en el intento fallido no cuenta)
function reintentarNivel() {
    puntos = puntosAlEmpezarNivel;
    vidas = vidasAlEmpezarNivel;
    contaminacion = contaminacionAlEmpezarNivel;
    iniciarNivel(nivelActual);
    mostrarJuego();
}

// El botón de la pantalla final hace una cosa u otra según cómo terminó la partida
function botonFinalPresionado() {
    if (motivoFinal === "gano") {
        jugarDesdeElPrincipio();
    } else {
        reintentarNivel();
    }
}

btnJugar.addEventListener("click", jugarDesdeElPrincipio);
btnReiniciar.addEventListener("click", botonFinalPresionado);
