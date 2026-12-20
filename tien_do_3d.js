/* tien_do_3d.js (20/12/2026) — "Tien do du an dang 3D": moi du an la mot khoi dung, cao theo tong khoi luong,
   to tung lop tu duoi len: da giao -> han xong chua giao -> (trong do) cho QC han theo SPM -> rap xong cho han -> chua rap.
   Dung chung cho nhieu trang:  <div id="td3d"></div>  +  <script src="tien_do_3d.js"></script>  +  TD3D.ve('td3d',{max:8});
   Nguon (CHI DOC): sheet TONG HOP BAO CAO DDC AN HA tab Data (gviz JSON) + khoi luong han CHO QC tu SPM (window.QCDATA neu trang co nap qcdata.js).
   Luu y: sheet va SPM can khoi luong khac pham vi, nen KHONG lay "QC pass" cua SPM tru vao so cua sheet; chi to phan cho QC (toi da bang phan han xong chua giao).
   Ve bang SVG tinh (khong WebGL) de in PDF duoc va khong can thu vien. */
(function(){
var SHEET='1kqMlDG4zJljpK9l6IpZf6-RAEdZj_CcwmliRcZgUMMs', GID='0', _dl=null;
/* lop tu duoi len: [khoa, nhan, mau mat truoc, mau mat ben, mau chu trong lop] */
var LOP=[['gi','Đã giao','#14213D','#0C152A','#fff'],['qc','Hàn xong, chưa giao','#3A5BA0','#2C467D','#fff'],
         ['cq','Trong đó chờ QC hàn (SPM)','#D98A0B','#A96A05','#1B2430'],['ch','Ráp xong, chờ hàn','#A9BBDD','#8497BD','#1B2430'],['cr','Chưa ráp hoàn thiện','#E6EAF1','#CBD2DE','#4A5568']];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function f0(v){return Math.round(v||0).toLocaleString('vi-VN');}
function so(c){ if(!c||c.v==null)return 0; var v=c.v; if(typeof v==='number')return v; v=parseFloat(String(v).replace(/,/g,'')); return isNaN(v)?0:v; }
function tai(ep){
  if(_dl&&!ep)return _dl;
  _dl=fetch('https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:json&headers=2&gid='+GID+(ep?'&_='+Date.now():''),{cache:'no-store'})
  .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();}).then(function(t){
    var a=t.indexOf('('),b=t.lastIndexOf(')'); if(a<0||b<=a)throw new Error('sheet trả về sai định dạng');
    var J=JSON.parse(t.slice(a+1,b)); if(J.status!=='ok'||!J.table)throw new Error('sheet báo lỗi');
    var L=J.table.cols.map(function(c){return String(c.label||'').toLowerCase().replace(/\s+/g,' ');});
    function cot(k){for(var x=0;x<L.length;x++)if(L[x].indexOf(k)>=0)return x;return -1;}
    var C={t:cot('tổng khối lượng'),rh:cot('tkl ráp hoàn thiện xong'),ha:cot('tkl hàn hoàn thiện xong'),gi:cot('tkl giao xong')};
    if(C.t<0||C.rh<0||C.ha<0||C.gi<0)throw new Error('sheet đổi tên cột');
    var P={},od=[],X={},ox=[];
    J.table.rows.forEach(function(r){ var c=r.c||[], p=c[0]&&c[0].v!=null?String(c[0].v).replace(/\s+/g,' ').trim():'', hm=c[1]&&c[1].v!=null?String(c[1].v):'';
      if(!p||p.toUpperCase().indexOf('TỔNG')===0||p.indexOf('#')===0||hm.toUpperCase().indexOf('TỔNG SỐ')===0)return;
      var o=P[p]; if(!o){o=P[p]={ten:p,t:0,rh:0,ha:0,gi:0};od.push(p);}
      var xn=c[3]&&c[3].v!=null?String(c[3].v).replace(/\s+/g,'').toUpperCase():''; if(!/^AH\d+$/.test(xn))xn='Khác';
      var x=X[xn]; if(!x){x=X[xn]={ten:xn,t:0,rh:0,ha:0,gi:0};ox.push(xn);}
      [o,x].forEach(function(q){q.t+=so(c[C.t])/1000;q.rh+=so(c[C.rh])/1000;q.ha+=so(c[C.ha])/1000;q.gi+=so(c[C.gi])/1000;}); });
    function ds(M,L){return L.map(function(k){return M[k];}).filter(function(o){return o.t>0.05;});}
    return {da:ds(P,od),xg:ds(X,ox)}; });
  return _dl;
}
/* Han dang CHO QC theo SPM (tan), theo ten du an; khong co QCDATA thi tra null */
function qcPass(xg){ var D=window.QCDATA; if(!D||!D.P||!D.rows||!D.PL)return null; var i0=D.PL.indexOf('Chưa QC'),S={};
  if(xg){ if(!D.X)return null; D.rows.forEach(function(r){ if(r[6]!==i0)return; var n=String(D.X[r[1]]||'').replace(/\s+/g,'').toUpperCase(); if(!/^AH\d+$/.test(n))n='Khác'; S[n]=(S[n]||0)+(r[8]||0); }); return function(ten){return S[ten]||0;}; }
  D.rows.forEach(function(r){ if(r[6]===i0)S[r[0]]=(S[r[0]]||0)+(r[8]||0); });
  return function(ten){ var i=D.P.indexOf(ten), m=String(ten).match(/^\S+/); if(i<0&&m)for(var k=0;k<D.P.length;k++)if(String(D.P[k]).indexOf(m[0]+' ')===0){i=k;break;} return i<0?null:(S[i]||0); }; }
