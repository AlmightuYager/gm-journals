const prefix='gm::'+self.registration.scope+'::',cacheName=prefix+'journals-3-15-fleet'
const urls=['./','index.html','client.js','config.js','dnd.html','pathfinder.html','archipelago.html','pf2.html','dm24.html','captain.html','players.html','captain.html?fleet=3'].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return
 e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
})
