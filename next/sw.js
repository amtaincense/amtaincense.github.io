const C='next-v1',F=['./','list.bin','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const k=r.mode==='navigate'?new URL('./',location).href:r.url;
 e.respondWith(caches.open(C).then(c=>fetch(r).then(n=>{if(n.ok)c.put(k,n.clone());return n}).catch(()=>c.match(k).then(o=>o||Response.error()))))});