function lop(o,q){ /* cong don khong giam, khong vuot tong */
  var t=o.t, a=Math.min(o.gi,t), c=Math.max(a,Math.min(o.ha,t)), d=Math.max(c,Math.min(o.rh,t)), cq=q==null?0:Math.min(q,c-a);
  return {gi:a,qc:c-a-cq,cq:cq,ch:d-c,cr:t-d,coQC:q!=null}; }
function tenNgan(ten){ var m=String(ten).match(/^(\S+)\s+(?:DGRP|DG XK|DG TN|DG|NS TN)?\s*(.*)$/); var ma=m?m[1]:'', ten2=(m?m[2]:ten).replace(/\s*-\s*/g,' ').trim();
  var w=ten2.split(' '),d1='',d2=''; w.forEach(function(x){ if((d1+' '+x).trim().length<=15&&!d2)d1=(d1+' '+x).trim(); else if((d2+' '+x).trim().length<=15)d2=(d2+' '+x).trim(); else if(d2.slice(-1)!=='…')d2+='…'; });
  return [ma,d1,d2]; }
function ve(el,opt){
  if(typeof el==='string')el=document.getElementById(el); if(!el)return; opt=opt||{};
  el.innerHTML='<p style="font-size:12px;color:#5B6472;margin:6px 0">Đang đọc tiến độ dự án…</p>';
  tai(opt.docLai).then(function(R){
    var xg=opt.nhom==='xuong', DS=xg?R.xg:R.da, qf=qcPass(xg), N=opt.max||8;
    var ds=DS.map(function(o){var q=qf?qf(o.ten):null;return {o:o,L:lop(o,q),con:Math.max(o.t-o.gi,0)};})
      .filter(function(x){return opt.loc?opt.loc(x.o):(xg||x.con>5);}).sort(function(a,b){return xg?((a.o.ten==='Khác')-(b.o.ten==='Khác'))||a.o.ten.localeCompare(b.o.ten,'vi',{numeric:true}):b.con-a.con;}).slice(0,xg?12:N);
    if(!ds.length){el.innerHTML='<p style="font-size:12px;color:#5B6472">Không có khối lượng để hiển thị.</p>';return;}
    var coQC=ds.some(function(x){return x.L.coQC;});
    var BW=50,DX=20,DY=11,P=96,HM=230,X0=34,Y0=300, W=X0+ds.length*P+26, H=Y0+(xg?50:78), mx=Math.max.apply(null,ds.map(function(x){return x.o.t;}));
    var s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Tiến độ '+(xg?'theo xưởng':'dự án')+' dạng khối 3D: '+ds.length+' khối" style="display:block;max-width:'+Math.round(W*1.35)+'px;font-family:inherit;-webkit-print-color-adjust:exact;print-color-adjust:exact">';
    /* mat san */
    s+='<polygon points="'+(X0-22)+','+(Y0+8)+' '+(W-30)+','+(Y0+8)+' '+(W-30+DX+16)+','+(Y0-DY-8)+' '+(X0-22+DX+16)+','+(Y0-DY-8)+'" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".18" stroke-width="1"/>';
    ds.forEach(function(x,i){
      var o=x.o,x0=X0+i*P,hT=Math.max(o.t/mx*HM,6),y=Y0,tn=xg?[o.ten==='Khác'?'Khác':'Xưởng '+o.ten,'','']:tenNgan(o.ten),pg=o.t>0?Math.round(o.gi/o.t*100):0;
      s+='<g><title>'+esc(o.ten)+' — tổng '+f0(o.t)+' t · đã giao '+f0(o.gi)+' t ('+pg+'%)'+' · hàn xong chưa giao '+f0(x.L.qc+x.L.cq)+' t'+(x.L.coQC?' (trong đó chờ QC hàn '+f0(x.L.cq)+' t)':'')+' · ráp xong chờ hàn '+f0(x.L.ch)+' t · chưa ráp '+f0(x.L.cr)+' t</title>';
      var dinh=null;
      LOP.forEach(function(l){ var v=x.L[l[0]]; if(v<=0)return; var h=v/o.t*hT; if(h<0.4)return; var yt=y-h;
        s+='<rect x="'+x0+'" y="'+yt.toFixed(1)+'" width="'+BW+'" height="'+h.toFixed(1)+'" fill="'+l[2]+'"/>';
        s+='<polygon points="'+(x0+BW)+','+yt.toFixed(1)+' '+(x0+BW+DX)+','+(yt-DY).toFixed(1)+' '+(x0+BW+DX)+','+(y-DY).toFixed(1)+' '+(x0+BW)+','+y.toFixed(1)+'" fill="'+l[3]+'"/>';
        s+='<line x1="'+x0+'" y1="'+yt.toFixed(1)+'" x2="'+(x0+BW)+'" y2="'+yt.toFixed(1)+'" stroke="#fff" stroke-width="1"/>';
        if(h>=15)s+='<text x="'+(x0+BW/2)+'" y="'+(yt+h/2+3.6).toFixed(1)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="'+l[4]+'">'+f0(v)+'</text>';
        y=yt; dinh=l; });
      if(dinh)s+='<polygon points="'+x0+','+y.toFixed(1)+' '+(x0+BW)+','+y.toFixed(1)+' '+(x0+BW+DX)+','+(y-DY).toFixed(1)+' '+(x0+DX)+','+(y-DY).toFixed(1)+'" fill="'+dinh[2]+'" fill-opacity=".72" stroke="#fff" stroke-width="1"/>';
      s+='<text x="'+(x0+BW/2+DX/2)+'" y="'+(y-DY-7).toFixed(1)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">'+f0(o.t)+' t</text>';
      s+='<text x="'+(x0+BW/2)+'" y="'+(Y0+24)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">'+esc(tn[0])+'</text>';
      s+='<text x="'+(x0+BW/2)+'" y="'+(Y0+37)+'" text-anchor="middle" font-size="9.5" fill="currentColor" opacity=".8">'+esc(tn[1])+'</text>';
      if(tn[2])s+='<text x="'+(x0+BW/2)+'" y="'+(Y0+49)+'" text-anchor="middle" font-size="9.5" fill="currentColor" opacity=".8">'+esc(tn[2])+'</text>';
      s+='<text x="'+(x0+BW/2)+'" y="'+(Y0+(tn[2]?64:tn[1]?52:39))+'" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">giao '+pg+'%</text></g>';
    });
    s+='</svg>';
    var cg='<div style="display:flex;flex-wrap:wrap;gap:4px 14px;font-size:11px;margin:2px 0 6px">'+LOP.filter(function(l){return coQC||l[0]!=='cq';}).map(function(l){
      return '<span style="display:inline-flex;align-items:center;gap:5px"><i style="display:inline-block;width:11px;height:11px;border-radius:2px;background:'+l[2]+';border:1px solid '+l[3]+';-webkit-print-color-adjust:exact;print-color-adjust:exact"></i>'+esc(l[1])+'</span>';}).join('')+'</div>';
    el.innerHTML='<div class="td3d" style="color:var(--ink,#1B2430)">'+(opt.tieuDe===false?'':'<div style="font-size:11px;color:var(--mut,#5B6472);margin-bottom:4px">'+(xg?'Khối lượng phân bổ lũy kế của từng xưởng':ds.length+' dự án còn khối lượng chưa giao nhiều nhất')+' · chiều cao khối = tổng khối lượng · số trong khối = tấn</div>')+cg+s+'</div>';
  }).catch(function(e){ el.innerHTML='<p style="font-size:12px;color:#B3261E">Không đọc được tiến độ dự án ('+esc(String(e&&e.message||e))+').</p>'; });
}
window.TD3D={ve:ve};
})();
