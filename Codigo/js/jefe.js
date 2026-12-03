// =========================================================
// jefe.js
// Basurón, el jefe final (nivel 5). Está hecho de la basura que tira:
// cada vez que lanza una, se hace más chico, hasta que EXPLOTA
// y avienta su última basura hacia todos lados.
// =========================================================

// ===== IMÁGENES DE BASURÓN =====
// Son "poses" del mismo monstruo. Cambiando de imagen se ve como una animación.
// Si alguna no existe todavía, se usa jefe.png; si tampoco existe jefe.png,
// se dibuja con figuras (ver dibujarMonstruo).
const imgJefe = new Image();          // pose normal, flotando
imgJefe.src = "../img/jefe.png";

const imgJefeLanzar = new Image();    // pose de cuando escupe/avienta una basura
imgJefeLanzar.src = "../img/jefe_lanzar.png";

const imgJefeEnojado = new Image();   // pose de cuando ya le queda poca vida
imgJefeEnojado.src = "../img/jefe_enojado.png";

const imgExplosion = new Image();     // la nube de la explosión
imgExplosion.src = "../img/explosion.png";

// ===== MEDIDAS Y TIEMPOS =====
const TAMANO_JEFE = 170;          // tamaño al empezar (pixeles)
const TAMANO_MINIMO_JEFE = 40;    // al llegar a este tamaño, explota
const ENCOGE_POR_BASURA = 5;      // cuánto se encoge con cada basura: (170 - 40) / 5 = 26 basuras

const CUADROS_LANZANDO = 18;      // cuántos cuadros dura la pose de lanzar (18 ≈ 0.3 segundos)
const CUADROS_EXPLOSION = 45;     // cuántos cuadros dura la nube de la explosión (≈ 0.75 s)
const BASURAS_EXPLOSION = 10;     // cuántas basuras salen volando al explotar
const VELOCIDAD_EXPLOSION = 4;    // qué tan fuerte salen volando
const CORRIENTE_EXPLOSION = 1.3;  // qué tan rápido las baja después la corriente

// El río completo, para poder hacerlo temblar cuando explota
const marco = document.getElementById("marco");

// null significa "no hay jefe" (en los niveles 1 a 4)
let jefe = null;

// ===== CLASE JEFE =====
class Jefe {
    constructor() {
        this.tamano = TAMANO_JEFE;
        this.x = canvas.width / 2 - this.tamano / 2; // empieza al centro
        this.y = 15;
        this.velocidad = 1.2;
        this.direccion = 1;              // 1 = derecha, -1 = izquierda (igual que los peces)
        this.cuadrosParaLanzar = 80;     // cada cuántos cuadros avienta una basura
        this.cuadrosDesdeLanzamiento = 0;

        this.cuadrosLanzando = 0;        // si es mayor que 0, está en la pose de lanzar
        this.exploto = false;            // true cuando ya explotó
        this.cuadrosExplosion = 0;       // cuánto le falta a la nube de la explosión
        this.centroX = 0;                // dónde explotó (para dibujar ahí la nube)
        this.centroY = 0;
    }

    // Va de un lado a otro del río; al tocar una orilla se da la vuelta
    mover() {
        this.x = this.x + this.velocidad * this.direccion;

        if (this.x < ANCHO_ORILLA) {
            this.x = ANCHO_ORILLA;
            this.direccion = 1;
        }
        if (this.x > canvas.width - ANCHO_ORILLA - this.tamano) {
            this.x = canvas.width - ANCHO_ORILLA - this.tamano;
            this.direccion = -1;
        }
    }

    lanzarBasura() {
        // Creamos una basura normal y la ponemos debajo del jefe, en medio
        const basura = new Basura();
        basura.x = this.x + this.tamano / 2 - basura.tamano / 2;
        basura.y = this.y + this.tamano - basura.tamano;
        basuras.push(basura);

        // Esa basura era un pedazo de él: se hace más chico.
        // Le sumamos la mitad a x para que se encoja hacia su centro y no hacia un lado.
        this.tamano = this.tamano - ENCOGE_POR_BASURA;
        this.x = this.x + ENCOGE_POR_BASURA / 2;

        // Entre más chico, más enojado: avienta más seguido y se mueve más rápido
        if (this.cuadrosParaLanzar > 40) {
            this.cuadrosParaLanzar = this.cuadrosParaLanzar - 2;
        }
        this.velocidad = this.velocidad + 0.08;

        // Empieza la animación de lanzar
        this.cuadrosLanzando = CUADROS_LANZANDO;

        // Si ya llegó al tamaño mínimo... ¡explota!
        if (this.derrotado()) {
            this.explotar();
        }
    }

