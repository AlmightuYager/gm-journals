const prefix='gm::'+self.registration.scope+'::',cacheName=prefix+'journals-3-18-catalogue'
const urls=['./','index.html','client.js','config.js','dnd.html','pathfinder.html','archipelago.html','pf2.html','dm24.html','captain.html','players.html','players.html?fleet=3','captain.html?fleet=3'].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const old=await cache.match(e.request)
  if(!old)return fetch(e.request)
  if(!/\/(players|archipelago|captain|pf2)\.html$/.test(new URL(e.request.url).pathname))return old
  try{
   const fresh=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(9000)})
   if(!fresh.ok||fresh.redirected)return old
   await cache.put(e.request,fresh.clone()).catch(()=>{})
   return fresh
  }catch{return old}
 })())
})
