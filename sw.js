const C='vault-v22',I='vault-img',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==I).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(u.hostname==='image.tmdb.org'){e.respondWith(caches.open(I).then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){c.put(e.request,r.clone()).then(()=>c.keys()).then(k=>{if(k.length>900)c.delete(k[0])})}return r}))));return}
if(u.origin!==location.origin)return;
// 2.9.7: only the app shell is kept (stored under its plain URL, so a ?query never makes a new copy); data files such as snapshot.enc go straight to the network as before. Offline, any launch URL falls back to the cached shell.
const sh=/(\/|index\.html|manifest\.json|icon-(192|512)\.png)$/.test(u.pathname),nav=e.request.mode==='navigate';if(!sh&&!nav)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(u.origin+u.pathname,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(nav?caches.match('index.html',{ignoreSearch:true}):undefined))))});
