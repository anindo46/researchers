// Network first, saved copy when offline
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||/cdnjs\.cloudflare\.com|www\.gstatic\.com|fonts\./.test(u.host)))return;
  e.respondWith(caches.open('margin-11').then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}))));
});
