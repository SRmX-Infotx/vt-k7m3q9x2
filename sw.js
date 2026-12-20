// Service worker: red primero (para recibir actualizaciones), caché si no hay conexión.
// Compatible con Cloudflare Access: nunca guarda redirecciones ni la página de inicio de sesión.
const CACHE = 'vacaciones-v1.3.0';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-512.png',
                './config.js', './pdf-form.js', './vendor/pdf-lib.min.js'];

self.addEventListener('install', e => {
  // Si Access pide iniciar sesión, la precarga falla sin romper la instalación
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(a =>
    fetch(a, { credentials: 'include' }).then(r => { if (r.ok && r.type === 'basic') return c.put(a, r); }).catch(() => {})
  ))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(r => {
      // Solo se guardan respuestas válidas del propio sitio (no redirecciones de Access)
      if (r.ok && r.type === 'basic' && !r.redirected) {
        const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy));
      }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match('./index.html')))
  );
});
