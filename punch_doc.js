/* punch_doc.js — doc du lieu app Punch List (chi lenh DOC: plProjects, listSimple) cho cac trang bao cao.
   Dung chung bo nho dem 'qc_punch' voi punch_list.html. window.PUNCH = {ds:[ten du an], d:{ten:[muc]}, at, tai(cb,moi), dem(L), tt(x), anh(id,w)} */
(function(){
  var API='https://script.google.com/macros/s/AKfycbxKuGwJICnB-iVzE3ls7SYnPfrwtzWqW9v7JCCsaFrpus-VLolwMql5qebslga-w2gO/exec',KEY='PL-themy-2026-hlKXn96L';
  var P={ds:[],d:{},at:0,loi:''};
  function goi(body){return fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(Object.assign({key:KEY,deviceId:'qc-dashboard',proj:''},body))}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();});}
  function dong(v){return /^clos/i.test(String(v||'').trim());}
  function ci(v){return /^CellImage$/i.test(String(v==null?'':v).trim())?'':String(v==null?'':v);}
  function ngayGhi(it){var s=String(it.sid||''),m;if(/^SP\d{13}_/.test(s))m=null;else if((m=s.match(/^SP(\d{13})$/)))return new Date(+m[1]);else if((m=s.match(/^SP(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/)))return new Date(2000+ +m[1],m[2]-1,+m[3],+m[4],+m[5]);
    var r=String(it.date||'').trim();if((m=r.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)))return new Date(+m[1],m[2]-1,+m[3]);if((m=r.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)))return new Date(+m[3],m[2]-1,+m[1]);return null;}
  function han(it){var raw=String(it.due||'').trim(),m,y,mo,d;if(!raw)return null;if((m=raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))){y=+m[1];mo=+m[2];d=+m[3];}else if((m=raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/))){d=+m[1];mo=+m[2];y=+m[3];}else if((m=raw.match(/^(\d{1,2})\/(\d{1,2})$/))){d=+m[1];mo=+m[2];y=new Date().getFullYear();}else return {txt:raw,tre:0};
    var dt=new Date(y,mo-1,d),t0=new Date();t0.setHours(0,0,0,0);return {txt:('0'+d).slice(-2)+'/'+('0'+mo).slice(-2),tre:dt<t0?Math.round((t0-dt)/864e5):0};}
  function tach(it){var ids=(it.photoIds||[]).map(String);if(Array.isArray(it.afterIds)&&it.afterIds.length){var A={};it.afterIds.forEach(function(x){A[String(x)]=1;});return {b:ids.filter(function(x){return !A[x];}),a:it.afterIds.map(String)};}
    var k=it.afterFirst?ids.indexOf(String(it.afterFirst)):-1;return k>=0?{b:ids.slice(0,k),a:ids.slice(k)}:{b:ids,a:[]};}
  function chuan(items,p){var now=Date.now();return (items||[]).map(function(it){var ph=tach(it),cl=dong(it.status),dt=ngayGhi(it),h=han(it);
      return {p:p,no:it.no,sec:ci(it.section).trim(),part:ci(it.part).trim(),mo:ci(it.description).trim(),gc:ci(it.remarks).trim(),ng:String(it.inspector||'').trim(),pt:String(it.assignee||it.vendor||'').trim(),xg:String(it.workshop||'').trim(),md:String(it.severity||'').trim(),
        cl:cl,tuoi:dt?Math.max(0,Math.floor((now-dt)/864e5)):-1,han:h?h.txt:'',tre:(!cl&&h)?h.tre:0,b:ph.b.slice(0,6),a:ph.a.slice(0,6),sb:(+it.pasteB||0)+(+it.floatB||0),sa:(+it.pasteA||0)+(+it.floatA||0),nb:(ph.b.length||+it.nb||0)+(+it.pasteB||0)+(+it.floatB||0),na:(ph.a.length||+it.na||0)+(+it.pasteA||0)+(+it.floatA||0)};
    }).filter(function(x){return x.mo||x.part||x.nb||x.na;});}
  P.tt=function(x){if(x.cl)return {k:'dong',t:'Đã đóng',c:'ok'};if(x.tre)return {k:'tre',t:'Trễ hạn '+x.tre+' ngày',c:'b'};if(x.na)return {k:'sua',t:'Đã sửa, chờ đóng',c:'w'};return {k:'mo',t:'Đang mở',c:x.tuoi>7?'b':''};};
  P.dem=function(L){var o={t:L.length,m:0,q7:0,tre:0,sua:0,c:0,old:0};L.forEach(function(x){if(x.cl){o.c++;return;}o.m++;if(x.tuoi>7)o.q7++;if(x.tre)o.tre++;if(x.na)o.sua++;if(x.tuoi>o.old)o.old=x.tuoi;});return o;};
  P.anh=function(id,w){return 'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w'+(w||200);};
  P.tai=function(cb,moi){
    if(!moi){try{var c=JSON.parse(localStorage.getItem('qc_punch')||'null');if(c&&c.ds&&c.d){P.ds=c.ds;P.d=c.d;P.at=c.at;if(cb)cb('cu');}}catch(e){}}
    goi({action:'plProjects',force:!!moi}).then(function(d){if(!d||!d.ok||!Array.isArray(d.projects))throw new Error((d&&d.error)||'máy chủ không trả danh sách dự án');
      var ps=d.projects.filter(function(x){return x&&x.name&&x.tabFound!==false;}).map(function(x){return String(x.name);}),N={},loi=[],i=0;if(!ps.length)throw new Error('chưa có dự án nào');
      function tho(){if(i>=ps.length)return Promise.resolve();var p=ps[i++];return goi({action:'listSimple',proj:p}).then(function(r){if(!r||!r.ok)throw new Error((r&&r.error)||'máy chủ');N[p]=chuan(r.items,p);}).catch(function(){loi.push(p);if(P.d[p])N[p]=P.d[p];}).then(tho);}
      return Promise.all([tho(),tho(),tho()]).then(function(){P.ds=ps.filter(function(p){return N[p];});P.d=N;P.at=Date.now();P.loi=loi.length?'Không đọc được: '+loi.join(', '):'';try{localStorage.setItem('qc_punch',JSON.stringify({at:P.at,ds:P.ds,d:P.d}));}catch(e){}if(cb)cb('moi');});
    }).catch(function(e){P.loi=String(e&&e.message||e);if(cb)cb('loi');});
  };
  /* ghep du an / section (dung chung cho tab Quan ly DA) */
  function chuanTen(t){return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/gi,'d').toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim();}
  function khoaDA(t){t=String(t||'').toUpperCase();return /BISON/.test(t)?'BISON':/VIOLA/.test(t)?'VIOLA':/GREGORY/.test(t)?'GREGORY':/WOLF/.test(t)?'WOLF':'';}
  P.secKeys=function(t){var u=String(t||'').toUpperCase().replace(/SECTION|SEC\.?(?![A-Z])/g,' ').trim();if(!u)return [];var tk=u.split(/[,;\/&+]+/).map(function(x){return x.replace(/\s+/g,'');}).filter(Boolean),ok=tk.length>0&&tk.every(function(x){return /^S?\d+[A-Z]?(AH\d+)?$/.test(x);});
    if(!ok)return [u.replace(/[^A-Z0-9,]+/g,'')];var K=[];tk.forEach(function(x){var k=x.replace(/AH\d+$/,'').replace(/^S(?=\d)/,'');if(K.indexOf(k)<0)K.push(k);});return K;};
  P.cuaDuAn=function(ten,tab){if(!P.ds.length)return null;var k=khoaDA(ten+' '+(tab||'')),a=chuanTen(ten),b=chuanTen(tab),L=[],T=[];
    P.ds.forEach(function(q){var c=chuanTen(q),ok=(k&&khoaDA(q)===k)||(c.length>=4&&(a.indexOf(c)>=0||c.indexOf(a)>=0||(b&&(b.indexOf(c)>=0||c.indexOf(b)>=0))));if(ok){T.push(q);L=L.concat(P.d[q]||[]);}});return T.length?{ten:T,L:L,d:P.dem(L)}:null;};
  P.cuaSec=function(L,tenSec){var K=P.secKeys(tenSec);if(!K.length)return [];return L.filter(function(x){var k=P.secKeys(x.sec);return k.some(function(y){return K.indexOf(y)>=0;});});};
  window.PUNCH=P;
})();
