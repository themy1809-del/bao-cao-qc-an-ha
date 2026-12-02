/* in_an.js — can chinh trang in tu dong (02/12/2026). Dung chung: bao_cao_thang.html, phan_bo_nhan_su.html, nhat_ky.html
   - Le giay = 0 de trinh duyet KHONG in dong dia chi web / ngay gio / ten file o dau va cuoi trang; le tren-duoi moi trang
     tao bang 1 bang boc co thead/tfoot rong (lap lai moi trang).
   - Bang dai duoc ngat giua cac dong, dong tieu de lap lai o trang sau; bo ngat trang cung; muc trong khong in. */
(function(){
var P=document.getElementById('paper');if(!P)return;
var st=document.createElement('style');st.textContent=
'#pgw{width:100%;border-collapse:collapse;font-size:inherit;table-layout:fixed}'+
'#pgw>thead>tr>td,#pgw>tfoot>tr>td,#pgw>tbody>tr>td{padding:0!important;border:none!important;background:none!important;font-size:inherit;overflow-wrap:normal}'+
'@media screen{#pgw>thead,#pgw>tfoot{display:none}}'+
'@media print{@page{size:A4;margin:0}html,body{margin:0!important}body{padding:0 11mm!important}'+
'.pgsp{height:11mm}#pgw>thead{display:table-header-group}#pgw>tfoot{display:table-footer-group}'+
'table,#pgw>tbody>tr{page-break-inside:auto!important;break-inside:auto!important}'+
'#paper table thead{display:table-header-group}tr{break-inside:avoid}'+
'.pb{page-break-before:auto!important;break-before:auto!important}'+
'h2,h3{break-after:avoid;page-break-after:avoid}.two,.sig,.kpis,.box,.vm,.im{break-inside:avoid}'+
'.pe{display:none!important}}';
document.head.appendChild(st);
var w=document.createElement('table');w.id='pgw';w.innerHTML='<thead><tr><td><div class="pgsp"></div></td></tr></thead><tbody><tr><td></td></tr></tbody><tfoot><tr><td><div class="pgsp"></div></td></tr></tfoot>';
P.parentNode.insertBefore(w,P);w.tBodies[0].rows[0].cells[0].appendChild(P);
function prevHead(el){var p=el.previousElementSibling;while(p&&(p.classList.contains('noprint')||getComputedStyle(p).display==='none'))p=p.previousElementSibling;return p&&/^H[23]$/.test(p.tagName)?p:null;}
function truoc(){
  /* dong tieu de bang -> thead de lap lai o trang sau */
  P.querySelectorAll('table').forEach(function(t){if(t.tHead)return;var tb=t.tBodies[0];if(!tb||tb.rows.length<8)return;var rows=[],r=tb.rows[0];
    while(r&&r.cells.length&&[].every.call(r.cells,function(c){return c.tagName==='TH';})){rows.push(r);r=r.nextElementSibling;}
    if(!rows.length||rows.length>3)return;var th=document.createElement('thead');rows.forEach(function(x){th.appendChild(x);});t.insertBefore(th,tb);});
  /* muc trong: an ca tieu de */
  P.querySelectorAll('div[contenteditable]').forEach(function(e){if((e.textContent||'').trim())return;var h=prevHead(e);if(h)h.classList.add('pe');});
  ['imgs','vmGroups','nkList'].forEach(function(id){var e=document.getElementById(id);if(!e)return;var co=id==='vmGroups'?e.querySelector('.vmg:not(.empty)'):(id==='imgs'?e.querySelector('img'):e.children.length);if(co)return;var h=prevHead(e);if(h)h.classList.add('pe');});
}
function sau(){P.querySelectorAll('.pe').forEach(function(e){e.classList.remove('pe');});}
window.addEventListener('beforeprint',truoc);window.addEventListener('afterprint',sau);
window.IN_AN={truoc:truoc,sau:sau};
})();
