/* tien_do_3d.js (20/12/2026) — bieu do tien do dang KHOI, bat duoc 2D / 3D, dung chung cho nhieu trang va in PDF duoc.
   Moi khoi to tung lop tu duoi len: da giao -> han xong chua giao -> (trong do) cho QC han theo SPM -> rap xong cho han -> chua rap.
   Dung:  <div id="x"></div> + <script src="tien_do_3d.js"></script> + TD3D.ve('x',{kieu:...});
   Moi tab mot DANG khac nhau de nguoi xem khong nham (opt.dang):
     'cot'   cot khoi (mac dinh)      'ngang' thanh ngang      'tru' binh tru (muc day = %)
     'pheu'  pheu cong doan           'vong'  vong milestone (moi du an mot vong)   'o' bang o milestone (hang = du an, o = milestone)
   Kem: {kieu:'pt'} to theo phan tram · {nhom:'xuong'} theo xuong · {nhom:'ms'} theo milestone cua mot du an (co o chon) · {max:N}
   Nut 2D / 3D: nho lua chon trong may (localStorage 'qcBieuDo'), ap cho moi bieu do va ca ban xuat PDF.
   Nguon (CHI DOC): sheet TONG HOP BAO CAO DDC AN HA tab Data (gviz JSON) + khoi luong han CHO QC tu SPM (window.QCDATA neu trang co nap qcdata.js).
   Luu y: sheet va SPM can khoi luong khac pham vi, nen KHONG lay "QC pass" cua SPM tru vao so cua sheet; chi to phan cho QC (toi da bang phan han xong chua giao).
   Ve bang SVG tinh (khong WebGL, khong thu vien). */
