// Code : réseau d'abord, cache en secours. Images et polices : cache d'abord, rafraîchies en arrière-plan.
// L'appli s'ouvre donc sans connexion (hors vidéos), même au dojo.
// Adresse github.io partagée avec d'autres applis : ne toucher qu'aux caches « akj- ».
const C='akj-8',IMG='akj-img-1';
const APP=['./','data.js','livres.js','lecteur.js','fig.js','armes.js','voie.js','hara.js','jour.js','retour.js','plus.js','app.js','manifest.json','agenda.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(APP.map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('akj-')&&x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const put=(n,q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();return caches.open(n).then(c=>c.put(q,k)).catch(()=>{})}};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),own=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(q.method!=='GET'||!(own||font))return;
 if(font||/\.(webp|png)$/.test(u.pathname)){
  const net=(own?fetch(q.url,{cache:'no-cache'}):fetch(q)).then(async r=>{await put(IMG,q,r);return r});
  e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(q).then(m=>m||net));return}
 e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>{e.waitUntil(Promise.resolve(put(C,q,r)));return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||(q.mode==='navigate'?caches.match('./'):Response.error()))))});
