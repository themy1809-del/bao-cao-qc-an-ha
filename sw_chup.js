/* Service worker cho app CHUP QC (chup_qc.html) — 08/12/2026.
   Dang ky voi scope 'chup_qc.html' -> KHONG dung toi sw_qc.js (ban_do_qc) hay trang khac.
   Muc dich: mo app khi MAT MANG ngoai cong truong.
   - V21: chup_qc.html + qcdata.js: MO NGAY BAN LUU, tai ban moi ngam cho lan mo sau. Rieng 'chup_qc.html?ban=' (app hoi ban moi)
     thi MANG TRUOC va ghi xong vao ban luu roi moi tra loi -> app tu tai lai la dung ban moi.
   - Phong chu Google: ban luu truoc (thiet_ke.css @import, cham mang se chan hien trang).
   - Thu vien / anh: dung ban luu ngay, cap nhat ngam.
   Google Sheet, may chu FieldSnap: di thang mang (app tu luu DS cau kien + hang doi anh trong IndexedDB). */
var CACHE='chup-qc-v23';
var MANG=['chup_qc.html','qcdata.js'];
var VO=['qc_khoa.js','ddc_core.js','thiet_ke.css','app/chup.webmanifest','app/icon-192.png','app/icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(VO.concat(MANG).map(function(u){return new Request(u,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k.indexOf('chup-qc-')===0;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function ten(u){var p=new URL(u).pathname,base=new URL('./',self.location.href).pathname;return p.indexOf(base)===0?p.slice(base.length):'';}
function luu(f,r){return caches.open(CACHE).then(function(ca){return ca.put(f,r);}).catch(function(){});}
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var U=new URL(e.request.url);
  if(U.hostname==='fonts.googleapis.com'||U.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.match(e.request.url).then(function(hit){return hit||fetch(e.request).then(function(r){if(r.ok||r.type==='opaque')e.waitUntil(luu(e.request.url,r.clone()));return r;});}));return;}
  if(U.origin!==location.origin)return;
  var f=ten(e.request.url);
  if(MANG.indexOf(f)>=0){
    var mang=fetch(e.request.url,{cache:'no-cache'}).then(function(r){if(!r.ok)return r;var c=r.clone();return luu(f,c).then(function(){return r;});});
    if(U.searchParams.has('ban')){e.respondWith(mang.catch(function(){return caches.match(f);}));return;}
    e.waitUntil(mang.catch(function(){}));
    e.respondWith(caches.match(f).then(function(hit){return hit||mang;}));return;}
  if(VO.indexOf(f)>=0){
    e.respondWith(caches.match(f).then(function(hit){var net=fetch(e.request).then(function(r){if(r.ok)e.waitUntil(luu(f,r.clone()));return r;}).catch(function(){return hit;});return hit||net;}));}
});