(function(){
var SHEET='1kqMlDG4zJljpK9l6IpZf6-RAEdZj_CcwmliRcZgUMMs', GID='0', _dl=null, DS_VE=[];
/* lop tu duoi len: [khoa, nhan, mau mat truoc, mau mat ben, mau chu trong lop] */
var LOP=[['gi','Đã giao','#14213D','#0C152A','#fff'],['qc','Hàn xong, chưa giao','#3A5BA0','#2C467D','#fff'],
         ['cq','Trong đó chờ QC hàn (SPM)','#D98A0B','#A96A05','#1B2430'],['ch','Ráp xong, chờ hàn','#A9BBDD','#8497BD','#1B2430'],['cr','Chưa ráp hoàn thiện','#E6EAF1','#CBD2DE','#4A5568']];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function f0(v){return Math.round(v||0).toLocaleString('vi-VN');}
function so(c){ if(!c||c.v==null)return 0; var v=c.v; if(typeof v==='number')return v; v=parseFloat(String(v).replace(/,/g,'')); return isNaN(v)?0:v; }
function che(){ try{return localStorage.getItem('qcBieuDo')==='2d'?'2d':'3d';}catch(e){return '3d';} }
function tenMs(v){ v=String(v||'').replace(/\s+/g,' ').trim(); var m=v.match(/^mil+e?ston[e]?\s*0*(\d+)$/i); return m?'Milestone '+m[1]:''; }
(function css(){ if(document.getElementById('td3dCss'))return; var s=document.createElement('style'); s.id='td3dCss';
  s.textContent='.td3dCt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:2px 0 6px}.td3dCt .sg{display:inline-flex;border:1px solid var(--line,#C9D0DA);border-radius:6px;overflow:hidden}'
   +'.td3dCt button{font:inherit;font-size:12px;font-weight:700;padding:5px 12px;border:0;background:transparent;color:var(--ink,#1B2430);cursor:pointer;border-radius:0}.td3dCt button[aria-pressed=true]{background:#14213D;color:#fff}'
   +'.td3dCt select{font:inherit;font-size:12px;padding:5px 8px;border:1px solid var(--line,#C9D0DA);border-radius:6px;background:var(--card,#fff);color:var(--ink,#1B2430);max-width:100%}'
   +'.td3dCt button:focus-visible,.td3dCt select:focus-visible{outline:2px solid #2563EB;outline-offset:2px}'
   +'@media (pointer:coarse){.td3dCt button,.td3dCt select{min-height:44px;min-width:44px}}@media print{.td3dCt{display:none!important}}'
   /* chuyen dong: moi khoi moc len lan luot khi bieu do hien ra; may dat "giam chuyen dong" va ban in thi khong chay */
   +'@keyframes td3dLen{from{transform:scaleY(.02);opacity:0}to{transform:none;opacity:1}}@keyframes td3dNgang{from{transform:scaleX(.02);opacity:0}to{transform:none;opacity:1}}@keyframes td3dVong{from{transform:scale(.4) rotate(-90deg);opacity:0}to{transform:none;opacity:1}}'
   +'@media screen and (prefers-reduced-motion:no-preference){.td3d svg>g{transform-box:fill-box;transform-origin:50% 100%;animation:td3dLen .8s cubic-bezier(.2,.75,.2,1) both}.td3d svg.dN>g{transform-origin:0 50%;animation-name:td3dNgang}.td3d svg.dV>g{transform-origin:50% 50%;animation-name:td3dVong}'
   +[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(function(i){return '.td3d svg>g:nth-of-type('+i+'){animation-delay:'+(i*55)+'ms}';}).join('')+'}';
  document.head.appendChild(s); })();
function tai(ep){
  if(_dl&&!ep)return _dl;
  _dl=fetch('https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:json&headers=2&gid='+GID+(ep?'&_='+Date.now():''),{cache:'no-store'})
  .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();}).then(function(t){
    var a=t.indexOf('('),b=t.lastIndexOf(')'); if(a<0||b<=a)throw new Error('sheet trả về sai định dạng');
    var J=JSON.parse(t.slice(a+1,b)); if(J.status!=='ok'||!J.table)throw new Error('sheet báo lỗi');
    var L=J.table.cols.map(function(c){return String(c.label||'').toLowerCase().replace(/\s+/g,' ');});
    function cot(k){for(var x=0;x<L.length;x++)if(L[x].indexOf(k)>=0)return x;return -1;}
    var C={t:cot('tổng khối lượng'),rh:cot('tkl ráp hoàn thiện xong'),ha:cot('tkl hàn hoàn thiện xong'),gi:cot('tkl giao xong'),sn:cot('tkl sơn hoàn thiện xong'),sc:cot('tkl sơn hoàn thiện còn'),ma:cot('tkl mạ xong'),mc:cot('tkl mạ còn')};
    if(C.t<0||C.rh<0||C.ha<0||C.gi<0)throw new Error('sheet đổi tên cột');
    var P={},od=[],X={},ox=[];
    function moi(ten){return {ten:ten,t:0,rh:0,ha:0,gi:0,sn:0,sc:0,ma:0,mc:0};}
    J.table.rows.forEach(function(r){ var c=r.c||[], p=c[0]&&c[0].v!=null?String(c[0].v).replace(/\s+/g,' ').trim():'', hm=c[1]&&c[1].v!=null?String(c[1].v):'';
      if(!p||p.toUpperCase().indexOf('TỔNG')===0||p.indexOf('#')===0||hm.toUpperCase().indexOf('TỔNG SỐ')===0)return;
      var o=P[p]; if(!o){o=P[p]=moi(p);o.M={};o.om=[];od.push(p);}
      var xn=c[3]&&c[3].v!=null?String(c[3].v).replace(/\s+/g,'').toUpperCase():''; if(!/^AH\d+$/.test(xn))xn='Khác';
      var x=X[xn]; if(!x){x=X[xn]=moi(xn);ox.push(xn);}
      var L3=[o,x], ms=tenMs(hm); if(ms){ if(!o.M[ms]){o.M[ms]=moi(ms);o.om.push(ms);} L3.push(o.M[ms]); }
      [o,ms?o.M[ms]:null].forEach(function(q){ if(!q)return; q.X=q.X||{}; L3.push(q.X[xn]||(q.X[xn]=moi(xn))); });   /* 23/12: tach them theo xuong trong tung du an / milestone (user: 'k co xuong') */
      L3.forEach(function(q){q.t+=so(c[C.t])/1000;q.rh+=so(c[C.rh])/1000;q.ha+=so(c[C.ha])/1000;q.gi+=so(c[C.gi])/1000; ['sn','sc','ma','mc'].forEach(function(k){ if(C[k]>=0)q[k]+=Math.max(so(c[C[k]])/1000,0); }); }); });
    function ds(M,L2){return L2.map(function(k){return M[k];}).filter(function(o){return o.t>0.05;});}
    return {da:ds(P,od),xg:ds(X,ox)}; });
  return _dl;
}
/* Han dang CHO QC theo SPM (tan); khong co QCDATA thi tra null */
function qcCho(xg){ var D=window.QCDATA; if(!D||!D.P||!D.rows||!D.PL)return null; var i0=D.PL.indexOf('Chưa QC'),S={};
  if(xg){ if(!D.X)return null; D.rows.forEach(function(r){ if(r[6]!==i0)return; var n=String(D.X[r[1]]||'').replace(/\s+/g,'').toUpperCase(); if(!/^AH\d+$/.test(n))n='Khác'; S[n]=(S[n]||0)+(r[8]||0); }); return function(ten){return S[ten]||0;}; }
  D.rows.forEach(function(r){ if(r[6]===i0)S[r[0]]=(S[r[0]]||0)+(r[8]||0); });
  return function(ten){ var i=D.P.indexOf(ten), m=String(ten).match(/^\S+/); if(i<0&&m)for(var k=0;k<D.P.length;k++)if(String(D.P[k]).indexOf(m[0]+' ')===0){i=k;break;} return i<0?null:(S[i]||0); }; }
function lop(o,q){ /* cong don khong giam, khong vuot tong */
  var t=o.t, a=Math.min(o.gi,t), c=Math.max(a,Math.min(o.ha,t)), d=Math.max(c,Math.min(o.rh,t)), cq=q==null?0:Math.min(q,c-a);
  return {gi:a,qc:c-a-cq,cq:cq,ch:d-c,cr:t-d,coQC:q!=null}; }
function tenNgan(ten){ var m=String(ten).match(/^(\S+)\s+(?:DGRP|DG XK|DG TN|DG|NS TN)?\s*(.*)$/); var ma=m?m[1]:'', ten2=(m?m[2]:ten).replace(/\s*-\s*/g,' ').trim();
  var w=ten2.split(' '),d1='',d2=''; w.forEach(function(x){ if((d1+' '+x).trim().length<=15&&!d2)d1=(d1+' '+x).trim(); else if((d2+' '+x).trim().length<=15)d2=(d2+' '+x).trim(); else if(d2.slice(-1)!=='…')d2+='…'; });
  return [ma,d1,d2]; }
/* ---------- 5 DANG bieu do (opt.dang): 'cot' cot khoi · 'ngang' thanh ngang · 'tru' binh tru · 'pheu' pheu cong doan · 'vong' vong milestone ---------- */
var W1='-webkit-print-color-adjust:exact;print-color-adjust:exact';
function svg0(W,H,nhan,lop){return '<svg'+(lop?' class="'+lop+'"':'')+' viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(nhan)+'" style="display:block;max-width:'+Math.round(W*1.35)+'px;font-family:inherit;'+W1+'">';}
function tip(x){var o=x.o,pg=o.t>0?Math.round(o.gi/o.t*100):0;return '<title>'+esc(o.ten)+' — tổng '+f0(o.t)+' t · đã giao '+f0(o.gi)+' t ('+pg+'%) · hàn xong chưa giao '+f0(x.L.qc+x.L.cq)+' t'+(x.L.coQC?' (trong đó chờ QC hàn '+f0(x.L.cq)+' t)':'')+' · ráp xong chờ hàn '+f0(x.L.ch)+' t · chưa ráp '+f0(x.L.cr)+' t</title>';}
function T(x,y,s,sz,w,fill,anc,op){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anc||'middle')+'" font-size="'+sz+'" font-weight="'+(w||400)+'" fill="'+(fill||'currentColor')+'"'+(op?' opacity="'+op+'"':'')+'>'+s+'</text>';}
/* cot khoi */
function veCot(ds,c){ var d3=c.d3,pt=c.pt,BW=50,DX=d3?20:0,DY=d3?11:0,P=96,HM=pt?190:230,X0=34,Y0=pt?262:300,W=X0+ds.length*P+26,H=Y0+(c.ngan?50:78),mx=Math.max.apply(null,ds.map(function(x){return x.o.t;}));
  var s=svg0(W,H,'Biểu đồ cột khối, '+ds.length+' khối');
  if(d3)s+='<polygon points="'+(X0-22)+','+(Y0+8)+' '+(W-30)+','+(Y0+8)+' '+(W-30+DX+16)+','+(Y0-DY-8)+' '+(X0-22+DX+16)+','+(Y0-DY-8)+'" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".18" stroke-width="1"/>';
  else s+='<line x1="'+(X0-14)+'" y1="'+(Y0+.5)+'" x2="'+(W-22)+'" y2="'+(Y0+.5)+'" stroke="currentColor" stroke-opacity=".35" stroke-width="1"/>';
  ds.forEach(function(x,i){ var o=x.o,x0=X0+i*P,hT=pt?HM:Math.max(o.t/mx*HM,6),y=Y0,pg=o.t>0?Math.round(o.gi/o.t*100):0,tn=x.tn,dinh=null;
    s+='<g>'+tip(x);
    LOP.forEach(function(l){ var v=x.L[l[0]]; if(v<=0)return; var h=v/o.t*hT; if(h<0.4)return; var yt=y-h;
      s+='<rect x="'+x0+'" y="'+yt.toFixed(1)+'" width="'+BW+'" height="'+h.toFixed(1)+'" fill="'+l[2]+'"'+(d3?'':' stroke="'+l[3]+'" stroke-width=".6"')+'/>';
      if(d3)s+='<polygon points="'+(x0+BW)+','+yt.toFixed(1)+' '+(x0+BW+DX)+','+(yt-DY).toFixed(1)+' '+(x0+BW+DX)+','+(y-DY).toFixed(1)+' '+(x0+BW)+','+y.toFixed(1)+'" fill="'+l[3]+'"/>';
      s+='<line x1="'+x0+'" y1="'+yt.toFixed(1)+'" x2="'+(x0+BW)+'" y2="'+yt.toFixed(1)+'" stroke="#fff" stroke-width="1"/>';
      if(h>=15)s+=T(x0+BW/2,(yt+h/2+3.6).toFixed(1),pt?Math.round(v/o.t*100)+'%':f0(v),10.5,700,l[4]);
      y=yt; dinh=l; });
    if(d3&&dinh)s+='<polygon points="'+x0+','+y.toFixed(1)+' '+(x0+BW)+','+y.toFixed(1)+' '+(x0+BW+DX)+','+(y-DY).toFixed(1)+' '+(x0+DX)+','+(y-DY).toFixed(1)+'" fill="'+dinh[2]+'" fill-opacity=".72" stroke="#fff" stroke-width="1"/>';
    s+=T(x0+BW/2+DX/2,(y-DY-7).toFixed(1),f0(o.t)+' t',11.5,800)+T(x0+BW/2,Y0+24,esc(tn[0]),10.5,800);
    if(tn[1])s+=T(x0+BW/2,Y0+37,esc(tn[1]),9.5,400,'','',.8); if(tn[2])s+=T(x0+BW/2,Y0+49,esc(tn[2]),9.5,400,'','',.8);
    s+=T(x0+BW/2,Y0+(tn[2]?64:tn[1]?52:39),'giao '+pg+'%',10,700)+'</g>'; });
  return s+'</svg>'; }
/* thanh ngang */
function veNgang(ds,c){ var d3=c.d3,pt=c.pt,LX=214,BWm=470,RH=34,BH=17,DX=d3?9:0,DY=d3?6:0,W=LX+BWm+110,H=ds.length*RH+22,mx=Math.max.apply(null,ds.map(function(x){return x.o.t;}));
  var s=svg0(W,H,'Biểu đồ thanh ngang, '+ds.length+' dự án','dN');
  ds.forEach(function(x,i){ var o=x.o,y=14+i*RH,full=pt?BWm:Math.max(o.t/mx*BWm,6),xx=LX,pg=o.t>0?Math.round(o.gi/o.t*100):0,cuoi=null;
    s+='<g>'+tip(x)+T(LX-10,y+BH/2-1,esc(x.tn[0]),11,800,'','end')+T(LX-10,y+BH/2+11,esc((x.tn[1]+' '+x.tn[2]).trim()),9.5,400,'','end',.8);
    LOP.forEach(function(l){ var v=x.L[l[0]]; if(v<=0)return; var w=v/o.t*full; if(w<0.4)return;
      if(d3)s+='<polygon points="'+xx.toFixed(1)+','+y+' '+(xx+w).toFixed(1)+','+y+' '+(xx+w+DX).toFixed(1)+','+(y-DY)+' '+(xx+DX).toFixed(1)+','+(y-DY)+'" fill="'+l[2]+'" fill-opacity=".72"/>';
      s+='<rect x="'+xx.toFixed(1)+'" y="'+y+'" width="'+w.toFixed(1)+'" height="'+BH+'" fill="'+l[2]+'"'+(d3?'':' stroke="'+l[3]+'" stroke-width=".6"')+'/>';
      if(w>=28)s+=T((xx+w/2).toFixed(1),y+BH/2+3.8,pt?Math.round(v/o.t*100)+'%':f0(v),10,700,l[4]);
      xx+=w; cuoi=l; s+='<line x1="'+xx.toFixed(1)+'" y1="'+y+'" x2="'+xx.toFixed(1)+'" y2="'+(y+BH)+'" stroke="#fff" stroke-width="1"/>'; });
    if(d3&&cuoi)s+='<polygon points="'+xx.toFixed(1)+','+y+' '+(xx+DX).toFixed(1)+','+(y-DY)+' '+(xx+DX).toFixed(1)+','+(y+BH-DY)+' '+xx.toFixed(1)+','+(y+BH)+'" fill="'+cuoi[3]+'"/>';
    s+=T((xx+DX+8).toFixed(1),y+BH/2+4,f0(o.t)+' t · giao '+pg+'%',10.5,700,'','start')+'</g>'; });
  return s+'</svg>'; }
/* binh tru: moi khoi mot binh cung co, muc day = ti le */
function veTru(ds,c){ var d3=c.d3,BW=58,RY=d3?9:0,P=98,HM=170,X0=30,Y0=226,W=X0+ds.length*P+10,H=Y0+56;
  var s=svg0(W,H,'Biểu đồ bình trụ, '+ds.length+' bình');
  ds.forEach(function(x,i){ var o=x.o,x0=X0+i*P,cx=x0+BW/2,y=Y0,pg=o.t>0?Math.round(o.gi/o.t*100):0,dau=true;
    s+='<g>'+tip(x);
    LOP.forEach(function(l){ var v=x.L[l[0]]; if(v<=0)return; var h=v/o.t*HM; if(h<0.4)return; var yt=y-h;
      if(d3&&dau)s+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+BW/2+'" ry="'+RY+'" fill="'+l[3]+'"/>';
      s+='<rect x="'+x0+'" y="'+yt.toFixed(1)+'" width="'+BW+'" height="'+h.toFixed(1)+'" fill="'+l[2]+'"'+(d3?'':' stroke="'+l[3]+'" stroke-width=".6"')+'/>';
      if(d3){ s+='<rect x="'+(x0+BW*.68)+'" y="'+yt.toFixed(1)+'" width="'+(BW*.32)+'" height="'+h.toFixed(1)+'" fill="'+l[3]+'" fill-opacity=".55"/><ellipse cx="'+cx+'" cy="'+yt.toFixed(1)+'" rx="'+BW/2+'" ry="'+RY+'" fill="'+l[2]+'" stroke="#fff" stroke-width="1"/>'; }
      else s+='<line x1="'+x0+'" y1="'+yt.toFixed(1)+'" x2="'+(x0+BW)+'" y2="'+yt.toFixed(1)+'" stroke="#fff" stroke-width="1"/>';
      if(h>=16)s+=T(cx,(yt+h/2+(d3?8:3.6)).toFixed(1),Math.round(v/o.t*100)+'%',10.5,700,l[4]);
      y=yt; dau=false; });
    s+=T(cx,Y0-HM-RY-8,f0(o.t)+' t',11.5,800)+T(cx,Y0+RY+18,esc(x.tn[0]),10.5,800)+(x.tn[1]?T(cx,Y0+RY+30,esc(x.tn[1]),9.5,400,'','',.8):'')+T(cx,Y0+RY+(x.tn[1]?43:32),'giao '+pg+'%',10,700)+'</g>'; });
  return s+'</svg>'; }
/* pheu cong doan: Tong -> rap hoan thien xong -> han xong -> da giao; be ngang = ti le so voi tong cua chinh khoi do */
var PH=[['Tổng phân bổ','#E6EAF1','#CBD2DE','#4A5568'],['Ráp hoàn thiện xong','#A9BBDD','#8497BD','#1B2430'],['Hàn xong','#3A5BA0','#2C467D','#fff'],['Đã giao','#14213D','#0C152A','#fff']];
function vePheu(ds,c){ var d3=c.d3,P=150,WM=96,BH=38,X0=4,Y0=34,RY=d3?6:0,W=X0+ds.length*P+8,H=Y0+4*BH+RY+40;
  var s=svg0(W,H,'Biểu đồ phễu công đoạn, '+ds.length+' phễu');
  ds.forEach(function(x,i){ var o=x.o,cx=X0+i*P+WM/2+8,g=Math.min(o.gi,o.t),h=Math.min(Math.max(o.ha,g),o.t),v=[o.t,Math.min(Math.max(o.rh,h),o.t),h,g]; /* xuong khong ghi rap / han (vd so che) van giu duoc tang da giao */
    var w=v.map(function(q){return Math.max(q/o.t*WM,5);}); w.push(w[3]*.82);
    s+='<g>'+tip(x)+T(cx,Y0-12,esc(x.tn[0]),11.5,800);
    for(var k=0;k<4;k++){ var y=Y0+k*BH,a=w[k]/2,b=w[k+1]/2,l=PH[k];
      s+='<polygon points="'+(cx-a).toFixed(1)+','+y+' '+(cx+a).toFixed(1)+','+y+' '+(cx+b).toFixed(1)+','+(y+BH)+' '+(cx-b).toFixed(1)+','+(y+BH)+'" fill="'+l[1]+'" stroke="#fff" stroke-width="1"/>';
      if(d3){ s+='<polygon points="'+(cx+a*.45).toFixed(1)+','+y+' '+(cx+a).toFixed(1)+','+y+' '+(cx+b).toFixed(1)+','+(y+BH)+' '+(cx+b*.45).toFixed(1)+','+(y+BH)+'" fill="'+l[2]+'" fill-opacity=".6"/>';
        if(k===3)s+='<ellipse cx="'+cx+'" cy="'+(y+BH)+'" rx="'+b.toFixed(1)+'" ry="'+(RY*b/(WM/2)).toFixed(1)+'" fill="'+l[2]+'"/>';
        s+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+a.toFixed(1)+'" ry="'+Math.max(RY*a/(WM/2),1).toFixed(1)+'" fill="'+l[1]+'" stroke="#fff" stroke-width="1"/>'; }
      var nh=f0(v[k])+(k?' · '+Math.round(v[k]/o.t*100)+'%':' t');
      if(w[k]>=62)s+=T(cx,y+BH/2+(d3?7:4),nh,10,700,l[3]); else s+=T((cx+a+6).toFixed(1),y+BH/2+(d3?7:4),nh,10,700,'','start'); }
    s+='</g>'; });
  return s+'</svg>'; }
/* vong milestone: moi du an mot vong, moi cung mot milestone (dai theo tan), mau cung theo % da giao */
var VM=['#E6EAF1','#A9BBDD','#6F8BC4','#3A5BA0','#14213D'], VN=['dưới 20%','20–40%','40–60%','60–80%','trên 80%'];
function veVong(dsP,c){ var d3=c.d3,P=124,R=40,SW=17,X0=8,CY=72,KY=d3?.74:1,W=X0+dsP.length*P+4,H=CY+R+64;
  function pol(cx,cy,r,a){a=(a-90)*Math.PI/180;return (cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)*KY).toFixed(1);}
  function cung(cx,cy,a0,a1){return 'M'+pol(cx,cy,R,a0)+' A'+R+','+(R*KY).toFixed(1)+' 0 '+(a1-a0>180?1:0)+' 1 '+pol(cx,cy,R,a1);}
  var s=svg0(W,H,'Biểu đồ vòng milestone, '+dsP.length+' dự án','dV');
  dsP.forEach(function(o,i){ var cx=X0+i*P+P/2,ms=o.om.slice().sort(function(a,b){return a.localeCompare(b,'vi',{numeric:true});}).map(function(k){return o.M[k];}).filter(function(m){return m.t>0.05;});
    var tong=ms.reduce(function(a,m){return a+m.t;},0),gi=ms.reduce(function(a,m){return a+m.gi;},0),a=0,kh=ms.length>1?3:0,tn=tenNgan(o.ten);
    s+='<g>';
    for(var lop2=d3?1:0;lop2>=0;lop2--){ a=0; ms.forEach(function(m){ var da=m.t/tong*360,p=m.t>0?m.gi/m.t:0,mau=VM[Math.min(Math.floor(p*5),4)],a1=a+Math.max(da-kh,1.2);
        if(lop2)s+='<path d="'+cung(cx,CY+8,a,a1)+'" fill="none" stroke="#0C152A" stroke-opacity=".28" stroke-width="'+SW+'"/>';
        else if(mau===VM[0])s+='<path d="'+cung(cx,CY,a,a1)+'" fill="none" stroke="#B4BDCC" stroke-width="'+(SW+1.6)+'"/>';
        if(!lop2)s+='<path d="'+cung(cx,CY,a,a1)+'" fill="none" stroke="'+mau+'" stroke-width="'+SW+'"><title>'+esc(o.ten)+' · '+esc(m.ten)+' — '+f0(m.t)+' t · đã giao '+Math.round(p*100)+'%</title></path>';
        a+=da; }); }
    s+=T(cx,CY+5,Math.round(tong>0?gi/tong*100:0)+'%',15,800)+T(cx,CY+R+26,esc(tn[0]),10.5,800)+T(cx,CY+R+38,esc(tn[1]),9.5,400,'','',.8)+T(cx,CY+R+51,ms.length+' milestone · '+f0(tong)+' t',9.5,700)+'</g>'; });
  return s+'</svg>'; }
