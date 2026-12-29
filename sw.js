// Keeps the whole app on the device so that it opens without internet.
const V='german-vocabulary-98abcc026e',FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('german-vocabulary-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((e.request.mode==='navigate'?caches.match('./'):caches.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
