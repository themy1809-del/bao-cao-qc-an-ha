/* ms_qc.js (20/12/2026) — so QC nghiem thu THEO MILESTONE cho bao_cao_milestone.html.
   Nguon: sheet DATA ho so QC tung du an (danh muc DDC_REG) — cung nguon va cung cach doc voi tab KHSX cua qc.html. CHI DOC, khong ghi gi vao sheet.
   Bo doc ho so (DDC_CORE) nam trong qc.html: file nay lay DUNG khoi ma do tu qc.html (cung trang web) de chi co MOT ban, khong chep lai.
   Neu sua DDC_CORE trong qc.html thi trang bao cao tu theo. Bo nho tam dung chung khoa 'ddcA1_<id>' voi qc.html. */
(function(){
var REG={id:'146lyk2TjTD6LwNR9R6bpXYhKzZxXISTIDvBzEbD5tz0',gid:'1397171776'};
var ALIAS=[[/^BISON_U\d/i,'10725-003'],[/BISON \(STEEL\)/i,'10725-003'],[/SVĐ ?VINFAT/i,'10626-051']];
var _core=null,_reg=null,KQ={};
function csv(t){var R=[],row=[],cur='',q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){cur+='"';i++;}else q=false;}else cur+=c;}else{if(c==='"')q=true;else if(c===','){row.push(cur);cur='';}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(cur);cur='';if(row.length>1||row[0]!=='')R.push(row);row=[];}else cur+=c;}}if(cur!==''||row.length){row.push(cur);R.push(row);}return R;}
function url(id,p){return 'https://docs.google.com/spreadsheets/d/'+id+'/gviz/tq?tqx=out:csv&headers=0&cb='+Date.now()+'&'+p;}
function lay(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();}).then(function(t){if(!t||/<html/i.test(t.slice(0,300)))throw new Error('sheet chưa chia sẻ công khai');return csv(t);});}
function colL(n){var s='';n++;while(n>0){var m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26);}return s;}
function core(){
  if(window.DDC_CORE)return Promise.resolve();
  if(_core)return _core;
  _core=fetch('qc.html',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('không mở được qc.html');return r.text();}).then(function(t){
    var i=t.indexOf('root.DDC_CORE=API'); if(i<0)throw new Error('không thấy bộ đọc hồ sơ trong qc.html');
    var a=t.lastIndexOf('<script>',i), b=t.indexOf('</'+'script>',i); if(a<0||b<0)throw new Error('không tách được bộ đọc hồ sơ');
    (0,eval)(t.slice(a+8,b)); if(!window.DDC_CORE)throw new Error('bộ đọc hồ sơ không chạy'); });
  return _core;
}
function danhMuc(){
  if(_reg)return Promise.resolve(_reg);
  return lay(url(REG.id,'sheet='+encodeURIComponent('DANH MUC'))).then(null,function(){return lay(url(REG.id,'gid='+REG.gid));}).then(function(reg){
    var hdr=(reg[0]||[]).map(function(x){return DDC_CORE.norm(x);});
    function fi(k){for(var i=0;i<hdr.length;i++)if(hdr[i].indexOf(k)>=0)return i;return -1;}
    var iMa=fi('ma du an'),iId=fi('spreadsheet id'),iUp=fi('cap nhat cuoi'),iSpm=fi('spm'),L=[];
    reg.slice(1).forEach(function(r){var sid=String(r[iId]||'').trim();if(sid.length>20)L.push({ma:String(r[iMa]||sid).trim(),sid:sid,upd:String(r[iUp]||'').trim(),spm:iSpm>=0?String(r[iSpm]||'').trim():''});});
    _reg=L; return L; });
}
function maCua(rg){ var m=String(rg.spm||'').match(/\d{5}-\d{3}/); if(m)return m[0];
  for(var i=0;i<ALIAS.length;i++)if(ALIAS[i][0].test(rg.ma))return ALIAS[i][1];
  m=String(rg.ma).match(/\d{5}-\d{3}/); if(m)return m[0];
  try{var a=JSON.parse(localStorage.getItem('ddc_alias')||'{}')[rg.ma]; if(a)return a;}catch(e){} return ''; }