/* o milestone (23/12, thay cho vong vi user bao "nhin khong hieu"; ban 2 cung ngay: user bao "moi kiem soat giao, chua thay tinh trang gia cong"):
   moi HANG mot du an, moi O mot milestone (M1, M2...). Trong moi o co 4 thanh: Rap hoan thien · Han · Son / ma · Giao hang (phan tram da xong).
   O vien xanh la = milestone da giao xong. Doc nhu mot bang. */
var OC=[['Ráp','Ráp hoàn thiện','#6F8FCF'],['Hàn','Hàn','#D0A035'],['Sơn','Sơn / mạ','#16917A'],['Giao','Giao hàng','#1B2F5E']];
function ptO(m){ var P=function(a,b){return b>0?Math.min(a/b*100,100):null;}, g=P(m.gi,m.t), sm=(m.sn+m.sc>m.t*0.05)?P(m.sn,m.sn+m.sc):(m.ma+m.mc>m.t*0.05?P(m.ma,m.ma+m.mc):null);
  if(sm!=null&&g!=null&&g-sm>30)sm='cn';        /* da giao nhieu hon han so son/ma da ghi -> sheet chua nhap */
  return [P(m.rh,m.t),P(m.ha,m.t),sm,g]; }
function veO(dsP,c){ /* ban 3 (23/12, user: "hoi roi, lam cho dep them"): nhan Rap/Han/Son/Giao chi ghi MOT lan o dau hang; o bo goc, thoang; 0% va 100% in nhat de mat chi dung o cho dang lam do */
  var d3=c.d3,LX=190,NX=46,CW=112,GX=14,HD=22,BP=13,CH=HD+4*BP+8,MAXC=6,mxc=0,yc=10;
  var hang=dsP.map(function(o){ var ms=o.om.map(function(k){return o.M[k];}).filter(function(m){return m.t>0.05;}).sort(function(a,b){return a.ten.localeCompare(b.ten,'vi',{numeric:true});}); if(ms.length>mxc)mxc=ms.length; return {o:o,ms:ms}; });
  hang.forEach(function(hh){ hh.y=yc; hh.dong=Math.max(Math.ceil(hh.ms.length/MAXC),1); yc+=hh.dong*(CH+14)+18; });
  var X0=LX+NX, W=X0+(Math.min(mxc,MAXC)+1)*(CW+GX)+10, H=yc, s=svg0(W,H,'Bảng ô milestone, '+hang.length+' dự án','dN');
  function o1(x,y,ten,phu,v,kieu){ /* kieu: '' thuong · 'x' da giao xong · 't' tong ca du an */
    var vien=kieu==='x'?'#2E7D5B':kieu==='t'?'#14213D':'#CFD6E2', dau=kieu==='x'?'#2E7D5B':kieu==='t'?'#14213D':'#EEF1F6', chu=kieu?'#fff':'#14213D', h='';
    if(d3)h+='<rect x="'+(x+4)+'" y="'+(y+5)+'" width="'+CW+'" height="'+CH+'" rx="7" fill="'+(kieu==='x'?'#1F5A41':kieu==='t'?'#0C152A':'#B9C2D2')+'" fill-opacity="'+(kieu?'.55':'.6')+'"/>';
    h+='<rect x="'+x+'" y="'+y+'" width="'+CW+'" height="'+CH+'" rx="7" fill="#fff" stroke="'+vien+'" stroke-width="'+(kieu?1.4:1)+'"/>'
      +'<path d="M'+x+','+(y+HD)+' v-'+(HD-7)+' a7,7 0 0 1 7,-7 h'+(CW-14)+' a7,7 0 0 1 7,7 v'+(HD-7)+' z" fill="'+dau+'"/>'
      +T(x+9,y+15,ten,11.5,800,chu,'start')+T(x+CW-9,y+15,phu,9.5,600,kieu?'#E3EAF7':'#4A5568','end');
    OC.forEach(function(cd,r){ var yy=y+HD+6+r*BP,p=v[r],bx=x+9,bw=CW-18-30;
      h+='<rect x="'+bx+'" y="'+yy+'" width="'+bw+'" height="7" rx="3.5" fill="#E9EDF3"/>';
      if(p==='cn'||p==null){ h+=T(x+CW-9,yy+7.2,'—',9.5,600,'#5B6472','end'); return; }
      if(p>0)h+='<rect x="'+bx+'" y="'+yy+'" width="'+Math.max(bw*p/100,3).toFixed(1)+'" height="7" rx="3.5" fill="'+cd[2]+'"/>';
      var nhat=p<0.5||p>=99.5; h+=T(x+CW-9,yy+7.2,Math.round(p)+'%',9.5,nhat?500:800,nhat?'#5B6472':'#14213D','end'); });
    return h; }
  hang.forEach(function(hh,i){ var o=hh.o,y0=hh.y,tn=tenNgan(o.ten),cao=hh.dong*(CH+14)-14;
    if(i)s+='<line x1="0" y1="'+(y0-9)+'" x2="'+W+'" y2="'+(y0-9)+'" stroke="#E3E7ED" stroke-width="1"/>';
    var tg=tenGon(o.ten); s+='<g>'+T(LX-8,y0+20,esc(tg[0]),12.5,800,'','end')+T(LX-8,y0+34,esc((tg[1]?tg[1]+' · ':'')+tn[0]),9.5,400,'','end',.8)+T(LX-8,y0+48,f0(o.t)+' t · '+hh.ms.length+' milestone',9.5,600,'','end',.8);
    for(var dg=0;dg<hh.dong;dg++)OC.forEach(function(cd,r){ s+=T(X0-8,y0+dg*(CH+14)+HD+13.2+r*BP,cd[0],9.5,700,cd[2]==='#D0A035'?'#8A6414':cd[2],'end'); });
    hh.ms.forEach(function(m,k){ var x=X0+(k%MAXC)*(CW+GX),y=y0+Math.floor(k/MAXC)*(CH+14),v=ptO(m),xong=v[3]!=null&&v[3]>=99.5,so=(m.ten.match(/\d+/)||[''])[0];
      s+=o1(x,y,'M'+so,xong?'đã giao xong':f0(m.t)+' t',v,xong?'x':'')+'<title>'+esc(o.ten)+' · '+esc(m.ten)+' — '+f0(m.t)+' t · ráp hoàn thiện '+f0(m.rh)+' t · hàn '+f0(m.ha)+' t · sơn '+f0(m.sn)+' t · mạ '+f0(m.ma)+' t · đã giao '+f0(m.gi)+' t</title>'; });
    s+=o1(X0+Math.min(hh.ms.length,MAXC)*(CW+GX)+6,y0,'Cả dự án',f0(o.t)+' t',ptO(o),'t')+'</g>'; });
  return s+'</svg>'; }
