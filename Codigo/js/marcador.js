// =========================================================
// marcador.js
// La barra de arriba del juego: nivel, meta, puntos, vidas (corazones) y contaminación.
// =========================================================

const textoNivel = document.getElementById("textoNivel");
const textoMeta = document.getElementById("textoMeta");
const textoPuntos = document.getElementById("puntos");
const datoVidas = document.getElementById("datoVidas");
const barraContaminacion = document.getElementById("barraContaminacion");
const textoContaminacion = document.getElementById("textoContaminacion");
// querySelectorAll regresa un ARREGLO con todos los elementos que tienen la clase "corazon"
const corazones = document.querySelectorAll(".corazon");

// Pasa los datos de la partida a la barra de arriba.
// Se llama en cada cuadro del juego, así siempre está al día (por ejemplo, el tiempo del nivel 2).
function actualizarMarcador() {
    const nivel = nivelEnJuego();

    textoNivel.textContent = "Nivel " + nivelActual + "/" + niveles.length;
    textoMeta.textContent = textoDeLaMeta();
    textoPuntos.textContent = puntos;

    // Los corazones solo se ven en los niveles que tienen vidas (del 2 en adelante)
    if (nivel.hayVidas) {
        datoVidas.classList.remove("oculto");
    } else {
        datoVidas.classList.add("oculto");
    }

    // La contaminación se ve en TODOS los niveles, porque se va sumando de un nivel a otro
    // (aunque en el nivel 2 no haya basura, ahí sigue la que juntaste antes).

    // Corazones: los que están "de más" se ven apagados
    for (let i = 0; i < corazones.length; i++) {
        if (i < vidas) {
            corazones[i].classList.remove("perdido");
        } else {
            corazones[i].classList.add("perdido");
        }
    }

    // Barra de contaminación: su ancho es el mismo porcentaje que la contaminación
    barraContaminacion.style.width = contaminacion + "%";
    textoContaminacion.textContent = contaminacion + "%";

    // Color de la barra: verde → amarillo → rojo
    if (contaminacion >= 70) {
        barraContaminacion.className = "liquido alta";
    } else if (contaminacion >= 40) {
        barraContaminacion.className = "liquido media";
    } else {
        barraContaminacion.className = "liquido";
    }
}
