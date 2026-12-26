const C='amta-v1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.searchParams.has('v'))return;
 if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith(caches.match('./').then(o=>o||fetch(r)));return}
 if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(o=>o||fetch(r).then(n=>{if(n.ok||n.type==='opaque'){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n})))});
