/* 인터넷이 없는 차 안에서도 앱이 열리게: 화면 파일은 인터넷 먼저, 안 되면 저장본. MP3는 저장본 먼저. */
const PAGE="eng-page-v1",MP3="eng-mp3-v2"; /* v2 = Ava·Andrew 목소리(2026-12, v15). 예전 Jenny·Guy 저장본은 지운다 */
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.delete("eng-mp3-v1").then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(u.pathname.endsWith(".mp3")){e.respondWith(caches.open(MP3).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 if(r.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname.endsWith("/")){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(PAGE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.open(PAGE).then(c=>c.match(r,{ignoreSearch:true}))))}});
