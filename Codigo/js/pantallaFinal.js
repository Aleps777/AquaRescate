// =========================================================
// pantallaFinal.js
// La ventana que aparece al ganar o perder,
// con un dato del cuidado del agua que se carga de datos.json con fetch.
// =========================================================

const pantallaFinal = document.getElementById("pantallaFinal");
const tarjetaFinal = document.getElementById("tarjetaFinal");
const iconoFinal = document.getElementById("iconoFinal");
const tituloFinal = document.getElementById("tituloFinal");
const mensajeFinal = document.getElementById("mensajeFinal");
const puntosFinal = document.getElementById("puntosFinal");
const basuraFinal = document.getElementById("basuraFinal");
const iconoDato = document.getElementById("iconoDato");
const textoDato = document.getElementById("textoDato");
const btnReiniciar = document.getElementById("btnReiniciar");

// Muestra la pantalla final.
// motivo puede ser: "gano", "contaminacion" o "vidas"
function mostrarPantallaFinal(motivo) {
    // Textos según cómo terminó la partida
    if (motivo === "gano") {
        iconoFinal.textContent = "🏆";
        tituloFinal.textContent = "¡Río limpio!";
        mensajeFinal.textContent = "¡Superaste los 5 niveles y Basurón desapareció! Gracias a ti el agua está limpia y los peces pueden nadar tranquilos.";
        tarjetaFinal.className = "tarjeta vidrio gano";
        btnReiniciar.textContent = "Jugar de nuevo";
    } else {
        if (motivo === "contaminacion") {
            iconoFinal.textContent = "🏭";
            mensajeFinal.textContent = "En el nivel " + nivelActual + " se escapó demasiada basura y el río se contaminó por completo.";
        } else {
            iconoFinal.textContent = "💔";
            mensajeFinal.textContent = "En el nivel " + nivelActual + " chocaste con demasiados peces. ¡Recuerda esquivarlos!";
        }
        tituloFinal.textContent = "Fin del juego";
        tarjetaFinal.className = "tarjeta vidrio perdio";
        btnReiniciar.textContent = "Reintentar nivel " + nivelActual;
    }

    puntosFinal.textContent = puntos;
    basuraFinal.textContent = puntos / 10; // cada basura vale 10 puntos

    cargarDatoDelAgua();

    // Mostrar la pantalla final encima del juego
    pantallaFinal.classList.remove("oculto");
    btnReiniciar.focus(); // así también se puede reiniciar con Enter
}

function ocultarPantallaFinal() {
    pantallaFinal.classList.add("oculto");
}

// ===== DATO DEL AGUA (fetch) =====

// Datos de respaldo: solo se usan si no se pudo leer datos.json
// (por ejemplo, si se abre index.html con doble clic en vez de con Live Server).
const datosRespaldo = [
    { icono: "🌧️", texto: "La basura que tiramos en la calle, la lluvia la arrastra al drenaje y termina en los ríos." },
    { icono: "🧴", texto: "Una botella de plástico puede tardar hasta 450 años en degradarse." },
    { icono: "🪥", texto: "Cierra la llave mientras te cepillas los dientes: puedes ahorrar muchos litros de agua." },
    { icono: "🐟", texto: "Los peces pueden comerse pedacitos de plástico y enfermarse. ¡Un río limpio es un río con vida!" }
];

// Número (posición en el arreglo) del último dato que se mostró.
// Empieza en -1 porque al principio todavía no se ha mostrado ninguno.
let ultimoDato = -1;

// Elige un dato al azar de la lista, pero que NO sea el mismo de la vez pasada, y lo muestra.
function mostrarDatoAlAzar(lista) {
    let numero = Math.floor(Math.random() * lista.length);

    // Si salió el mismo que la vez pasada, tomamos el siguiente.
    // El % (residuo) hace que después del último regrese al primero (0).
    if (numero === ultimoDato) {
        numero = (numero + 1) % lista.length;
    }
    ultimoDato = numero;

    const dato = lista[numero];
    iconoDato.textContent = dato.icono;
    textoDato.textContent = dato.texto;
}

// Pide el archivo datos.json, lo convierte a objeto de JavaScript y muestra un dato al azar.
function cargarDatoDelAgua() {
    textoDato.textContent = "Cargando dato...";

    fetch("../datos.json")
        .then(function (respuesta) {
            // La respuesta llega como texto; .json() la convierte a objeto
            return respuesta.json();
        })
        .then(function (info) {
            // info.datos es el arreglo de datos que escribimos en datos.json
            mostrarDatoAlAzar(info.datos);
        })
        .catch(function () {
            // Si algo falla, usamos los datos de respaldo (también al azar)
            console.log("No se pudo leer datos.json. ¿Abriste el juego con Live Server?");
            mostrarDatoAlAzar(datosRespaldo);
        });
}
