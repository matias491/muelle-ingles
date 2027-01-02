// Red primero (así las mejoras llegan solas); sin señal, usa la copia guardada.
const CACHE = 'muelle-v8';
const ARCHIVOS = ['./', 'index.html', 'estilo.css', 'datos.js', 'frases-dia.js', 'app.js', 'conversar.js', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('muelle-v') && k !== 'muelle-voces' && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
async function responder(req) {
  const cache = await caches.open(CACHE);
  const guardada = await cache.match(req, { ignoreSearch: true });
  const red = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
  if (!guardada) return red;
  red.catch(() => {});
  // Con señal mala no se queda esperando: a los 2,5 s abre la copia.
  const espera = new Promise(ok => setTimeout(() => ok(guardada), 2500));
  return Promise.race([red.catch(() => guardada), espera]);
}
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && !e.request.url.includes('.bin') && new URL(e.request.url).origin === location.origin) e.respondWith(responder(e.request));
});
