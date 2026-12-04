// =========================================================
// instalar.js
// Convierte el juego en una "app" para el celular (PWA).
//   1) Registra el service worker (sw.js), que guarda los archivos del juego.
//   2) En Android (Chrome): muestra el botón "Instalar app" en el menú.
//   3) En iPhone: Safari no tiene botón para instalar, así que mostramos
//      un aviso que explica cómo agregarlo a la pantalla de inicio.
// Si el juego ya está instalado y abierto como app, no se muestra nada.
// =========================================================

const btnInstalar = document.getElementById("btnInstalar");
const avisoIphone = document.getElementById("avisoIphone");
const avisoAndroid = document.getElementById("avisoAndroid");

// Aquí guardamos el "permiso para instalar" que nos da el navegador
let eventoInstalar = null;

// ---------- 1) Registrar el service worker ----------
// "serviceWorker in navigator" revisa si el navegador lo soporta.
// La ruta "../sw.js" es porque sw.js está en la carpeta principal, no en Codigo/.
// (Solo funciona con https o en localhost; si abres el archivo con doble clic no pasa nada.)
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("../sw.js").catch(function (error) {
        console.log("No se pudo registrar el service worker:", error);
    });
}

// ---------- ¿Ya está instalada? ----------
// Cuando el juego se abre desde el ícono de la app, el modo es "standalone"
// (sin la barra del navegador). En iPhone se revisa con navigator.standalone.
function yaEstaInstalada() {
    if (window.matchMedia("(display-mode: standalone)").matches) {
        return true;
    }
    if (navigator.standalone === true) {
        return true;
    }
    return false;
}

// ---------- ¿Es un iPhone o iPad? ----------
// userAgent es un texto que dice qué aparato y navegador se está usando.
function esIphone() {
    const aparato = navigator.userAgent.toLowerCase();
    if (aparato.includes("iphone") || aparato.includes("ipad") || aparato.includes("ipod")) {
        return true;
    }
    return false;
}

// ---------- 2) Botón de instalar (Android / Chrome) ----------
// El navegador lanza el evento "beforeinstallprompt" cuando el juego
// cumple todo para ser app (manifest + íconos + service worker).
function guardarPermisoInstalar(evento) {
    evento.preventDefault();       // que no salga el aviso del navegador solo; lo abrimos con nuestro botón
    eventoInstalar = evento;       // lo guardamos para usarlo al picar el botón
    btnInstalar.classList.remove("oculto");
    avisoAndroid.classList.add("oculto"); // ya hay botón, no hace falta el aviso
}

// Al picar "Instalar app": sale la ventanita del celular que pregunta si instalar
function instalarApp() {
    if (eventoInstalar === null) {
        return; // todavía no hay permiso
    }
    eventoInstalar.prompt();
    // El permiso solo se puede usar una vez, así que lo borramos y escondemos el botón
    eventoInstalar = null;
    btnInstalar.classList.add("oculto");
}

// Cuando ya se instaló, escondemos el botón para siempre
function appInstalada() {
    eventoInstalar = null;
    btnInstalar.classList.add("oculto");
    avisoAndroid.classList.add("oculto");
}

window.addEventListener("beforeinstallprompt", guardarPermisoInstalar);
window.addEventListener("appinstalled", appInstalada);
btnInstalar.addEventListener("click", instalarApp);

// ---------- 3) Aviso para iPhone ----------
if (esIphone() && yaEstaInstalada() === false) {
    avisoIphone.classList.remove("oculto");
}

// ---------- 4) Aviso para otros celulares (Samsung Internet, Firefox...) ----------
// Algunos navegadores nunca lanzan "beforeinstallprompt", así que nuestro
// botón no aparece. Esperamos 3 segundos: si es un celular (pantalla táctil),
// no es iPhone, no está instalada y no llegó el permiso, mostramos cómo
// instalarla desde el menú del navegador.
function revisarAvisoAndroid() {
    const esCelular = window.matchMedia("(pointer: coarse)").matches;
    if (esCelular && esIphone() === false && yaEstaInstalada() === false && eventoInstalar === null) {
        avisoAndroid.classList.remove("oculto");
    }
}

setTimeout(revisarAvisoAndroid, 3000);
