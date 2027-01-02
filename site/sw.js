// Guarda la app completa para usarla sin conexión. Red primero para recibir actualizaciones; caché si no hay red.
const C='rutac1-v2';
const F=['./','index.html','app.css','manifest.webmanifest','js/app.js','js/core.js','js/platform.js','js/exam.js','js/export.js','js/hablar.js','js/voz.js','js/sonidos.js','voz/analisis.js','fonts/ui.woff2','fonts/read.woff2','fonts/read-i.woff2','icons/icon-192.png','icons/icon-512.png',...['course','words','books','toefl','ielts','book-stories','book-buster','book-alice','book-brown'].map(n=>`data/${n}.json`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