    // Avienta BASURAS_EXPLOSION basuras en círculo, hacia todos lados
    explotar() {
        this.exploto = true;
        this.cuadrosExplosion = CUADROS_EXPLOSION;
        this.centroX = this.x + this.tamano / 2;
        this.centroY = this.y + this.tamano / 2;

        for (let i = 0; i < BASURAS_EXPLOSION; i++) {
            // Repartimos las basuras como las horas de un reloj: una vuelta completa
            // (Math.PI * 2) dividida entre el número de basuras. Cada una sale con otro ángulo.
            const angulo = (Math.PI * 2 / BASURAS_EXPLOSION) * i;

            const basura = new Basura();
            basura.x = this.centroX - basura.tamano / 2;
            basura.y = this.centroY - basura.tamano / 2;

            // Math.cos dice cuánto avanzar de lado y Math.sin cuánto hacia arriba/abajo
            // para ir en la dirección de ese ángulo (los dos dan números entre -1 y 1)
            basura.velocidadX = Math.cos(angulo) * VELOCIDAD_EXPLOSION;
            basura.velocidad = Math.sin(angulo) * VELOCIDAD_EXPLOSION;
            basura.corriente = CORRIENTE_EXPLOSION;

            basuras.push(basura);
        }

        // Hacer temblar el río (la animación está en style.css, clase "temblor")
        marco.classList.add("temblor");
    }

    derrotado() {
        return this.tamano <= TAMANO_MINIMO_JEFE;
    }

    // Qué tanto le queda, de 100 (completo) a 0 (desaparecido)
    porcentajeVida() {
        const leQueda = this.tamano - TAMANO_MINIMO_JEFE;
        const alPrincipio = TAMANO_JEFE - TAMANO_MINIMO_JEFE;
        return Math.round((leQueda / alPrincipio) * 100);
    }

    // Cuando le queda 35% o menos, se enoja: tiembla y cambia de cara
    estaEnojado() {
        return this.porcentajeVida() <= 35;
    }

    // Escoge qué pose dibujar. Regresa null si no hay ninguna imagen del jefe.
    elegirImagen() {
        if (imagenLista(imgJefe) === false) {
            return null;
        }
        if (this.cuadrosLanzando > 0 && imagenLista(imgJefeLanzar)) {
            return imgJefeLanzar;
        }
        if (this.estaEnojado() && imagenLista(imgJefeEnojado)) {
            return imgJefeEnojado;
        }
        return imgJefe;
    }

    dibujar() {
        // Sube y baja un poquito como si flotara.
        // Math.sin da un número que va y viene entre -1 y 1; lo multiplicamos por 6 pixeles.
        const flotar = Math.sin(cuadrosDelNivel * 0.08) * 6;

        let x = this.x;
        let y = this.y + flotar;
        let ancho = this.tamano;
        let alto = this.tamano;

        // Enojado: tiembla, moviéndose un poquito al azar (entre -2 y 2 pixeles) en cada cuadro
        if (this.estaEnojado()) {
            x = x + Math.random() * 4 - 2;
            y = y + Math.random() * 4 - 2;
        }

        // Lanzando: se "aplasta" (más ancho y más bajito), como si escupiera la basura.
        // Movemos x e y para que se aplaste desde su centro y sin despegarse de abajo.
        if (this.cuadrosLanzando > 0) {
            ancho = this.tamano * 1.15;
            alto = this.tamano * 0.88;
            x = x - (ancho - this.tamano) / 2;
            y = y + (this.tamano - alto);
        }

        const imagen = this.elegirImagen();
        if (imagen !== null) {
            ctx.drawImage(imagen, x, y, ancho, alto);
        } else {
            this.dibujarMonstruo(x, y);
        }
    }

