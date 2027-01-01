const prefix='lapa-passport-'
const version=prefix+'6'
const files=['./','./index.html','./style.css','./family.js','./app.js','./manifest.webmanifest','./paw-180.png','./paw-192.png','./paw-512.png','./dog.webp']
self.addEventListener('install', e=>e.waitUntil((async()=>{
  const cache=await caches.open(version)
  await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', e=>e.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==version) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch', e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)) return
  e.respondWith((async()=>{
    const cache=await caches.open(version)
    return await cache.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}) || fetch(e.request)
  })())
})
self.addEventListener('notificationclick',event=>{
  event.notification.close()
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window'})
    const app=tabs.find(tab=>tab.url.startsWith(self.registration.scope))
    return app?app.focus():self.clients.openWindow(self.registration.scope)
  })())
})
