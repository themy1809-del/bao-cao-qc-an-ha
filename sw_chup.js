/* Service worker cho app CHUP QC (chup_qc.html) — 08/12/2026.
   Dang ky voi scope 'chup_qc.html' -> KHONG dung toi sw_qc.js (ban_do_qc) hay trang khac.
   Muc dich: mo app khi MAT MANG ngoai cong truong.
   - chup_qc.html + du lieu (qcdata.js): MANG TRUOC, mat mang dung ban luu lan truoc (luon lay ban moi khi co mang).
   - Thu vien / anh: dung ban luu ngay, cap nhat ngam.
   Google Sheet, may chu FieldSnap: di thang mang (app tu luu DS cau kien + hang doi anh trong IndexedDB). */
var CACHE='chup-qc-v18-1';
var MANG=['chup_qc.html','qcdata.js'];
var VO=['qc_khoa.js','ddc_core.js','thiet_ke.css','app/chup.webmanifest','app/icon-192.png','app/icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(VO.concat(MANG));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k.indexOf('chup-qc-')===0;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function ten(u){var p=new URL(u).pathname,base=new URL('./',self.location.href).pathname;return p.indexOf(base)===0?p.slice(base.length):'';}
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  var f=ten(e.request.url);
  if(MANG.indexOf(f)>=0){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r.ok){var c=r.clone();caches.open(CACHE).then(function(ca){ca.put(f,c);});}return r;}).catch(function(){return caches.match(f);}));return;}
  if(VO.indexOf(f)>=0){
    e.respondWith(caches.match(f).then(function(hit){var net=fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(CACHE).then(function(ca){ca.put(f,c);});}return r;}).catch(function(){return hit;});return hit||net;}));}
});
