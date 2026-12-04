# 💧 AquaRescate

Videojuego escolar en 2D sobre el cuidado del agua. Manejas una lancha de limpieza: recoge la basura que baja por el río, esquiva los peces y derrota a **Basurón**, el monstruo de la contaminación.

Hecho con **HTML, CSS y JavaScript puro** (sin librerías), dibujado en un `<canvas>`.

## Cómo jugar

- **Moverse:** flechas o W A S D (en celular, con el joystick de la pantalla)
- **Recoger basura:** pasa con la lancha encima (+10 puntos)
- **Peces:** si chocas, pierdes una vida (tienes 5 para todo el juego)
- **Contaminación:** cada basura que se escapa suma 10%; si llega a 100%, pierdes
- **Meta:** supera los 5 niveles y derrota al jefe final

## Estructura

```
index.html        → abre el juego (manda a Codigo/index.html)
Codigo/
  index.html      → pantallas del juego
  style.css       → diseño
  js/             → código del juego, repartido por partes
img/              → imágenes
datos.json        → datos sobre el cuidado del agua (se cargan con fetch al final)
```

Para probarlo en la computadora, abre la carpeta en VS Code y usa **Live Server** sobre `index.html` (con doble clic el `fetch` de `datos.json` no funciona).

Proyecto para CBTis 45.
