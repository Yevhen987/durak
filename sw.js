const C='durak-v168',F=['./','index.html','lang.js','manifest.webmanifest','icon3-192.png','icon3-512.png','icon3-maskable-512.png','fon/cosmos.jpg','ui/ram.webp','ui/cam.webp','ui/vip.webp','ui/coins1.webp','ui/coins2.webp','ui/coins3.webp','ui/coins_s.webp','ui/durak.woff2','spl/joker.webp','spl/1.webp','spl/2.webp','spl/3.webp','spl/4.webp','spl/5.webp','spl/6.webp','spl/7.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Сначала сеть (чтобы обновления приходили сразу), без интернета — из кэша
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
