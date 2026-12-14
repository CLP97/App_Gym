# Pesas Enduro (App_Gym)

Registro de gimnasio para el celular, orientado a fuerza para ciclismo enduro.
Es una PWA: se instala desde el navegador y funciona 100% sin conexión.

- **Datos:** quedan solo en el teléfono (sin nube), en IndexedDB (base `pesas-enduro`: almacén `sesiones` separado de `config`). Todo el acceso al almacenamiento está en `js/almacen.js`. Los datos de la versión anterior (localStorage) se copian solos al abrir y no se borran.
- **Respaldo:** en Historial, *Exportar* descarga un JSON (en iPhone abre el menú Compartir → Guardar en Archivos). *Importar* suma lo que falte desde ese JSON: no borra ni duplica, se puede importar el mismo archivo varias veces.
- **Biblioteca:** todos los ejercicios están en `js/biblioteca.js`, uno por entrada (nombre, grupo, músculo, campos, pista y dibujo opcional). Ahí se agregan o cambian.
- **Figuras:** el mapa del cuerpo y los dibujos de los ejercicios son SVG propios, generados en `js/figuras.js` (estilo Técnico: líneas finas, articulaciones marcadas y el músculo que trabaja en dorado). Para dibujar un ejercicio nuevo se agrega su pose en `POSES`.
- **Sin conexión:** `sw.js` guarda la app completa la primera vez que se abre. Al publicar un cambio, sube `VERSION` en `sw.js`.
- **Publicación:** GitHub Pages desde la rama `main`, carpeta raíz.

## Instalar en el celular
- **Android (Chrome):** abrir el enlace → menú ⋮ → *Instalar app* (o *Agregar a la pantalla principal*).
- **iPhone (Safari):** abrir el enlace → Compartir → *Agregar a inicio*.

Abrir la app una vez con señal después de instalarla; desde ahí funciona en modo avión.
