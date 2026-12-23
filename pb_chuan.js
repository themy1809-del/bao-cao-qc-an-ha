/* pb_chuan.js — MOT NGUON CHUAN cho ke hoach phan bo (02/12/2026)
   Doc cung cac link ma ban_do_qc.html dang doc, lay tu phan_bo_qc.js (PB_DANHMUC = file "QC An Ha — LINK CHUNG"):
     - Phan bo du an theo TO cua tung xuong (PB_SHEETS; danh muc tab PHAN BO XUONG ghi de)
     - AH1 so che: ke hoach cat/khoan thang + da khoan (AH1_SHEET), cat thep theo lenh (AH1_LENH)
   Khong doc duoc link -> dung ban luu pb_to.js. Bo doc (parser) chep nguyen tu ban_do_qc.html de 2 trang ra CUNG mot so.
   Trang dung: bao_cao_thang.html. Them / doi link: sua tab PHAN BO XUONG cua LINK CHUNG, KHONG sua trong trang. */
(function(){
var PB=window.PHAN_BO_QC||{},BH={},ERR={},LIVE={},AH1={tt:'',cat:null,kh:null},AH1L={tt:'',ds:[]},DM={tt:''},pend=0,onCh=null;
function _pad2(n){return ('0'+n).slice(-2);}
function _csv(t){var out=[],row=[],f='',q=false;for(var i=0;i<t.length;i++){var ch=t[i];
  if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=ch;}
  else if(ch==='"')q=true;else if(ch===','){row.push(f);f='';}else if(ch==='\n'){row.push(f);out.push(row);row=[];f='';}else if(ch!=='\r')f+=ch;}
  if(f||row.length){row.push(f);out.push(row);}return out;}
function soEn(v){v=String(v==null?'':v).replace(/\s+/g,'');if(!v||!/\d/.test(v)||/[#!]/.test(v))return null;var am=/^\(.*\)$/.test(v);v=v.replace(/[()%,]/g,'');var n=parseFloat(v);return isFinite(n)?(am?-n:n):null;}
function pbGnSo(v){v=String(v==null?'':v).replace(/\s+/g,'');if(!v||!/\d/.test(v)||/[#!]/.test(v))return null;var am=/^\(.*\)$/.test(v);v=v.replace(/[()%]/g,'');
  if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replace(/,/g,'');else if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(',','.');var n=parseFloat(v);return isFinite(n)?(am?-n:n):null;}
function pbMaTo(t){t=String(t||'').trim();var m=/^RHT\s*(\d+)$/i.exec(t);if(m)return 'TO'+m[1]+'RH';m=/^RT\s*(\d+)$/i.exec(t);if(m)return 'TO'+m[1]+'RT';return t;}
function pbSo(v){v=String(v==null?'':v).trim().replace(/\./g,'').replace(',','.');if(v==='')return null;var n=parseFloat(v);return isNaN(n)?null:n;}
function pbTuBang(rows){var out=[],cur=null,ym='';rows.forEach(function(r){var all=r.join(' ');var mm=/TH[AÁ]NG\s*(\d{1,2})\s*\/\s*(\d{4})/i.exec(all);if(mm&&!ym)ym=mm[2]+'-'+_pad2(+mm[1]);
    var stt=String(r[1]||'').trim(),pj=String(r[2]||'').trim(),kl=pbSo(r[3]),cl=pbSo(r[4]),rt=String(r[5]||'').trim(),rht=String(r[6]||'').trim(),klr=pbSo(r[7]),klt=pbSo(r[8]),khu=String(r[9]||'').trim();
    if(/^(total|t[oổ]ng|stt)$/i.test(stt))return;
    if(pj&&/^\d{5}-\d{3}/.test(pj)){cur={ma:pj.split(' ')[0],ten:pj,kl:kl||0,conLai:cl||0,rt:rt?rt.split(/\s*[-,\/]\s*/).filter(Boolean).map(pbMaTo):[],to:[],lapThu:klt||0,khuLT:khu};out.push(cur);}
    if(!cur)return;if(rht){cur.to.push({to:pbMaTo(rht),kl:klr||0,ghi:klr==null?String(r[7]||'').trim():''});}else if(khu&&!cur.khuLT)cur.khuLT=khu;});
  return {ym:ym,rows:out};}
/* 05/12 user gui file "THEO DOI DU AN XUONG AH3 NAM 2026" (tab PHAN BO AH3-Tmm/yyyy) -> LINK CHUNG tab "WEB AH3 PB THANG" (thang | to | du_an | tan | dong | hang_muc | cong_doan | da_gc_tan | con_lai_tan).
   Ten to cua xuong: "RHT1-AH3" -> TO1RH ; "Rap tho 1-AH3" -> TO1RT ; to ngoai (GCN-TOAN PHAT) giu ten. Dong cong doan Built up: giu rieng, them chu "(Built up)" de khong cong lan vao rap hoan thien (Fit up). */
function pbToChuan(t,cd){var s=String(t||'').trim(),bu=/built/i.test(String(cd||''));if(!s)return '';var u=s.toUpperCase().replace(/\(.*?\)/g,'').replace(/\s*-\s*AH\d\s*$/,'').replace(/AH\d$/,'').trim(),m,k;
  if(/^TO\d+R[HT]$/.test(u))k=u;else if((m=/^RHT\s*(\d+)$/.exec(u)))k='TO'+m[1]+'RH';else if((m=/^(?:R[AÁ]P\s*TH[OÔ]|RT)\s*(\d+)$/.exec(u)))k='TO'+m[1]+'RT';else k=u;
  return bu?k+' (Built up)':k;}
function pbToDuAnDoc(R){if(!R||!R.length)return null;var H=R[0].map(function(c){return String(c||'').trim().toLowerCase();});var iT=H.indexOf('thang'),iO=H.indexOf('to'),iD=H.indexOf('du_an'),iK=H.indexOf('tan'),iC=H.indexOf('cong_doan'),iMo=iC>=0;if(iT<0||iO<0||iD<0||iK<0)return null;
  var M={};R.slice(1).forEach(function(r){var m=/(\d{1,2})\s*\/\s*(\d{4})/.exec(String(r[iT]||''));if(!m)return;var ym=m[2]+'-'+_pad2(+m[1]),to=pbToChuan(r[iO],iC>=0?r[iC]:''),ten=String(r[iD]||'').trim(),kl=soEn(r[iK])||0;
    if(!to||(!iMo&&!/^TO\d+R[HT]$/.test(to))||!ten||!(kl>0))return;var ma=ten.split(/\s+/)[0],G=M[ym]=M[ym]||{},g=G[ma]=G[ma]||{ma:ma,ten:ten,kl:0,conLai:0,rt:[],to:{},lapThu:0,khuLT:''};g.kl+=kl;g.to[to]=(g.to[to]||0)+kl;});
  var out={};Object.keys(M).forEach(function(ym){out[ym]=Object.keys(M[ym]).map(function(k){var g=M[ym][k];g.to=Object.keys(g.to).map(function(t){return {to:t,kl:Math.round(g.to[t]*10)/10,ghi:''};});g.kl=Math.round(g.kl*10)/10;return g;}).sort(function(a,b){return b.kl-a.kl;});});
  return Object.keys(out).length?out:null;}
function pbBHDoc(rows){var hi=-1;for(var i=0;i<Math.min(6,rows.length);i++){if(rows[i].some(function(c){return /^\s*Member No\s*$/i.test(c);})&&rows[i].some(function(c){return /Plan Workshop/i.test(c);})){hi=i;break;}}if(hi<0)return null;
  var H=rows[hi].map(function(c){return String(c||'').trim().toLowerCase();});function ix(n){for(var j=0;j<H.length;j++)if(H[j]===n)return j;return -1;}
  var cP=ix('project'),cS=ix('section'),cT=ix('tên gọi'),cPl=ix('plan workshop'),cF=ix('fitup workshop');if(cP<0||cS<0||cT<0||cPl<0||cF<0)return null;var cW=cS+2,cR=cT+1,cD=cF+1;
  function dt(v){var m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(v||'').trim());return m?m[3]+'-'+_pad2(+m[2])+'-'+_pad2(+m[1]):'';}
  var out=[];for(var r=hi+1;r<rows.length;r++){var a=rows[r],pj=String(a[cP]||'').trim();if(!pj)continue;var w=parseFloat(String(a[cW]||'').replace(/\./g,'').replace(',','.'))||0;if(w<=0)continue;
    var ft=/^TO(\d+)R([HT])AH\d$/i.exec(String(a[cF]||'').trim());out.push([pj,w/1000,dt(a[cR]),String(a[cPl]||'').trim().toUpperCase(),ft?'TO'+ft[1]+'R'+ft[2].toUpperCase():'',dt(a[cD])]);}
  return out.length?out:null;}
/* sheet "ban hanh gia cong" (AH4): tu, den = ky dang xem */
function pbBHThang(xw,tu,den){var M=BH[xw];if(!M)return null;var G={},doneT={},pend15=[];
  function add(pj,to,w,n){var ma=pj.split(' ')[0],g=G[ma]=G[ma]||{ma:ma,ten:pj,kl:0,conLai:0,rt:[],to:{},ck:{},lapThu:0,khuLT:''};g.kl+=w;g.to[to]=(g.to[to]||0)+w;g.ck[to]=(g.ck[to]||0)+(n==null?1:n);}
  M.forEach(function(r){if(!r[2]||r[2]>den)return;
    if(r[5]){if(r[5]<tu||r[5]>den)return;var to=r[4]||'';if(!to)return;add(r[0],to,r[1]);doneT[to]=(doneT[to]||0)+r[1];return;}
    var pl=r[3],mm=/^RHT(\d+)$/.exec(pl);if(mm){add(r[0],'TO'+mm[1]+'RH',r[1]);return;}
    var m2=/^RHT(\d+)\+(\d+)$/.exec(pl);if(m2){pend15.push([r[0],r[1],'TO'+m2[1]+'RH','TO'+m2[2]+'RH']);return;}
    if(pl)add(r[0],pl,r[1]);});
  pend15.forEach(function(p){var a=doneT[p[2]]||0,b=doneT[p[3]]||0,sh=a+b>0?a/(a+b):0.5;add(p[0],p[2],p[1]*sh,sh);add(p[0],p[3],p[1]*(1-sh),1-sh);});
  var rows=Object.keys(G).map(function(k){var g=G[k];g.to=Object.keys(g.to).map(function(t){return {to:t,kl:Math.round(g.to[t]*10)/10,ghi:''};}).filter(function(t){return t.kl>0.05;});g.kl=Math.round(g.kl*10)/10;return g;}).filter(function(g){return g.to.length;});
  return {src:M.src,rows:rows,live:1};}
function gio(){return new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});}
function lay(u,ok,loi){pend++;var ctl=window.AbortController?new AbortController():null,hen=setTimeout(function(){if(ctl)ctl.abort();},25000);
  fetch(u,{cache:'no-store',signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();})
   .then(function(t){clearTimeout(hen);if(/^\s*</.test(t))throw new Error('rieng');ok(t);}).catch(function(e){clearTimeout(hen);loi((e&&e.name==='AbortError')?'quá 25 giây không phản hồi':(e&&e.message==='rieng'?'chưa chia sẻ "ai có link đều xem"':(/Failed to fetch|NetworkError|Load failed/i.test((e&&e.message)||'')?'không kết nối được (mất mạng hoặc file chưa chia sẻ)':(e&&e.message)||'lỗi mạng')));})
   .then(function(){pend--;if(onCh)try{onCh();}catch(e){}});}
function G(id,q){return 'https://docs.google.com/spreadsheets/d/'+id+'/gviz/tq?tqx=out:csv&'+q;}
function ah1Doc(t){var R=_csv(t),out={};if(!R.length)return out;var H=R[0].map(function(c){return String(c||'').trim().toLowerCase();});function ix(n){return H.indexOf(n);}
  var iN=ix('nam'),iT=ix('thang0'),iX=ix('xuong_nhan'),iC=ix('cong_trinh')>=0?ix('cong_trinh'):ix('du_an'),iQ=ix('khoan'),iK=ix('kg'),iS=ix('sl');if(iN<0||iT<0||iK<0)return null;
  R.slice(1).forEach(function(r){var y=parseInt(r[iN],10),m=parseInt(r[iT],10);if(!(y>2000)||!(m>=0))return;var ym=y+'-'+_pad2(m+1);(out[ym]=out[ym]||[]).push({x:String(r[iX]||'').trim()||'—',ct:String(r[iC]||'').trim()||'—',kh:iQ>=0?/x/i.test(String(r[iQ]||'')):false,kg:soEn(r[iK])||0,sl:iS>=0?(soEn(r[iS])||0):0});});return out;}
function ah1QC(ma,ten){var L=PB.AH1_QC||[],con=null;for(var i=0;i<L.length;i++){var q=L[i];if(q.conlai){con=q.qc;continue;}if((q.ma||[]).indexOf(ma)>=0||(q.ten&&q.ten.test(ten||'')))return q.qc;}return con||'—';}
function taiSheets(){var SH=PB.PB_SHEETS||{};Object.keys(SH).forEach(function(xw){var c=SH[xw];
  lay(G(c.id,c.sheet?'sheet='+encodeURIComponent(c.sheet):'gid='+(c.gid||'0')),function(t){var R0=_csv(t),tda=pbToDuAnDoc(R0);
    if(!tda&&c.sheet&&/DANH M[ỤU]C T[ẤA]T C[ẢA] LINK/i.test(t.slice(0,400))){ERR[xw]='chưa có tab "'+c.sheet+'" trong LINK CHUNG';return;}
    if(tda){delete ERR[xw];LIVE[xw]=LIVE[xw]||{};Object.keys(tda).forEach(function(ym){LIVE[xw][ym]={src:'sheet PB tổ × dự án (LINK CHUNG) đọc lúc '+gio(),rows:tda[ym],live:1};});return;}
    var bh=pbBHDoc(R0);if(bh){delete ERR[xw];bh.src='sheet ban hành gia công đọc lúc '+gio();BH[xw]=bh;return;}
    var z=pbTuBang(R0);if(!z.ym||!z.rows.length){ERR[xw]='đọc được nhưng không đúng mẫu (tab bị đổi / xoá)';return;}
    delete ERR[xw];LIVE[xw]=LIVE[xw]||{};LIVE[xw][z.ym]={src:'sheet PB tổ đọc lúc '+gio(),rows:z.rows,live:1};},function(m){ERR[xw]=m;});});}
function load(cb){onCh=cb||null;LIVE={};BH={};ERR={};
  var dm=PB.PB_DANHMUC;
  if(dm&&dm.id)lay(G(dm.id,'headers=1&gid='+(dm.gid||'0')),function(t){var n=0;PB.PB_SHEETS=PB.PB_SHEETS||{};
      _csv(t).forEach(function(r){var x=String(r[0]||'').trim().toUpperCase(),u=String(r[1]||'');if(!/^AH\d$/.test(x))return;var m=/\/d\/([\w-]{20,})/.exec(u),g=/[#?&]gid=(\d+)/.exec(u);if(!m)return;n++;var cu=PB.PB_SHEETS[x];PB.PB_SHEETS[x]=(cu&&(cu.uutien||(cu.sheet&&cu.id===m[1])))?cu:{id:m[1],gid:g?g[1]:'0',dm:1};});
      DM={tt:'ok',luc:gio(),n:n};taiSheets();},function(m){DM={tt:'loi',loi:m};taiSheets();});
  else taiSheets();
  var C=PB.AH1_SHEET;if(C&&C.id){AH1.tt='dang';[['cat',C.gidCat],['kh',C.gidKh]].forEach(function(p){lay(G(C.id,'headers=1&gid='+p[1]),function(t){var o=ah1Doc(t);if(!o){AH1.tt='loi';AH1.loi='tab sai mẫu';return;}AH1[p[0]]=o;AH1.tt='ok';AH1.luc=gio();},function(m){if(AH1.tt!=='ok'){AH1.tt='loi';AH1.loi=m;}});});}
  var L=PB.AH1_LENH;if(L&&L.id){AH1L.tt='dang';var _lt={};/* 23/12/2026: doc ca tab nam moi (L.them), gop theo LSX, tab sau de len tab truoc */[L.gid].concat(L.them||[]).forEach(function(gidL,thuL){lay(G(L.id,'gid='+gidL+(L.range?'&range='+L.range:'')),function(t){var R=_csv(t);if(!R.length){if(!thuL){AH1L.tt='loi';AH1L.loi='trống';}return;}var H=R[0].map(function(c){return String(c||'').trim();});function ix(n){return H.indexOf(n);}
      var iL=ix('LSX'),iH=ix('Hạng mục'),iX=ix('ĐVGC'),iM=ix('MÃ DA'),iD=ix('DA'),iT=ix('Tổng KL (T)'),iC=ix('Đã cắt (T)'),iB=ix('NGÀY BAN HÀNH'),iE=ix('Kết thúc'),iW=ix('Cảnh báo trễ'),iN=ix('Ngày Trễ');
      if(iL<0||iT<0||iC<0||iB<0){if(!thuL){AH1L.tt='loi';AH1L.loi='tab sai mẫu';}return;}var ds=[];
      R.slice(1).forEach(function(r){var l=String(r[iL]||'').trim();if(!l||l==='999_999')return;var tk=pbGnSo(r[iT])||0,dc=pbGnSo(r[iC])||0,m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(String(r[iB]||'').trim());
        var ma=String(r[iM]||'').trim(),da=String(r[iD]||'').trim(),w=iW>=0?String(r[iW]||''):'',nt=iN>=0?(pbGnSo(r[iN])||0):0;
        ds.push({l:l,hm:iH>=0?String(r[iH]||'').trim():'',x:String(r[iX]||'').trim()||'—',ma:ma,da:da,qc:ah1QC(ma,da),t:tk,c:dc,con:Math.max(0,tk-dc),ym:m?m[3]+'-'+_pad2(+m[2]):'',kt:iE>=0?String(r[iE]||'').trim():'',tre:/trễ/i.test(w)?(nt||parseInt((/(\d+)/.exec(w)||[0,0])[1],10)||1):0});});
      _lt[thuL]=ds;var _M={},_thu=[];Object.keys(_lt).sort(function(a,b){return a-b;}).forEach(function(i){_lt[i].forEach(function(o){if(!(o.l in _M))_thu.push(o.l);_M[o.l]=o;});});AH1L.ds=_thu.map(function(l){return _M[l];});AH1L.tt='ok';AH1L.luc=gio();},function(m){if(!thuL){AH1L.tt='loi';AH1L.loi=m;}});});}
  if(!pend&&onCh)onCh();}
/* phan bo to cua 1 xuong trong thang ym; tu/den = ky dang xem (dung cho sheet ban hanh gia cong) */
function xuong(xw,ym,tu,den){if(BH[xw])return pbBHThang(xw,tu,den);var z=(LIVE[xw]||{})[ym];if(z)return z;z=(((window.PB_TO||{}).xuong||{})[xw]||{})[ym];if(z)return {src:'bản lưu pb_to.js ('+((window.PB_TO||{}).built||'')+')',rows:z.rows,live:0};return null;}
window.PBCHUAN={load:load,xuong:xuong,ah1:function(){return {m:AH1,l:AH1L};},err:function(){return ERR;},dm:function(){return DM;},dang:function(){return pend>0;},csv:_csv,
  nguon:function(){var SH=PB.PB_SHEETS||{},o=[];o.push({ten:'LINK CHUNG — tab PHAN BO XUONG',tt:DM.tt==='ok'?'ok':(DM.tt?'loi':'dang'),ghi:DM.tt==='ok'?(DM.n+' xưởng có link · '+DM.luc):(DM.loi||'')});
    ['AH2','AH3','AH4','AH6','AH9'].forEach(function(x){o.push({ten:'Phân bổ tổ '+x,tt:!SH[x]?'chua':(ERR[x]?'loi':((LIVE[x]||BH[x])?'ok':'dang')),ghi:!SH[x]?'xưởng chưa có sheet phân bổ tổ':(ERR[x]||((BH[x]&&BH[x].src)||''))});});
    o.push({ten:'AH1 sơ chế — kế hoạch cắt / khoan tháng',tt:AH1.tt==='ok'?'ok':(AH1.tt==='loi'?'loi':'dang'),ghi:AH1.tt==='ok'?AH1.luc:(AH1.loi||'')});
    o.push({ten:'AH1 sơ chế — cắt thép theo lệnh',tt:AH1L.tt==='ok'?'ok':(AH1L.tt==='loi'?'loi':'dang'),ghi:AH1L.tt==='ok'?((AH1L.ds||[]).length+' lệnh · '+AH1L.luc):(AH1L.loi||'')});return o;}};
})();
