/* nk_db.js — kho NHAT KY QC hang ngay (vuong mac + hinh anh), luu trong trinh duyet (IndexedDB 'qc_nhatky').
   Dung chung: nhat_ky.html (ghi) va bao_cao_thang.html (lay vao bao cao thang). Du lieu nam tren MAY + TRINH DUYET dang dung;
   chuyen may thi Xuat sao luu / Nhap sao luu o trang nhat ky. */
window.NKDB=(function(){var db=null;
  function open(){return new Promise(function(res,rej){if(db)return res(db);if(!window.indexedDB)return rej(new Error('Trình duyệt không hỗ trợ lưu trữ'));var r=indexedDB.open('qc_nhatky',1);
    r.onupgradeneeded=function(){r.result.createObjectStore('e',{keyPath:'id'});};r.onsuccess=function(){db=r.result;res(db);};r.onerror=function(){rej(r.error);};});}
  function tx(mode,fn){return open().then(function(d){return new Promise(function(res,rej){var t=d.transaction('e',mode),q=fn(t.objectStore('e'));t.oncomplete=function(){res(q?q.result:null);};t.onerror=function(){rej(t.error);};t.onabort=function(){rej(t.error);};});});}
  return {all:function(){return tx('readonly',function(s){return s.getAll();}).then(function(a){return a||[];});},
          put:function(o){return tx('readwrite',function(s){return s.put(o);});},
          del:function(id){return tx('readwrite',function(s){return s.delete(id);});},
          NHOM:[['da','Vướng mắc theo dự án'],['pb','Phân bổ nhân sự / QC phụ trách'],['sx','Phối hợp sản xuất, xưởng, tổ, tiến độ nghiệm thu'],['hs','Hồ sơ chất lượng, khách hàng, RFI, NDT'],['tb','Thiết bị đo, dụng cụ, hiệu chuẩn'],['kh','Khác'],['ha','Chỉ ghi nhận hình ảnh hiện trường']]};})();
