// =========================================================
// niveles.js
// Los 5 niveles del juego. Cada nivel es un objeto que dice
// qué cosas salen en él y qué hay que hacer para pasarlo.
// =========================================================

// Arreglo con los 5 niveles (igual que tiposBasura, pero con más datos).
//   hayBasura      → ¿baja basura por el río?
//   hayPeces       → ¿cruzan peces?
//   hayVidas       → ¿se ven los corazones?
//   hayJefe        → ¿sale el jefe final?
//   subeDificultad → ¿la basura se va haciendo más rápida con el tiempo?
//   meta           → qué hay que hacer para pasar: "basura", "tiempo" o "jefe"
//   cantidad       → cuántas basuras recoger, o cuántos segundos aguantar
const niveles = [
    {
        titulo: "Recoge la basura",
        texto: "Atrapa 10 basuras antes de que se escapen río abajo.",
        hayBasura: true, hayPeces: false, hayVidas: false, hayJefe: false, subeDificultad: false,
        meta: "basura", cantidad: 10,
        cuadrosParaBasura: 90, velocidadBasura: 1.5,
        cuadrosParaPez: 180, maxPeces: 0
    },
    {
        titulo: "¡Cuidado con los peces!",
        texto: "Ya no hay basura, pero ahora tienes 5 vidas para TODO el juego. Esquiva los peces durante 20 segundos.",
        hayBasura: false, hayPeces: true, hayVidas: true, hayJefe: false, subeDificultad: false,
        meta: "tiempo", cantidad: 20,
        cuadrosParaBasura: 90, velocidadBasura: 1.5,
        cuadrosParaPez: 55, maxPeces: 5
    },
    {
        titulo: "Basura y peces",
        texto: "Ahora todo junto: recoge 12 basuras sin chocar con los peces.",
        hayBasura: true, hayPeces: true, hayVidas: true, hayJefe: false, subeDificultad: false,
        meta: "basura", cantidad: 12,
        cuadrosParaBasura: 85, velocidadBasura: 1.7,
        cuadrosParaPez: 150, maxPeces: 3
    },
    {
        titulo: "El río completo",
        texto: "Recoge 20 basuras. ¡Cada vez bajarán más rápido!",
        hayBasura: true, hayPeces: true, hayVidas: true, hayJefe: false, subeDificultad: true,
        meta: "basura", cantidad: 20,
        cuadrosParaBasura: 80, velocidadBasura: 1.8,
        cuadrosParaPez: 140, maxPeces: 3
    },
    {
        titulo: "Basurón",
        texto: "El monstruo de la contaminación está hecho de basura. Cada vez que te avienta una, se hace más chico. ¡Atrápalas todas! Y cuidado: al final explota y avienta basura hacia todos lados.",
        hayBasura: false, hayPeces: true, hayVidas: true, hayJefe: true, subeDificultad: false,
        meta: "jefe", cantidad: 0,
        cuadrosParaBasura: 90, velocidadBasura: 2.2,
        cuadrosParaPez: 220, maxPeces: 2
    }
];

// ===== DATOS DEL NIVEL QUE SE ESTÁ JUGANDO =====
let nivelActual = 1;          // 1, 2, 3, 4 o 5
let basuraDelNivel = 0;       // basuras recogidas SOLO en este nivel
let cuadrosDelNivel = 0;      // cuántos cuadros lleva este nivel (60 cuadros ≈ 1 segundo)
// Cómo estaba la partida al empezar el nivel. Si pierdes y reintentas,
// regresas a estos valores (no a los del principio del juego).
let puntosAlEmpezarNivel = 0;
let vidasAlEmpezarNivel = VIDAS_INICIALES;
let contaminacionAlEmpezarNivel = 0;

// Antes de cada nivel aparece una pantalla con un botón.
// Mientras esperandoBoton sea true, el juego está en pausa (nada se mueve).
let esperandoBoton = false;

const avisoNivel = document.getElementById("avisoNivel");
const avisoSuperado = document.getElementById("avisoSuperado");
const avisoResumen = document.getElementById("avisoResumen");
const resumenPuntos = document.getElementById("resumenPuntos");
const resumenVidas = document.getElementById("resumenVidas");
const resumenContaminacion = document.getElementById("resumenContaminacion");
const avisoNumero = document.getElementById("avisoNumero");
const avisoTitulo = document.getElementById("avisoTitulo");
const avisoTexto = document.getElementById("avisoTexto");
const btnComenzarNivel = document.getElementById("btnComenzarNivel");

// Regresa el objeto del nivel que se está jugando.
// Le restamos 1 porque los arreglos empiezan en 0: el nivel 1 está en niveles[0].
function nivelEnJuego() {
    return niveles[nivelActual - 1];
}

