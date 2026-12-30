// Siempre pide la página nueva a internet; usa la copia guardada solo sin conexión.
const CACHE='berand-pagina';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.mode!=='navigate')return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{
    const copia=res.clone();caches.open(CACHE).then(c=>c.put('./',copia));return res;
  }).catch(()=>caches.match('./').then(m=>m||Response.error())));
});
