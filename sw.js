const home=new URL('index.html',self.registration.scope).href;
const cacheName='voltaje-v1-'+self.registration.scope;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(cacheName);await cache.add(new Request(home,{cache:'reload'}));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.mode!=='navigate'||(u.origin+u.pathname!==home&&u.origin+u.pathname!==self.registration.scope))return;
event.respondWith((async()=>{const cache=await caches.open(cacheName);try{const response=await fetch(event.request);if(response.ok&&response.headers.get('content-type')?.includes('text/html')){await cache.put(home,response.clone());return response}return await cache.match(home)||response}catch{const saved=await cache.match(home);return saved||Response.error()}})())});