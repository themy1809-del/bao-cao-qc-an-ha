/* mot_link.js — gom ve MOT link: link noi bo khong mo tab moi, moi trang con co nut quay ve.
   - Trong dashboard (qc.html): trang con mo ngay trong tab "Phan bo cong viec" (qua window.__moTrong).
   - Trang con mo truc tiep: chuyen trang trong cung tab, co nut "Quay ve Dashboard".
   Link ra ngoai (Google Sheet...) van mo tab moi. */
(function(){
  var TRANG=/^(qc|dieu_hanh|ban_do_qc|phan_bo_nhan_su|bao_cao_thang|bao_cao_mail|evapco|ho_so|bao_cao_du_an|punch_list|link_nguon|nhat_ky|doi_chieu|doc|app|kiem_tra_waiting|section_tracker)\.html$/;
  function ten(u){return (u.pathname.split('/').pop()||'index.html');}
  function noiBo(h){try{var u=new URL(h,location.href);return (u.origin===location.origin&&TRANG.test(ten(u)))?u:null;}catch(e){return null;}}
  var trongKhung=false;try{trongKhung=window.self!==window.top&&!!window.top.location.href;}catch(e){trongKhung=false;}
  var toi=ten(location);
  function di(u){
    if(typeof window.__moTrong==='function'&&ten(u)!==toi){window.__moTrong(u.href);return;}
    if(trongKhung&&ten(u)==='qc.html'){try{window.top.location.href=u.href;return;}catch(e){}}
    location.href=u.href;}
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey)return;
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a||a.hasAttribute('download'))return;
    var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^javascript:/i.test(h))return;
    var u=noiBo(h);if(!u)return;
    if(a.getAttribute('data-roi')==='1'){a.removeAttribute('target');return;}
    var doiTrang=ten(u)!==toi,moMoi=a.target==='_blank';
    if(!doiTrang&&!moMoi)return;
    e.preventDefault();di(u);},true);
  var _mo=window.open;
  window.open=function(h,t){var u=h?noiBo(h):null;if(u&&(!t||t==='_blank')){di(u);return null;}return _mo.apply(window,arguments);};
  /* nut quay ve */
  function nut(){
    if(toi==='qc.html'||toi===''||toi==='index.html')return;
    if(/[?&]chi=/.test(location.search))return;
    var ref=null;try{ref=document.referrer?new URL(document.referrer):null;}catch(e){}
    var refNoiBo=!!(ref&&ref.origin===location.origin);
    if(trongKhung){var cha='';try{cha=window.parent.location.pathname;}catch(e){}
      if(!refNoiBo||ref.pathname===cha)return;}
    /* thanh mong o DAU trang (khong noi de len noi dung) */
    var bar=document.createElement('div');bar.id='nutQuayVe';
    bar.style.cssText='background:#14213D;border-bottom:2px solid #C9A24A;padding:6px 12px;font:600 13px/1.2 "Be Vietnam Pro","Segoe UI",Arial,sans-serif';
    var b=document.createElement('button');b.type='button';
    b.textContent=trongKhung?'\u2190 Quay l\u1EA1i':'\u2190 Quay v\u1EC1 Dashboard';
    b.style.cssText='font:inherit;padding:5px 14px;border:1px solid rgba(255,255,255,.55);border-radius:999px;background:transparent;color:#fff;cursor:pointer';
    b.onclick=function(){if(refNoiBo&&history.length>1){history.back();}else{location.href='qc.html';}};
    bar.appendChild(b);bar.click=function(){b.click();};
    var st=document.createElement('style');st.textContent='@media print{#nutQuayVe{display:none!important}}';
    document.head.appendChild(st);document.body.insertBefore(bar,document.body.firstChild);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nut);else nut();
})();
