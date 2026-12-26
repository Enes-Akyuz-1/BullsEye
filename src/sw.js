const prefix='akis-'+self.registration.scope+'-', key=prefix+'BUILD_ID'
const files=['./','./index.html','./app.webmanifest','./180.png','./192.png','./512.png','./settings.js','./levels.js','./updates.js']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))))
self.onmessage=e=>{if(e.data==='APPLY')e.waitUntil(self.skipWaiting())}
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==key)await caches.delete(name)
})())
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 e.respondWith((async()=>{const c=await caches.open(key);return await c.match(e.request,{ignoreSearch:true})||fetch(e.request)})())
}
