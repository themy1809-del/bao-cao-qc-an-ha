/* ============ CAU HINH MAY CHU PHAN CONG (Web App) ============
   Dan URL Web App (Google Apps Script) vao giua 2 dau nhay ben duoi,
   roi chay DAY_LEN_GITHUB.bat. Xong: sep sua phan cong tren dashboard
   bam Luu la moi may + mail dung chung.
   URL dang: https://script.google.com/macros/s/AKfy....../exec
============================================================== */
window.QC_ASSIGN_API = "https://script.google.com/macros/s/AKfycbwXuNubSP2_0jbLfpQPQEpfFl0Dg0vrRaDUtKguPedtIFBYxeh8wDMmJYwC4pBTY_jx4g/exec";
/* 14/12/2026: du phong khi the <script> goi Web App bi loi (trinh duyet dang nhap nhieu tai khoan Google thi Google chuyen huong sang trang dang nhap).
   Goi lai bang fetch KHONG kem cookie, boc JSON ra roi dua cho ham nhan cu. Chi DOC. */
window._qcApiDuPhong=function(src,fn,loi){
  try{ fetch(src,{credentials:'omit',cache:'no-store'}).then(function(r){return r.text();}).then(function(t){
      var i=t.indexOf('('),j=t.lastIndexOf(')'); if(i<0||j<=i||typeof window[fn]!=='function')throw new Error('sai dinh dang');
      window[fn](JSON.parse(t.slice(i+1,j)));
    }).catch(function(){ if(loi)loi(); }); }catch(e){ if(loi)loi(); }
};
