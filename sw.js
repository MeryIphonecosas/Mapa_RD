self.addEventListener('fetch',e=>{
 const u=e.request.url;
 if(u.includes('tile.openstreetmap.org')){
  e.respondWith(caches.open('rd-tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).catch(()=>new Response('',{status:404})))));
 }
});
