// Permite abrir la aplicación sin internet y recibir notificaciones
const C='odoriza-1',F=['./','config.js','manifest.webmanifest','icono-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^odoriza-\d+$/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
const pinta=(t,x,id)=>self.registration.showNotification(t,{body:x,tag:id,icon:'icono-192.png',badge:'insignia.png',lang:'es',vibrate:[200,100,200]});
self.addEventListener('push',e=>e.waitUntil((async()=>{let L=[];try{const g=await(await(await caches.open('odoriza-clave')).match('clave')).json();L=(await(await fetch(g.api,{method:'POST',body:JSON.stringify({f:'pendientes',o:{k:g.k}})})).json()).L||[]}catch{}
 if(L.length)for(const o of L)await pinta(o.t,o.x,o.id);else await pinta('Odoriza','Hay novedades. Abrí la aplicación para verlas.','general');for(const c of await self.clients.matchAll({type:'window'}))c.postMessage('nuevo')})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')))});
