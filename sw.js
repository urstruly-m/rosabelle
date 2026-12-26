// Change the version number whenever you edit the app
const V='rosabelle-v11';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rosabelle-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
 if(n.ok&&/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const c=n.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}
 return n}))));
