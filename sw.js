const V='jiminy-v11';
const FILES=['./','index.html','tools.html','manifest.json','logo.png','icon-180.png','icon-192.png','icon-512.png',
'icons/myappointments-w.png','icons/stateofplay-w.png','icons/stoptheclock-w.png','icons/lawcheck-w.png','icons/alerts-w.png','icons/matchreport-w.png','jszip.min.js','img/kent-cricket.png','img/aco.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
