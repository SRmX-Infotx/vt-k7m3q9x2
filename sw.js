/* ============================================================
   sw.js — Time Registry sin conexión
   Guarda en el dispositivo la app y todas sus herramientas para que
   abra y funcione sin internet (registros, PDF, firma, vista previa).
   - App (index.html, config.js…): red primero (3 s); sin red → copia guardada.
   - Librerías (carpeta lib/ del repositorio): copia guardada primero. cdnjs solo si faltara lib/.
   - version.json: siempre de la red (para buscar actualizaciones).
   La versión llega en la dirección (sw.js?v=1.22.0): con cada versión nueva de la app
   se renueva sola la copia guardada. No hay que editar este archivo.
   ============================================================ */
const CACHE = "time-registry-" + (new URL(location.href).searchParams.get("v") || "0");
const APP = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "logo.png",
  "lib/jspdf.umd.min.js", "lib/jspdf.plugin.autotable.min.js",
  "lib/pdf-lib.min.js", "lib/pdf.min.mjs", "lib/pdf.worker.min.mjs"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // Uno por uno: si alguno falla (p. ej. no hay logo.png) los demás se guardan igual
    await Promise.all(APP.map(async url => {
      try{ const r = await fetch(url, {cache:"reload", mode: "same-origin"});
           if (r.ok) await c.put(url, r); }catch(err){}
    }));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);   // también borra mapas guardados antes
    await self.clients.claim();
  })());
});

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Buscar actualizaciones: siempre de la red
  if (url.pathname.endsWith("version.json")) return;

  // Librerías: copia guardada primero
  if (url.hostname === "cdnjs.cloudflare.com"){
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(req.url);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok) c.put(req.url, r.clone());
      return r;
    })());
    return;
  }

  // Librerías del propio repositorio: copia guardada primero
  if (url.origin === location.origin && url.pathname.includes("/lib/")){
    e.respondWith((async () => {
      const c = await caches.open(CACHE), hit = await c.match(req.url.split("?")[0]);
      if (hit) return hit;
      try{ const r = await fetch(req); if (r.ok) c.put(req.url.split("?")[0], r.clone()); return r; }
      catch(err){ return new Response("", {status:504}); }
    })());
    return;
  }

  // La app: red primero (máx. 3 s) y, si no hay red, la copia guardada.
  // Solo una navegación recibe index.html como respaldo; un archivo que falta devuelve error.
  if (url.origin === location.origin){
    e.respondWith((async () => {
      const c = await caches.open(CACHE), nav = req.mode === "navigate";
      try{
        const r = await Promise.race([fetch(req), timeout(3000)]);
        if (r.ok) c.put(nav ? "index.html" : req.url.split("?")[0], r.clone());
        return r;
      }catch(err){
        const hit = nav ? await c.match("index.html") : await c.match(req.url.split("?")[0]);
        return hit || new Response("Sin conexión", {status: nav ? 503 : 504, headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
    })());
  }
});
