// =========================================================
// sw.js  (Service Worker)
// Es un "ayudante" que el navegador deja corriendo aparte de la página.
// Sirve para dos cosas:
//   1) Que el celular reconozca el juego como app y ofrezca instalarlo.
//   2) Guardar una copia de los archivos del juego (caché) para que abra
//      aunque no haya internet.
// Está en la carpeta principal (no en Codigo/) para que cuide TODO el sitio:
// un service worker solo controla su carpeta y las de adentro.
// =========================================================

// Nombre de la caja donde se guardan los archivos.
// IMPORTANTE: cada vez que cambies el juego y lo vuelvas a subir,
// cambia este número (v2, v3...). Así los celulares tiran la copia vieja.
const CACHE = "aquarescate-v2";

// Lista de archivos que se guardan desde la primera visita.
// (Las rutas son relativas a donde está este archivo, la carpeta principal)
const ARCHIVOS = [
    "./",
    "./Codigo/",
    "./Codigo/style.css",
    "./Codigo/js/config.js",
    "./Codigo/js/herramientas.js",
    "./Codigo/js/teclado.js",
    "./Codigo/js/joystick.js",
    "./Codigo/js/escenario.js",
    "./Codigo/js/lancha.js",
    "./Codigo/js/basura.js",
    "./Codigo/js/peces.js",
    "./Codigo/js/jefe.js",
    "./Codigo/js/marcador.js",
    "./Codigo/js/niveles.js",
    "./Codigo/js/pantallaFinal.js",
    "./Codigo/js/instalar.js",
    "./Codigo/js/juego.js",
    "./datos.json",
    "./manifest.webmanifest",
    "./img/arbol.png",
    "./img/bolsa.png",
    "./img/botella.png",
    "./img/corazon.png",
    "./img/envase.png",
    "./img/explosion.png",
    "./img/fondo.png",
    "./img/gota.png",
    "./img/icono-192.png",
    "./img/icono-512.png",
    "./img/icono-apple.png",
    "./img/jefe.png",
    "./img/jefe_enojado.png",
    "./img/jefe_lanzar.png",
    "./img/lancha.png",
    "./img/lata.png",
    "./img/pez1.png",
    "./img/pez2.png",
    "./img/pez3.png"
];

// "install" pasa una sola vez, cuando el navegador descarga este archivo nuevo.
// Abrimos la caja y guardamos todos los archivos de la lista.
self.addEventListener("install", function (evento) {
    evento.waitUntil(
        caches.open(CACHE).then(function (caja) {
            return caja.addAll(ARCHIVOS);
        })
    );
    self.skipWaiting(); // que el ayudante nuevo empiece a trabajar sin esperar
});

// "activate" pasa cuando el ayudante nuevo toma el control.
// Aquí borramos las cajas viejas (las que tienen otro nombre que CACHE).
self.addEventListener("activate", function (evento) {
    evento.waitUntil(
        caches.keys().then(function (nombres) {
            const borrados = [];
            for (let i = 0; i < nombres.length; i++) {
                if (nombres[i] !== CACHE) {
                    borrados.push(caches.delete(nombres[i]));
                }
            }
            return Promise.all(borrados);
        })
    );
    self.clients.claim(); // controlar también la página que ya está abierta
});

// "fetch" pasa cada vez que la página pide un archivo (imagen, js, css...).
// Estrategia "primero internet": si hay internet se usa el archivo nuevo
// (y se guarda una copia); si NO hay internet, se usa la copia guardada.
self.addEventListener("fetch", function (evento) {
    const pedido = evento.request;

    // Solo nos encargamos de pedidos GET de nuestro propio sitio.
    // Lo demás (por ejemplo la letra de Google Fonts) pasa normal.
    if (pedido.method !== "GET" || new URL(pedido.url).origin !== self.location.origin) {
        return;
    }

    evento.respondWith(
        fetch(pedido)
            .then(function (respuesta) {
                // Si llegó bien, guardamos una copia para cuando no haya internet
                if (respuesta.ok) {
                    const copia = respuesta.clone(); // una respuesta solo se puede leer una vez, por eso la copiamos
                    caches.open(CACHE).then(function (caja) {
                        caja.put(pedido, copia);
                    });
                }
                return respuesta;
            })
            .catch(function () {
                // Sin internet: buscamos el archivo en la caja
                return caches.match(pedido).then(function (guardado) {
                    if (guardado) {
                        return guardado;
                    }
                    // Si era una página (por ejemplo Codigo/index.html), damos la del juego
                    if (pedido.mode === "navigate") {
                        return caches.match("./Codigo/");
                    }
                    return Response.error();
                });
            })
    );
});
