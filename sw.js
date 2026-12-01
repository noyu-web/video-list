const C='vl-cache-1',F='vl-fonts-1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
const r=e.request;if(r.method!=='GET')return;
const u=new URL(r.url);
if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
e.respondWith(caches.open(F).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone()).catch(()=>{});return res;}))));
return;}
if(u.origin!==location.origin)return;
const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});}return res;});
const cached=()=>caches.match(r,{ignoreSearch:true});
e.respondWith(new Promise(ok=>{
let done=false;const fin=v=>{if(!done&&v){done=true;ok(v);}};
const t=setTimeout(()=>{cached().then(m=>{if(m)fin(m);});},800);
net.then(res=>{clearTimeout(t);fin(res);},()=>{clearTimeout(t);cached().then(m=>fin(m||Response.error()));});
}));
});
