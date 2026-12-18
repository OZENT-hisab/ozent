/* network first, cached copy when offline */
const CACHE="ozent-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
const u=new URL(e.request.url);
if(e.request.method!="GET"||!(u.origin==location.origin||["www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
