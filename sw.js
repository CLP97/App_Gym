/* Service worker de RYM: guarda la app completa en el teléfono
   para que abra y funcione sin señal. Los datos de entrenamiento NO pasan por
   aquí: viven en el almacenamiento del navegador (ver js/almacen.js).

   Al publicar un cambio, sube VERSION: el teléfono baja la versión nueva la
   próxima vez que tenga señal y la usa desde la siguiente apertura. */
const VERSION = "2026-12-15.9";
const CACHE = "pesas-enduro-" + VERSION;
const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css",
  "./js/almacen.js",
  "./js/biblioteca.js",
  "./js/figuras.js",
  "./js/plan.js",
  "./js/fichas.js",
  "./js/app.js",
  "./fonts/fonts.css",
  "./fonts/chakra-petch-500.woff2",
  "./fonts/chakra-petch-600.woff2",
  "./fonts/chakra-petch-700.woff2",
  "./fonts/inter.woff2",
  "./icons/rym-favicon-64.png",
  "./icons/rym-apple-touch-icon.png",
  "./icons/rym-icon-192.png",
  "./icons/rym-icon-512.png",
  "./icons/rym-icon-maskable-512.png"
];

self.addEventListener("install", ev => {
  // cache: "reload" evita guardar una copia vieja del caché HTTP
  ev.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith("pesas-enduro-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* la app pregunta qué versión está usando (se muestra al pie de Inicio) */
self.addEventListener("message", ev => {
  if (ev.data && ev.data.tipo === "version" && ev.ports && ev.ports[0]) ev.ports[0].postMessage(VERSION);
});

/* primero lo guardado: abre al instante con o sin señal */
self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    ev.respondWith(caches.match("./index.html", { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  ev.respondWith(
    caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
      if (res.ok && res.type === "basic") {
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(req, copia));
      }
      return res;
    }))
  );
});
