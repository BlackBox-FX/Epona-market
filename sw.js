const KEEP="icons-1",wait=ms=>new Promise(r=>setTimeout(r,ms));
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k!==KEEP).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method==="GET"&&/\/icons\/\d+\.png$/.test(u.pathname))e.respondWith(picture(u.origin+u.pathname))});
async function picture(u){const c=await caches.open(KEEP),have=await c.match(u);if(have)return have;
 for(let n=0;;n++){try{const r=await fetch(u);if(r.ok){c.put(u,r.clone()).catch(()=>{});return r}if(r.status===404||n>2)return r}catch(x){if(n>2)throw x}
  await wait(400*3**n)}}