    // La nube de la explosión: crece y se va haciendo transparente
    dibujarExplosion() {
        // avance va de 0 (acaba de explotar) a 1 (ya terminó)
        const avance = 1 - this.cuadrosExplosion / CUADROS_EXPLOSION;
        const tamano = 60 + avance * 180;

        ctx.globalAlpha = 1 - avance; // 1 = se ve completa, 0 = invisible
        dibujarObjeto(imgExplosion, "💥", this.centroX - tamano / 2, this.centroY - tamano / 2, tamano);
        ctx.globalAlpha = 1;          // regresamos a normal para no afectar lo demás
    }

    // Dibujo de respaldo: una mancha de lodo con basura pegada y ojos enojados
    dibujarMonstruo(x, y) {
        const t = this.tamano;
        const centroX = x + t / 2;
        const centroY = y + t / 2;

        // Cuerpo: un círculo de lodo café. arc(x, y, radio, inicio, fin) dibuja un círculo
        ctx.fillStyle = "#5b4423";
        ctx.beginPath();
        ctx.arc(centroX, centroY, t / 2, 0, Math.PI * 2);
        ctx.fill();

        // Mancha verde de contaminación encima
        ctx.fillStyle = "#5f7a2a";
        ctx.beginPath();
        ctx.arc(centroX - t * 0.12, centroY - t * 0.15, t * 0.28, 0, Math.PI * 2);
        ctx.fill();

        // Basura pegada en su cuerpo (por eso al aventarla se hace chico)
        dibujarObjeto(imgBotella, "🧴", x + t * 0.02, y + t * 0.5, t * 0.3);
        dibujarObjeto(imgLata, "🥫", x + t * 0.68, y + t * 0.45, t * 0.28);
        dibujarObjeto(imgBolsa, "🛍️", x + t * 0.38, y + t * 0.66, t * 0.28);

        // Ojos: blanco y en medio una pupila roja
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(centroX - t * 0.17, centroY - t * 0.1, t * 0.12, 0, Math.PI * 2);
        ctx.arc(centroX + t * 0.17, centroY - t * 0.1, t * 0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#b91c1c";
        ctx.beginPath();
        ctx.arc(centroX - t * 0.15, centroY - t * 0.07, t * 0.05, 0, Math.PI * 2);
        ctx.arc(centroX + t * 0.15, centroY - t * 0.07, t * 0.05, 0, Math.PI * 2);
        ctx.fill();

        // Cejas enojadas: dos líneas en forma de "V"
        ctx.strokeStyle = "#1f1408";
        ctx.lineWidth = t * 0.04;
        ctx.beginPath();
        ctx.moveTo(centroX - t * 0.3, centroY - t * 0.28);
        ctx.lineTo(centroX - t * 0.06, centroY - t * 0.2);
        ctx.moveTo(centroX + t * 0.3, centroY - t * 0.28);
        ctx.lineTo(centroX + t * 0.06, centroY - t * 0.2);
        ctx.stroke();
    }
}

// Todo lo que hace el jefe en cada cuadro
function actualizarJefe() {
    // Si ya explotó, solo dejamos que la nube termine
    if (jefe.exploto) {
        if (jefe.cuadrosExplosion > 0) {
            jefe.cuadrosExplosion = jefe.cuadrosExplosion - 1;
        }
        return;
    }

    jefe.mover();

    // La pose de lanzar dura unos cuadros y luego regresa a la normal
    if (jefe.cuadrosLanzando > 0) {
        jefe.cuadrosLanzando = jefe.cuadrosLanzando - 1;
    }

    jefe.cuadrosDesdeLanzamiento = jefe.cuadrosDesdeLanzamiento + 1;
    if (jefe.cuadrosDesdeLanzamiento >= jefe.cuadrosParaLanzar) {
        jefe.lanzarBasura();
        jefe.cuadrosDesdeLanzamiento = 0;
    }
}

function dibujarJefe() {
    if (jefe === null) {
        return; // en este nivel no hay jefe
    }

    // Ya explotó: solo se dibuja la nube mientras dure
    if (jefe.exploto) {
        if (jefe.cuadrosExplosion > 0) {
            jefe.dibujarExplosion();
        }
        return;
    }

    jefe.dibujar();

    // Barra de vida arriba del canvas: fondo oscuro y encima la parte roja que le queda
    const anchoBarra = 260;
    const xBarra = canvas.width / 2 - anchoBarra / 2;
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(xBarra, 8, anchoBarra, 12);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(xBarra, 8, anchoBarra * jefe.porcentajeVida() / 100, 12);
}
