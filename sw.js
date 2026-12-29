// 인터넷이 없어도 열리도록 앱 파일을 기기에 보관
const C="seohyun-fm-v1",F=["./","lessons.js","manifest.webmanifest","icon-192.png","icon-512.png"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET")return;
const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!font&&u.origin!=location.origin)return;
const put=r=>{if(r.ok||r.type=="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
e.respondWith(font?caches.match(e.request).then(m=>m||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