function chuGiai(L){return '<div style="display:flex;flex-wrap:wrap;gap:4px 14px;font-size:11px;margin:2px 0 6px">'+L.map(function(l){return '<span style="display:inline-flex;align-items:center;gap:5px"><i style="display:inline-block;width:11px;height:11px;border-radius:2px;background:'+l[1]+';border:1px solid '+l[2]+';'+W1+'"></i>'+esc(l[0])+'</span>';}).join('')+'</div>';}
/* 23/12/2026 (user: "ngoai cach bo tri nay con cach khac k, 3d chuyen dong dc" + "bam xem tung cong doan dc luon"): cung so lieu voi bang o, ve thanh KHOI 3D xoay duoc (lib/xuong_3d.js).
   Moi lo = mot milestone cua du an dang chon; moi cot = mot cong doan, phan dam = da xong, phan nhat = con lai. Bam nut cong doan (hoac bam thang vao cot) de chi xem cong doan do. */
/* 23/12 (user: "nen ghi ten dung ghi ma du an"): ten gon de in len hinh — [ten chinh, loai] vd ["WOLF SUMMIT","Structural steel"]; ma du an chi con o dong phu / khi re chuot */
function tenGon(ten){ var s=String(ten||'').replace(/^\s*\S*\d{3,}\S*\s+/,'').replace(/^(DGRP|DG\s+XK|DG\s+TN|NS\s+TN|DG)\s+/i,'').replace(/\s+PRJ\b/i,'').replace(/\s+/g,' ').trim();
  var m=/\b(STRUCTUR\w*|DUCTING|SDM)\b/i.exec(s), a=s, b='';
  if(m&&m.index>0){ a=s.slice(0,m.index).replace(/[\s\-–]+$/,''); b=s.slice(m.index).replace(/\s+AND\s+/i,' & ').toLowerCase(); b=b.charAt(0).toUpperCase()+b.slice(1); b=b.replace(/\bsdm\b/ig,'SDM').replace(/\bted\b/ig,'TED').replace(/\bato\b/ig,'ATO'); }
  if(a.length>20)a=a.slice(0,19).trim()+'…'; if(b.length>22)b=b.slice(0,21).trim()+'…'; return [a||String(ten||''),b]; }