// Prepara todo para jugar el nivel indicado (del 1 al 5).
// Los puntos, las vidas y la contaminación se conservan de un nivel a otro:
// aquí NO los regresamos a su valor inicial, solo los anotamos.
function iniciarNivel(numero) {
    nivelActual = numero;
    const nivel = nivelEnJuego();

    puntosAlEmpezarNivel = puntos;
    vidasAlEmpezarNivel = vidas;
    contaminacionAlEmpezarNivel = contaminacion;
    basuraDelNivel = 0;
    cuadrosDelNivel = 0;

    // Quitar la basura y los peces que hayan quedado, y poner los valores de este nivel
    reiniciarBasura();
    cuadrosParaBasura = nivel.cuadrosParaBasura;
    velocidadBasura = nivel.velocidadBasura;

    reiniciarPeces();
    cuadrosParaPez = nivel.cuadrosParaPez;
    maxPeces = nivel.maxPeces;

    // El jefe solo existe en el nivel que lo tiene; en los demás vale null (= no hay)
    if (nivel.hayJefe) {
        jefe = new Jefe();
    } else {
        jefe = null;
    }

    // Quitar el temblor de la explosión, por si se reintenta el nivel del jefe
    marco.classList.remove("temblor");

    lancha.regresarAlInicio();
    mostrarAvisoNivel();
    actualizarMarcador();
}

// Pasa al nivel que sigue y avisa que el anterior se superó
function pasarAlSiguienteNivel() {
    const superado = nivelActual;
    iniciarNivel(nivelActual + 1);
    avisoSuperado.textContent = "✔ ¡Nivel " + superado + " superado!";

    // Mostrar cómo vas, porque las vidas y la contaminación pasan al siguiente nivel
    resumenPuntos.textContent = puntos;
    resumenVidas.textContent = vidas;
    resumenContaminacion.textContent = contaminacion + "%";
    avisoResumen.classList.remove("oculto");
}

// Regresa true cuando ya se cumplió la meta del nivel
function nivelCompletado() {
    const nivel = nivelEnJuego();

    if (nivel.meta === "basura") {
        return basuraDelNivel >= nivel.cantidad;
    } else if (nivel.meta === "tiempo") {
        return cuadrosDelNivel >= nivel.cantidad * 60; // segundos × 60 = cuadros
    } else {
        // Jefe: hay que hacerlo desaparecer Y que ya no quede basura en el río
        return jefe.derrotado() && basuras.length === 0;
    }
}

// Texto que se ve en el marcador para saber cuánto falta
function textoDeLaMeta() {
    const nivel = nivelEnJuego();

    if (nivel.meta === "basura") {
        return "🗑️ " + basuraDelNivel + " / " + nivel.cantidad;
    } else if (nivel.meta === "tiempo") {
        // Math.ceil redondea hacia arriba, para que no diga "0 s" antes de terminar
        const segundosQueFaltan = Math.ceil((nivel.cantidad * 60 - cuadrosDelNivel) / 60);
        return "⏱️ " + segundosQueFaltan + " s";
    } else if (jefe.derrotado()) {
        // Ya explotó: falta atrapar la basura que salió volando
        return "🧹 Quedan " + basuras.length;
    } else {
        return "👾 " + jefe.porcentajeVida() + "%";
    }
}

// ===== PANTALLA ENTRE NIVELES =====
function mostrarAvisoNivel() {
    const nivel = nivelEnJuego();

    if (nivel.hayJefe) {
        avisoNumero.textContent = "¡Jefe final!";
        avisoNivel.className = "aviso-nivel jefe"; // al poner className se quita "oculto"
        btnComenzarNivel.textContent = "¡A pelear!";
    } else {
        avisoNumero.textContent = "Nivel " + nivelActual + " de " + niveles.length;
        avisoNivel.className = "aviso-nivel";
        btnComenzarNivel.textContent = "Comenzar nivel " + nivelActual;
    }
    avisoTitulo.textContent = nivel.titulo;
    avisoTexto.textContent = nivel.texto;

    // pasarAlSiguienteNivel llena estas dos partes; al empezar o reintentar van vacías
    avisoSuperado.textContent = "";
    avisoResumen.classList.add("oculto");

    // El juego se pausa hasta que se pique el botón.
    // Soltamos las teclas para que la lancha no siga avanzando sola al continuar.
    esperandoBoton = true;
    soltarTodasLasTeclas();
    btnComenzarNivel.focus(); // así también se puede continuar con Enter o Espacio
}

// Se llama al picar el botón: esconde la pantalla y el juego sigue
function comenzarNivel() {
    avisoNivel.classList.add("oculto");
    esperandoBoton = false;
}

btnComenzarNivel.addEventListener("click", comenzarNivel);
