const V='happy-basket-v2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const LIBS=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js','https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);
  await Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))));
  await Promise.allSettled(LIBS.map(u=>c.add(new Request(u,{mode:'no-cors'}))));
  self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k!==V) await caches.delete(k);
  await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.hostname.endsWith('supabase.co')||u.hostname.endsWith('google.com')) return;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    if(u.origin===location.origin){
      // ملفات التطبيق: الشبكة أولًا (عشان التحديثات تظهر فورًا)، والكاش لو أوفلاين
      try{const res=await fetch(r.url,{cache:'no-cache'});if(res&&res.ok)c.put(r,res.clone());return res;}
      catch(err){return (await c.match(r,{ignoreSearch:true}))||(await c.match('./index.html'))||Response.error();}
    }
    // مكتبات خارجية: الكاش أولًا
    const hit=await c.match(r);if(hit)return hit;
    try{const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}catch(err){return Response.error();}
  })());
});
