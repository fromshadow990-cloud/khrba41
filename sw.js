const V="k41-v1";
const SHELL=["./","index.html","register.html","profile.html","committee.html","assets/css/style.css","assets/js/data.js","assets/js/layout.js","assets/js/app.js","assets/js/profile-form.js","assets/img/logo.png","assets/img/saiko-avatar.png","assets/img/saiko-tea.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 const ok=u.origin==location.origin||/gstatic|fonts\.googleapis|cdn\.tailwindcss/.test(u.host);
 if(e.request.method!="GET"||!ok)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