/* giong _dcLoadProject cua qc.html (cung cau truy van, cung dinh dang bo nho tam) */
function duAn(rg,force){
  var ck='ddcA1_'+rg.sid;
  if(!force){try{var c=JSON.parse(localStorage.getItem(ck)||'null');if(c&&c.upd===rg.upd&&c.P&&c.P.sel&&c.P.byGrp){var k1=Object.keys(c.P.byGrp)[0];if(!k1||k1.split('‖').length>=4)return Promise.resolve(c.P);}}catch(e){}}
  var tab='CHECK_LIST',probeCode=null;
  return lay(url(rg.sid,'sheet='+encodeURIComponent('DOI CHIEU')+'&tq='+encodeURIComponent('limit 5')))
  .then(function(dc){for(var i=0;i<dc.length;i++){var v=String(dc[i][0]||'').trim();if(v&&!/tab du lieu/i.test(v)){tab=v;break;}}},function(){})
  .then(function(){return lay(url(rg.sid,'sheet='+encodeURIComponent(tab)+'&tq='+encodeURIComponent('limit 8')));})
  .then(function(probe){
    var layout=DDC_CORE.detectLayout(probe); if(!layout)throw new Error('layout chưa hỗ trợ');
    for(var i=0;i<Math.min(4,probe.length)&&!probeCode;i++){for(var c=0;c<(probe[i]||[]).length;c++){var mm=String(probe[i][c]||'').match(/(\d{5}-\d{3})/);if(mm){probeCode=mm[1];break;}}}
    var M=DDC_CORE.buildMap(probe,layout),keys=[],k;
    for(k in M){if(k.charAt(0)!=='_'&&typeof M[k]==='number'&&M[k]>=0)keys.push(k);}
    var idxs=[];keys.forEach(function(kk){if(idxs.indexOf(M[kk])<0)idxs.push(M[kk]);});idxs.sort(function(a,b){return a-b;});
    var letters=idxs.map(colL),pnL=colL(M.pn),dwgL=M.dwg>=0?colL(M.dwg):pnL;
    var q='select '+letters.join(',')+' where '+pnL+' is not null';
    return lay(url(rg.sid,'sheet='+encodeURIComponent(tab)+'&tq='+encodeURIComponent(q))).then(function(rows){
      var pos={},M2={};idxs.forEach(function(v,i){pos[v]=i;});
      for(k in M){if(k.charAt(0)==='_')continue;M2[k]=(M[k]>=0&&pos[M[k]]!=null)?pos[M[k]]:-1;}
      var start=0;outer:for(var r=0;r<Math.min(12,rows.length);r++){var row=rows[r]||[];for(var c2=0;c2<row.length;c2++){if(/member punch no/i.test(String(row[c2]||''))){start=r+1;break outer;}}}
      var P=DDC_CORE.aggregate(rg.ma,rows,{upd:rg.upd,live:true,sid:rg.sid},{layout:layout,M:M2,start:start});
      if(!P.code&&probeCode)P.code=probeCode;
      P.sel={letters:letters.join(','),pnL:pnL,dwgL:dwgL,tab:tab,map:M2}; P.meta.sid=rg.sid;
      try{localStorage.setItem(ck,JSON.stringify({upd:rg.upd,P:P}));}
      catch(e){try{var P2=JSON.parse(JSON.stringify(P));P2.byDwg=(P2.byDwg||[]).slice(0,300);P2.warnList=(P2.warnList||[]).slice(0,200);P2.rfi=(P2.rfi||[]).slice(0,200);localStorage.setItem(ck,JSON.stringify({upd:rg.upd,P:P2}));}catch(e2){}}
      return P; }); });
}
function tenMs(v){ v=String(v==null?'':v).replace(/\s+/g,' ').trim(); var m=v.match(/^mil+e?stone?\s*0*(\d+)$/i); if(m)return 'Milestone '+m[1];
  if(!v||v==='?'||v.length<2||/^note\d|^status:/i.test(v))return '(chưa ghi hạng mục)'; return v; }
function gom(Ps){ var M={},coT=false,coTX=false;
  Ps.forEach(function(P){ Object.keys(P.byGrp||{}).forEach(function(k){ var g=P.byGrp[k],n=tenMs(k.split('‖')[0]);
    var o=M[n]||(M[n]={mem:0,tan:0,fitReq:0,fitInv:0,finInv:0,finInvT:0,finDone:0,finDoneT:0});
    ['mem','tan','fitReq','fitInv','finInv','finInvT','finDone','finDoneT'].forEach(function(f){o[f]+=g[f]||0;});
    if(g.tan>0)coT=true; if(g.finDoneT!=null&&g.tan>0)coTX=true; }); });
  return {M:M,coT:coT,coTX:coTX}; }
/* tai(ma, force) -> Promise {M, coT, coTX, tinh, nguon, loi} hoac {khong:true} */
function tai(ma,force){
  if(KQ[ma]&&!force)return Promise.resolve(KQ[ma]);
  var bs=(window.KH_MS_BOSUNG||{})[ma];
  function tinh(loi){ if(!bs)return null; var r=gom([bs]); r.tinh=true; r.nguon='bản nạp tay'+(bs.meta&&bs.meta.upd?', RFI mới nhất '+bs.meta.upd:''); r.loi=loi||[]; return r; }
  return core().then(danhMuc).then(function(L){
    var hop=L.filter(function(rg){return maCua(rg)===ma;});
    if(!hop.length)return tinh()||{khong:true};
    var Ps=[],loi=[],ch=Promise.resolve();
    hop.forEach(function(rg){ch=ch.then(function(){return duAn(rg,!!force).then(function(P){Ps.push(P);},function(e){loi.push(rg.ma+': '+String(e&&e.message||e));});});});
    return ch.then(function(){ if(!Ps.length)return tinh(loi)||{khong:true,loi:loi}; var r=gom(Ps); r.loi=loi; r.nguon=hop.map(function(x){return x.ma+(x.upd?' ('+x.upd+')':'');}).join(', '); return r; });
  },function(e){ return tinh([String(e&&e.message||e)])||{khong:true,loi:[String(e&&e.message||e)]}; })
  .then(function(r){KQ[ma]=r;return r;});
}
window.MSQC={tai:tai,tenMs:tenMs};
})();
