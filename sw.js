// Network first, cached copy when offline. Supabase requests are never cached.
self.addEventListener('install',e=>e.waitUntil(caches.open('em1').then(c=>c.addAll(['./','manifest.json','icon-192.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js','https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.2/Sortable.min.js']))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.hostname.endsWith('supabase.co'))return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('em1').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
