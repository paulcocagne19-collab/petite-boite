// page disponible hors connexion (aucune donnée mise en cache)
self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>clients.claim());
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('pb').then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
