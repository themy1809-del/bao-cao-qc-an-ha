/* kh_pb_live.js (23/12/2026) — bang "Phan bo theo thang cho tung xuong" o tab KHSX TU CAP NHAT.
   User: "Bang phan bo thang o KHSX la ban chup file Tracking T12, khong tu cap nhat" -> "Tu cap nhat".
   File TRACKING KHSX AH chi chia se trong cong ty, trang web khong doc thang duoc. Vi vay doc qua tab trung gian "WEB KHGC THANG" trong file LINK CHUNG
   (o A1 = ten tab KHGC cua thang, o A2 = cong thuc IMPORTRANGE boc TO_TEXT) — cung cach voi tab "WEB AH3 PB THANG".
   CHI DOC. Chua co tab, doc loi, hoac tong khong khop dong TONG CONG cua file -> giu nguyen ban chup kh_pb_thang.js va ghi ro ly do o window.KHPBT_TT. */
(function(){
var LC='1mD6Y3kalSDp7uXLHmRQ8ybkOGIEN_ruE7atPm1920BQ', TAB='WEB KHGC THANG';
function csv(t){var R=[],row=[],cur='',q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){cur+='"';i++;}else q=false;}else cur+=c;}else{if(c==='"')q=true;else if(c===','){row.push(cur);cur='';}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(cur);cur='';R.push(row);row=[];}else cur+=c;}}if(cur!==''||row.length){row.push(cur);R.push(row);}return R;}
/* so kieu VN "1.758" / "1.758,5", kieu My "1,758.5", hoac so thuong */
function so(v){v=String(v==null?'':v).replace(/\s+/g,'');if(!v||!/\d/.test(v)||/[#!]/.test(v))return 0;var am=/^\(.*\)$/.test(v)||v.charAt(0)==='-';v=v.replace(/[()%\-]/g,'');
  if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replace(/,/g,'');else if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(',','.');var n=parseFloat(v);return isFinite(n)?(am?-n:n):0;}
function sach(c){return String(c==null?'':c).normalize('NFC').replace(/\s+/g,' ').trim();}
function doc(R){
  var r0=-1,i,j; for(i=0;i<Math.min(R.length,12)&&r0<0;i++)if(/KHGC\s+THÁNG\s+\d{1,2}\s*\/\s*\d{4}/i.test(R[i].map(sach).join(' ')))r0=i;
  if(r0<0)throw new Error('không thấy dòng tiêu đề "KHGC THÁNG mm/yyyy"');
  var h0=R[r0].map(sach), h2=(R[r0+2]||[]).map(sach), m0=/KHGC\s+THÁNG\s+(\d{1,2})\s*\/\s*(\d{4})/i.exec(h0.join(' ')), ym=m0[2]+'-'+('0'+m0[1]).slice(-2);
  var X=[]; for(j=5;j<h2.length&&/^AH\d+$/i.test(h2[j]);j+=6)X.push(h2[j].toUpperCase());
  if(X.length<2)throw new Error('không thấy tên xưởng ở dòng tiêu đề thứ ba');
  var dk=[]; h0.forEach(function(c,k){var m=/DỰ KIẾN THÁNG (\d{2})\/(\d{4})/i.exec(c); if(!m)return; for(var q=0;q<X.length;q++)if((h2[k+q]||'').toUpperCase()!==X[q])throw new Error('cột dự kiến tháng '+m[1]+'/'+m[2]+' không đủ xưởng'); dk.push([m[2]+'-'+m[1],k]);});
  var rows=[],tot=null;
  for(i=r0+4;i<R.length;i++){ var r=R[i],ten=sach(r[1]); if(ten.toUpperCase().indexOf('TỔNG CỘNG')===0){tot=r;break;} if(!/^\s*\d+\s*$/.test(String(r[0]||''))||!ten)continue;
    var o={p:ten,ton:so(r[2]),moi:so(r[3]),kh:so(r[4]),x:{},dk:{}};
    X.forEach(function(x,k){var a=[so(r[5+6*k]),so(r[6+6*k]),so(r[7+6*k])]; if(a[0]||a[1]||a[2])o.x[x]=a;});
    dk.forEach(function(d){var g={},co=0; X.forEach(function(x,k){var v=so(r[d[1]+k]); if(v){g[x]=v;co=1;}}); if(co)o.dk[d[0]]=g;});
    rows.push(o); }
  if(!tot)throw new Error('không thấy dòng TỔNG CỘNG');
  if(rows.length<3)throw new Error('đọc được quá ít dự án ('+rows.length+')');
  var lech=[]; X.forEach(function(x,k){var a=0;rows.forEach(function(o){a+=(o.x[x]||[0])[0];}); if(Math.abs(a-so(tot[5+6*k]))>2)lech.push(ym+' '+x);});
  dk.forEach(function(d){X.forEach(function(x,k){var a=0;rows.forEach(function(o){a+=(o.dk[d[0]]||{})[x]||0;}); if(Math.abs(a-so(tot[d[1]+k]))>2)lech.push(d[0]+' '+x);});});
  if(lech.length)throw new Error('tổng không khớp dòng TỔNG CỘNG của file ('+lech.slice(0,4).join(', ')+')');
  return {ym:ym,dk:dk.map(function(d){return d[0];}),xuong:X,rows:rows,tong:{ton:so(tot[2]),moi:so(tot[3]),kh:so(tot[4])},lech:[]};
}
function tai(){
  return fetch('https://docs.google.com/spreadsheets/d/'+LC+'/gviz/tq?tqx=out:csv&headers=0&sheet='+encodeURIComponent(TAB)+'&_='+Date.now(),{cache:'no-store'})
  .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();}).then(function(t){
    if(!t||/<html/i.test(t.slice(0,300)))throw new Error('không đọc được file LINK CHUNG');
    var R=csv(t), tab=sach((R[0]||[])[0]);
    if(/DANH M[ỤU]C T[ẤA]T C[ẢA] LINK/i.test(t.slice(0,400))||!/KHGC/i.test(tab))throw new Error('chưa có tab "'+TAB+'" trong file LINK CHUNG');
    if(/#REF|#N\/A|#ERROR/i.test(t.slice(0,600)))throw new Error('tab "'+TAB+'" đang báo lỗi công thức (kiểm tra tên tab ở ô A1 và quyền IMPORTRANGE)');
    var D=doc(R.slice(1)), n=new Date();
    D.src='TRACKING KHSX AH · tab "'+tab+'" · đọc trực tiếp lúc '+('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2); D.live=true;
    window.KHPBT=D; window.KHPBT_TT={ok:true}; if(window.khPbtVeLai)window.khPbtVeLai(); return D; })
  .catch(function(e){ window.KHPBT_TT={ok:false,loi:String(e&&e.message||e)}; if(window.khPbtVeLai)window.khPbtVeLai(); return null; });
}
window.KHPBLIVE={tai:tai,doc:doc,csv:csv};
tai();
})();