function kieuMs(){ try{ return localStorage.getItem('qcMsKieu')==='o'?'o':'k'; }catch(e){ return 'k'; } }
function nutKieu(k){ return '<span class="sg" role="group" aria-label="Cách bố trí"><button type="button" data-kieu="k" aria-pressed="'+(k==='k')+'">Khối 3D xoay được</button><button type="button" data-kieu="o" aria-pressed="'+(k==='o')+'">Bảng ô</button></span>'; }
function ganKieu(el,opt){ Array.prototype.forEach.call(el.querySelectorAll('button[data-kieu]'),function(b){ b.onclick=function(){ try{localStorage.setItem('qcMsKieu',b.getAttribute('data-kieu'));}catch(e){} ve(el,opt); }; }); }
function veK(el,opt,dsMs){
  var pj=dsMs.filter(function(o){return o.ten===opt.duAn;})[0]||null, theoX=opt.duAn==='@xg', cd=opt.cd==null?-1:opt.cd, id=(el.id||'td3d')+'_k3';   /* pj=null: TONG QUAN (theo du an, hoac theo xuong khi theoX) */
  var dsX={}; dsMs.forEach(function(o){ Object.keys(o.X||{}).forEach(function(x){ if(o.X[x].t>0.05)dsX[x]=1; }); });
  dsX=Object.keys(dsX).sort(function(a,b){return ((a==='Khác')-(b==='Khác'))||a.localeCompare(b,'vi',{numeric:true});});
  var xg=!theoX&&dsX.indexOf(opt.xg)>=0?opt.xg:'';
  function lay(o){ var q=xg?(o.X&&o.X[xg]):o; return q&&q.t>0.05?q:null; }                 /* so cua rieng mot xuong, hoac ca cac xuong */
  function chiaX(o){ var k=Object.keys(o.X||{}).filter(function(x){return o.X[x].t>0.05;}).sort(function(a,b){return o.X[b].t-o.X[a].t;}); return k.map(function(x){return x+' '+f0(o.X[x].t)+' t';}).join(' · '); }
  if(!el.querySelector('.msK3'))el.innerHTML='<div class="td3d" style="color:var(--ink,#1B2430)"><div class="msKc"></div><div class="msK3" id="'+id+'" data-mota="Khối 3D tiến độ dự án và milestone; cùng số liệu với kiểu Bảng ô" style="height:min(520px,70vh);background:linear-gradient(#F7F9FC,#E8EDF5);border-radius:8px;overflow:hidden"></div><div class="msKp"></div></div>';
  function cotCua(m){ var v=ptO(m); return OC.map(function(c,i){ var p=v[i],co=!(p==null||p==='cn'); return {nhan:c[1],gt:co?p:0,mau:c[2],gt2:co?100-p:0,mau2:'#9FB0CC',chu:co?Math.round(p)+'%':'—'}; }).filter(function(c,i){return cd<0||i===cd;}); }
  function dongCua(m,goc){ return [['Tổng',f0(m.t)+' t'],['Ráp hoàn thiện',f0(m.rh)+' t'],['Hàn',f0(m.ha)+' t'],['Sơn',f0(m.sn)+' t'],['Mạ',f0(m.ma)+' t'],['Đã giao',f0(m.gi)+' t']].concat(goc&&!xg?[['Xưởng làm',chiaX(goc)||'—']]:[]); }
  var ds, mt, ma={}, duoi=xg?' · chỉ tính phần xưởng '+esc(xg):'';
  if(pj){ var pq=lay(pj)||pj, ca=ptO(pq);
    ds=pj.om.map(function(k){return pj.M[k];}).sort(function(a,b){return a.ten.localeCompare(b.ten,'vi',{numeric:true});}).map(function(m){ var q=lay(m); if(!q)return null; var v=ptO(q),xong=v[3]!=null&&v[3]>=99.5;
      return {ten:'M'+(m.ten.match(/\d+/)||[''])[0],goc:m,q:q,phu:xong?'đã giao':f0(q.t)+' t',cot:cotCua(q),dong:dongCua(q,m)}; }).filter(Boolean);
    mt=esc(tenGon(pj.ten).join(' ').trim())+' · '+f0(pq.t)+' t · '+OC.map(function(c,i){return c[0].toLowerCase()+' '+(ca[i]==null||ca[i]==='cn'?'—':Math.round(ca[i])+'%');}).join(', ')+duoi+' · mỗi lô một milestone · bấm nút M1, M2… (hoặc bấm vào milestone trên hình) để xem bảng trả lời bên dưới hình';
  } else if(theoX){
    ds=dsX.map(function(x){ var q={ten:x,t:0,rh:0,ha:0,gi:0,sn:0,sc:0,ma:0,mc:0},n=0; dsMs.forEach(function(o){ var a=o.X&&o.X[x]; if(!a||a.t<=0.05)return; n++; ['t','rh','ha','gi','sn','sc','ma','mc'].forEach(function(k){q[k]+=a[k];}); });
      return {ten:x,phu:f0(q.t)+' t',cot:cotCua(q),dong:[['Số dự án có milestone',String(n)]].concat(dongCua(q))}; });
    mt='Tổng quan theo xưởng · mỗi lô một xưởng, cộng các dự án có milestone · bấm vào một xưởng để xem các dự án của xưởng đó';
  } else {
    ds=dsMs.map(function(o){ var q=lay(o); if(!q)return null; var tn=tenNgan(o.ten),tg=tenGon(o.ten); ma[tn[0]]=o.ten; return {ten:tg[0],ten2:tg[1],khoa:tn[0],phu:'',cot:cotCua(q),dong:[['Dự án',o.ten],['Số milestone',String(o.om.length)]].concat(dongCua(q,o))}; }).filter(Boolean);
    mt='Tổng quan '+ds.length+' dự án có milestone'+duoi+' · mỗi lô một dự án · bấm vào một dự án để xem từng milestone';
  }
  mt+=' · kéo để xoay, rê chuột để xem tấn và xưởng làm';
  var msC0=pj&&opt.msDa===pj.ten&&ds.some(function(d){return d.ten===opt.msChon;})?opt.msChon:'';
  function nhom(ten,thuoc,ds2,chon){ return '<div class="td3dCt"><span class="sg" role="group" aria-label="'+ten+'">'+ds2.map(function(b){return '<button type="button" '+thuoc+'="'+esc(b[0])+'" aria-pressed="'+(String(b[0])===String(chon))+'">'+esc(b[1])+'</button>';}).join('')+'</span></div>'; }
  el.querySelector('.msKc').innerHTML='<div class="td3dCt">'+nutKieu('k')+'<select aria-label="Chọn tổng quan hoặc một dự án"><option value=""'+(pj||theoX?'':' selected')+'>Tổng quan — theo dự án</option><option value="@xg"'+(theoX?' selected':'')+'>Tổng quan — theo xưởng</option>'+dsMs.map(function(o){return '<option'+(pj&&o.ten===pj.ten?' selected':'')+'>'+esc(o.ten)+'</option>';}).join('')+'</select></div>'
    +nhom('Công đoạn','data-cd',[[-1,'Cả 4 công đoạn']].concat(OC.map(function(c,i){return [i,c[1]];})),cd)
    +(theoX?'':nhom('Xưởng','data-xg',[['','Tất cả xưởng']].concat(dsX.map(function(x){return [x,x];})),xg))
    +(pj?nhom('Milestone','data-ms',[['','Cả dự án']].concat(ds.map(function(d){return [d.ten,d.ten];})),msC0):'')
    +'<div style="font-size:11px;color:var(--mut,#5B6472);margin-bottom:6px">'+mt+'</div>';
  if(!ds.length)ds=[{ten:'—',phu:'không có khối lượng',cot:[],dong:[]}];
  /* BANG TRA LOI (23/12, user: "gia su sep hoi milestone 1 con bao nhieu chua hoan thanh, QC da NT bao nhieu, phai len trinh bay"): bam mot milestone -> bang con lai tung cong doan + QC final pass theo ho so QC (ms_qc.js) */
  if(opt.msDa!==(pj?pj.ten:'')){ opt.msDa=pj?pj.ten:''; opt.msChon=''; }
  var msC=pj&&ds.some(function(d){return d.ten===opt.msChon;})?opt.msChon:'', kp=el.querySelector('.msKp'), dC=msC?ds.filter(function(d){return d.ten===msC;})[0]:null;
  if(!pj){ kp.innerHTML='<div style="margin-top:10px;border:1px dashed var(--line,#C9D0DA);border-radius:8px;padding:10px 14px;font-size:13px"><b>Muốn biết một milestone còn bao nhiêu chưa xong và QC đã nghiệm thu bao nhiêu:</b> chọn dự án ở ô chọn phía trên (hoặc bấm vào dự án trên hình), rồi bấm nút M1, M2… Bảng trả lời hiện ngay tại đây.</div>'; } else {
    var Q=dC?dC.q:(lay(pj)||pj), maDA=tenNgan(pj.ten)[0], QC=(opt._qc=opt._qc||{})[maDA], f1=function(v){return (Math.round((v||0)*10)/10).toLocaleString('vi-VN');};
    if(QC===undefined&&window.MSQC){ opt._qc[maDA]=null; MSQC.tai(maDA).then(function(r){opt._qc[maDA]=r||{khong:true};},function(){opt._qc[maDA]={khong:true};}).then(function(){ if(el.querySelector('.msKp'))ve(el,opt); }); }
    var coSon=Q.sn+Q.sc>Q.t*0.05, coMa=!coSon&&Q.ma+Q.mc>Q.t*0.05, vS=ptO(Q)[2];
    var H=[['Ráp hoàn thiện',Q.rh,Math.max(Q.t-Q.rh,0),'#6F8FCF'],['Hàn',Q.ha,Math.max(Q.t-Q.ha,0),'#D0A035'],
           [coMa?'Mạ':'Sơn',vS==='cn'||vS==null?null:(coMa?Q.ma:Q.sn),vS==='cn'||vS==null?null:(coMa?Q.mc:Q.sc),'#16917A'],['Giao hàng',Q.gi,Math.max(Q.t-Q.gi,0),'#1B2F5E']];
    var cauQC, tenDu=dC?dC.goc.ten:'';
    if(!window.MSQC||(QC&&(QC.khong||!QC.M)))cauQC='Dự án này chưa có hồ sơ QC theo milestone nên chưa có số QC nghiệm thu riêng từng milestone.';
    else if(!QC)cauQC='Đang đọc hồ sơ QC…';
    else { var ks=dC?[tenDu]:Object.keys(QC.M), mem=0,don=0,tan=0,donT=0; ks.forEach(function(k){var q=QC.M[k]; if(!q)return; mem+=q.mem||0; don+=q.finDone||0; tan+=q.tan||0; donT+=q.finDoneT||0;});
      if(!mem)cauQC='Hồ sơ QC chưa có cấu kiện nào ghi cho '+(dC?esc(tenDu):'dự án này')+'.';
      else if(QC.coTX&&tan>0)cauQC='<b>QC final pass '+f1(donT)+' / '+f1(tan)+' t ('+Math.round(donT/tan*100)+'%)</b> · còn <b>'+f1(Math.max(tan-donT,0))+' t</b> chưa nghiệm thu';
      else cauQC='<b>QC final pass '+f0(don)+' / '+f0(mem)+' cấu kiện ('+Math.round(don/mem*100)+'%)</b> · còn <b>'+f0(Math.max(mem-don,0))+' cấu kiện</b> chưa nghiệm thu (hồ sơ dự án này ghi theo cấu kiện, chưa có tấn)';
      if(xg)cauQC+=' · số QC tính cả milestone, hồ sơ QC không tách xưởng'; }
    kp.innerHTML='<div style="margin-top:10px;border:1px solid var(--line,#C9D0DA);border-radius:8px;padding:12px 14px;background:var(--card,#fff)">'
      +'<div style="font-size:14px;font-weight:800;margin-bottom:2px">'+esc(tenGon(pj.ten).join(' ').trim())+' · '+(dC?esc(tenDu):'cả dự án')+(xg?' · xưởng '+esc(xg):'')+' — tổng '+f1(Q.t)+' t</div>'
      +'<div style="font-size:11.5px;color:var(--mut,#5B6472);margin-bottom:8px">'+(dC?'Bấm lại vào milestone để về số cả dự án.':'Bấm vào một milestone trên hình để xem riêng milestone đó.')+(dC&&!xg&&chiaX(dC.goc)?' Xưởng làm: '+esc(chiaX(dC.goc))+'.':'')+'</div>'
      +'<table style="border-collapse:collapse;width:100%;max-width:760px;font-size:13px"><thead><tr>'+['Công đoạn','Đã xong (t)','Tỉ lệ','Còn lại (t)'].map(function(h,i){return '<th scope="col" style="text-align:'+(i?'right':'left')+';padding:5px 10px;border-bottom:2px solid var(--line,#C9D0DA);font-size:11.5px">'+h+'</th>';}).join('')+'</tr></thead><tbody>'
      +H.map(function(h){ var co=h[1]!=null,pc=co&&Q.t>0?Math.min(h[1]/(h[1]+h[2]||1)*100,100):0, o='padding:6px 10px;border-bottom:1px solid var(--line,#E3E7ED);text-align:right';
        return '<tr><th scope="row" style="text-align:left;font-weight:700;padding:6px 10px;border-bottom:1px solid var(--line,#E3E7ED)"><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:'+h[3]+';margin-right:7px"></i>'+h[0]+'</th>'
          +(co?'<td style="'+o+'">'+f1(h[1])+'</td><td style="'+o+'">'+Math.round(pc)+'%</td><td style="'+o+';font-weight:800">'+f1(h[2])+'</td>':'<td colspan="3" style="'+o+';color:var(--mut,#5B6472)">sheet chưa ghi</td>')+'</tr>'; }).join('')
      +'</tbody></table><div style="margin-top:9px;font-size:13px">'+cauQC+'</div></div>'; }
  var cfg={tienTo:'',max:100,beCot:cd<0?1.05:2.6,cachHang:6.6,sauTruoc:true,gocCao:true,mo2:0.3,motHang:5,tenTren:true,ds:ds,goc:!pj?[0,40]:cd<0?[24,52]:[42,60],   /* tong quan: nhin tu tren xuong · mot du an: goc 3/4 · mot cong doan: ha thap, lai gan */
    chuGiai:(cd<0?OC:[OC[cd]]).map(function(c){return [c[1],c[2]];}).concat([['Phần trong mờ = chưa xong','#D5DDEA'],['— = sheet chưa ghi','#fff']]),
    chon:pj?msC:'',
    khiBam:function(ten){ if(theoX){ opt.xg=ten; opt.duAn=''; ve(el,opt); return; } if(!pj){ if(ma[ten]){opt.duAn=ma[ten]; ve(el,opt);} return; } opt.msChon=(msC===ten?'':ten); opt.cuon=1; ve(el,opt); }};
  try{ if(window.X3D)X3D.ve(id,cfg); else (window.X3DQ=window.X3DQ||[]).push([id,cfg]); }catch(e){ console.error('x3d',e); }
  ganKieu(el,opt);
  Array.prototype.forEach.call(el.querySelectorAll('button[data-cd]'),function(b){ b.onclick=function(){ opt.cd=+b.getAttribute('data-cd'); ve(el,opt); }; });
  Array.prototype.forEach.call(el.querySelectorAll('button[data-ms]'),function(b){ b.onclick=function(){ opt.msChon=b.getAttribute('data-ms'); opt.cuon=1; ve(el,opt); }; });
  if(opt.cuon){ opt.cuon=0; try{ var kq=el.querySelector('.msKp'); if(kq&&kq.firstChild&&kq.getBoundingClientRect().bottom>(window.innerHeight||0))kq.scrollIntoView({behavior:'smooth',block:'nearest'}); }catch(e){} }
  Array.prototype.forEach.call(el.querySelectorAll('button[data-xg]'),function(b){ b.onclick=function(){ opt.xg=b.getAttribute('data-xg'); ve(el,opt); }; });
  var sl=el.querySelector('select'); if(sl)sl.onchange=function(){ opt.duAn=sl.value; ve(el,opt); };
}
function ve(el,opt){
  if(typeof el==='string')el=document.getElementById(el); if(!el)return; opt=opt||{};
  var cu=DS_VE.filter(function(x){return x.el===el;})[0]; if(cu)cu.opt=opt; else DS_VE.push({el:el,opt:opt});
  if(!el.firstChild)el.innerHTML='<p style="font-size:12px;color:#5B6472;margin:6px 0">Đang đọc tiến độ…</p>';
  tai(opt.docLai).then(function(R){ opt.docLai=false;
    var dang=opt.dang||'cot', xg=opt.nhom==='xuong', ms=opt.nhom==='ms', pt=opt.kieu==='pt'||dang==='tru', d3=che()==='3d', N=opt.max||8, DS, qf=null, chon='', dsMs=[], svg, cg, mt;
    dsMs=R.da.filter(function(o){return o.om.length>=2;}).sort(function(a,b){return (b.t-b.gi)-(a.t-a.gi);});
    if(dang==='o'){
      if(!dsMs.length){el.innerHTML='<p style="font-size:12px;color:#5B6472">Chưa có dự án nào ghi hạng mục theo milestone.</p>';return;}
      if(kieuMs()==='k'&&!opt.chiO){ veK(el,opt,dsMs.slice(0,opt.max||9)); return; }
      svg=veO(dsMs.slice(0,opt.max||9),{d3:d3}); cg=chuGiai(OC.map(function(c){return [c[1],c[2],c[2]];}).concat([['Ô đầu xanh lá = milestone đã giao xong','#2E7D5B','#2E7D5B'],['Ô đầu xanh đậm = cả dự án','#14213D','#14213D']])); mt='Mỗi hàng một dự án, mỗi ô một milestone · 4 thanh = phần trăm đã xong của ráp hoàn thiện, hàn, sơn / mạ, giao hàng · dấu — là sheet chưa ghi';
    } else if(dang==='vong'){
      if(!dsMs.length){el.innerHTML='<p style="font-size:12px;color:#5B6472">Chưa có dự án nào ghi hạng mục theo milestone.</p>';return;}
      svg=veVong(dsMs.slice(0,opt.max||9),{d3:d3}); cg=chuGiai(VM.map(function(m,i){return ['Đã giao '+VN[i],m,'#8497BD'];}));
      mt='Mỗi vòng một dự án, mỗi cung một milestone (dài theo khối lượng) · số giữa vòng = tỉ lệ đã giao của cả dự án';
    } else {
      if(ms){ if(!dsMs.length){el.innerHTML='<p style="font-size:12px;color:#5B6472">Chưa có dự án nào ghi hạng mục theo milestone.</p>';return;}
        try{chon=localStorage.getItem('qcBieuDoMs')||'';}catch(e){} var pj=dsMs.filter(function(o){return o.ten===(opt.duAn||chon);})[0]||dsMs[0]; chon=pj.ten;
        DS=pj.om.slice().sort(function(a,b){return a.localeCompare(b,'vi',{numeric:true});}).map(function(k){return pj.M[k];}).filter(function(o){return o.t>0.05;}); }
      else { DS=xg?R.xg:R.da; qf=dang==='pheu'?null:qcCho(xg); }
      var ds=DS.map(function(o){var q=qf?qf(o.ten):null;return {o:o,L:lop(o,q),con:Math.max(o.t-o.gi,0),tn:ms?[o.ten,'','']:xg?[o.ten==='Khác'?'Khác':'Xưởng '+o.ten,'','']:tenNgan(o.ten)};});
      if(ms)ds=ds.slice(0,14);
      else if(xg){ ds.sort(function(a,b){return ((a.o.ten==='Khác')-(b.o.ten==='Khác'))||a.o.ten.localeCompare(b.o.ten,'vi',{numeric:true});}); ds=ds.slice(0,12); }
      else { ds=ds.filter(function(x){return opt.loc?opt.loc(x.o):x.con>5;}).sort(function(a,b){return b.con-a.con;}).slice(0,N); if(pt)ds.sort(function(a,b){return (b.o.gi/b.o.t)-(a.o.gi/a.o.t);}); }
      if(!ds.length){el.innerHTML='<p style="font-size:12px;color:#5B6472">Không có khối lượng để hiển thị.</p>';return;}
      var coQC=ds.some(function(x){return x.L.coQC;}), c={d3:d3,pt:pt,ngan:xg||ms};
      svg=dang==='ngang'?veNgang(ds,c):dang==='tru'?veTru(ds,c):dang==='pheu'?vePheu(ds,c):veCot(ds,c);
      cg=dang==='pheu'?chuGiai(PH.map(function(l){return [l[0],l[1],l[2]];})):chuGiai(LOP.filter(function(l){return coQC||l[0]!=='cq';}).map(function(l){return [l[1],l[2],l[3]];}));
      mt=ms?esc(chon)+' · mỗi '+(dang==='tru'?'bình':'khối')+' một milestone':xg?'Từng xưởng, khối lượng lũy kế':ds.length+' dự án còn khối lượng chưa giao nhiều nhất'+(pt?', xếp theo tỉ lệ đã giao':'');
      mt+=dang==='pheu'?' · bề ngang mỗi tầng = tỉ lệ so với tổng phân bổ của xưởng':dang==='tru'?' · bình cùng cỡ, mức đầy = phần trăm':dang==='ngang'?(pt?' · thanh cùng độ dài, số trong thanh = phần trăm':' · độ dài thanh = tổng khối lượng, số trong thanh = tấn'):(pt?' · khối cùng chiều cao, số trong khối = phần trăm':' · chiều cao khối = tổng khối lượng, số trong khối = tấn');
    }
    var ct='<div class="td3dCt"><span class="sg" role="group" aria-label="Kiểu biểu đồ"><button type="button" data-che="2d" aria-pressed="'+(!d3)+'">2D</button><button type="button" data-che="3d" aria-pressed="'+d3+'">3D</button></span>'+(dang==='o'&&!opt.chiO?nutKieu('o'):'')
      +(ms?'<select aria-label="Chọn dự án xem theo milestone">'+dsMs.map(function(o){return '<option'+(o.ten===chon?' selected':'')+'>'+esc(o.ten)+'</option>';}).join('')+'</select>':'')+'</div>';
    el.innerHTML='<div class="td3d" style="color:var(--ink,#1B2430)">'+ct+'<div style="font-size:11px;color:var(--mut,#5B6472);margin-bottom:4px">'+mt+'</div>'+cg+svg+'</div>';
    Array.prototype.forEach.call(el.querySelectorAll('button[data-che]'),function(b){ b.onclick=function(){ try{localStorage.setItem('qcBieuDo',b.getAttribute('data-che'));}catch(e){} veLai(); if(window.BD3D)BD3D.ap(); }; });
    ganKieu(el,opt); var sl=el.querySelector('select'); if(sl)sl.onchange=function(){ try{localStorage.setItem('qcBieuDoMs',sl.value);}catch(e){} opt.duAn=sl.value; ve(el,opt); };
  }).catch(function(e){ el.innerHTML='<p style="font-size:12px;color:#B3261E">Không đọc được tiến độ ('+esc(String(e&&e.message||e))+').</p>'; });
}
function veLai(){ DS_VE.forEach(function(x){ve(x.el,x.opt);}); }
window.TD3D={ve:ve,che:che,veLai:veLai};
})();
