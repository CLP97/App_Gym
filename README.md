# Pesas Enduro (App_Gym)

Registro de gimnasio para el celular, orientado a fuerza para ciclismo enduro.
Es una PWA: se instala desde el navegador y funciona 100% sin conexión.

- **Datos:** quedan solo en el teléfono (sin nube). Todo el acceso al almacenamiento está en `js/almacen.js`.
- **Sin conexión:** `sw.js` guarda la app completa la primera vez que se abre. Al publicar un cambio, sube `VERSION` en `sw.js`.
- **Publicación:** GitHub Pages desde la rama `main`, carpeta raíz.

## Instalar en el celular
- **Android (Chrome):** abrir el enlace → menú ⋮ → *Instalar app* (o *Agregar a la pantalla principal*).
- **iPhone (Safari):** abrir el enlace → Compartir → *Agregar a inicio*.

Abrir la app una vez con señal después de instalarla; desde ahí funciona en modo avión.
