// منصة أعمال الاختبارات — عامل الخدمة: يشغّل المنصة من النسخة المحفوظة على الجهاز،
// ولا يسحب نسخة جديدة إلا بعد أن يضغط المستخدم «تحديث» (فتُمسح النسخة المحفوظة وتُجلب الجديدة).
const CACHE='exams-app';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.json')||u.pathname.endsWith('/licenses.json')||u.pathname.endsWith('/sw.js')||u.pathname.endsWith('/admin.html'))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),key=u.origin+u.pathname,hit=await c.match(key);
    if(hit)return hit;
    const r=await fetch(e.request.url,{cache:'reload'});
    if(r.ok)c.put(key,r.clone());
    return r;
  })());
});
