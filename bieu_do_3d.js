/* bieu_do_3d.js (23/12/2026, ban 2) — che do 3D cho cac bieu do ECharts SAN CO cua dashboard va bao cao thang.
   Ban 1 chi them bong do nen khong ra hinh khoi. Ban 2 dung KHOI HOP THAT cho tung cot: mat truoc (cot goc) + MAT BEN toi hon + MAT TREN sang hon + vien canh;
   bieu do vong / tron co THANH DAY ben duoi. Khong sua tung bieu do: boc echarts.init, sau moi lan ve thi doc vi tri that cua tung cot roi ve them cac mat.
   Dung chung lua chon 2D / 3D voi tien_do_3d.js (localStorage 'qcBieuDo'); ban in theo dung che do dang chon. Phai nap NGAY SAU lib/echarts.min.js. */
(function(){
  if(!window.echarts||echarts.__bd3d)return; echarts.__bd3d=2;
  var G=echarts.graphic, DS=[], init0=echarts.init;
  function che(){ try{return localStorage.getItem('qcBieuDo')==='2d'?'2d':'3d';}catch(e){return '3d';} }
  function mau(f){ if(!f)return null; if(typeof f==='string')return f==='none'||f==='transparent'?null:f; if(f.colorStops&&f.colorStops.length)return f.colorStops[Math.floor(f.colorStops.length/2)].color; return null; }
  function toi(c,k){ try{return echarts.color.lift(c,k);}catch(e){return c;} }          /* k>0 toi hon, k<0 sang hon */
  function ec(el){ for(var k in el){ if(k.indexOf('__ec_inner_')===0){ var d=el[k]; if(d&&d.seriesIndex!=null&&d.dataIndex!=null&&d.dataIndex>=0)return d; } } return null; }
  function ve(inst){
    var zr=inst.getZr&&inst.getZr(); if(!zr)return; var bat=che()==='3d';
    if(!bat){ if(inst.__g3){ zr.remove(inst.__g3); inst.__g3=null; inst.__k3=''; } return; }
    var model; try{model=inst.getModel();}catch(e){return;} if(!model)return;
    var ds=zr.storage.getDisplayList(true), cot=[], quat=[], khoa=[];
    for(var i=0;i<ds.length;i++){ var el=ds[i]; if(el.__la3||el.invisible||(el.type!=='rect'&&el.type!=='sector'))continue; var d=ec(el); if(!d)continue;
      var s=model.getSeriesByIndex(d.seriesIndex); if(!s)continue; var c=mau(el.style&&el.style.fill); if(!c)continue;
      if(s.subType==='bar'&&el.type==='rect'){ var r=el.getBoundingRect().clone(); if(el.transform)r.applyTransform(el.transform); if(r.width<2.5||r.height<1)continue;
        var ngang=false; try{ngang=!s.getBaseAxis().isHorizontal();}catch(e){}
        cot.push({r:r,c:c,ng:ngang,el:el,op:el.style.opacity==null?1:el.style.opacity}); khoa.push([r.x|0,r.y|0,r.width|0,r.height|0,c].join(',')); }
      else if(s.subType==='pie'&&el.type==='sector'){ quat.push({el:el,c:c}); var sh=el.shape; khoa.push(['s',sh.cx|0,sh.cy|0,sh.r|0,(sh.startAngle*100)|0,(sh.endAngle*100)|0,c].join(',')); } }
    var k=khoa.join(';'); if(k===inst.__k3&&inst.__g3)return;       /* khong doi thi khong ve lai (tranh lap vo han) */
    if(inst.__g3)zr.remove(inst.__g3); var g=new G.Group(); g.silent=true; inst.__g3=g; inst.__k3=k;
    function da(pts,fill,z,z2,zl,op){ var p=new G.Polygon({shape:{points:pts},style:{fill:fill,stroke:'rgba(255,255,255,.55)',lineWidth:.8,opacity:op},silent:true,z:z,z2:z2,zlevel:zl}); p.__la3=1; g.add(p); }
    cot.forEach(function(b){ var r=b.r, day=b.ng?r.height:r.width, d=Math.max(4,Math.min(day*0.42,15)), dx=d, dy=d*0.62, x=r.x,y=r.y,w=r.width,h=r.height, e=b.el;
      da([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],toi(b.c,0.34),e.z,e.z2-1,e.zlevel,b.op);      /* mat ben phai */
      da([[x,y],[x+w,y],[x+w+dx,y-dy],[x+dx,y-dy]],toi(b.c,-0.3),e.z,e.z2-1,e.zlevel,b.op); });        /* mat tren */
    quat.forEach(function(q){ var sh=q.el.shape, e=q.el, tx=e.x||0, ty=e.y||0, DAY=13;
      for(var j=DAY;j>=1;j--){ var s2=new G.Sector({shape:{cx:sh.cx,cy:sh.cy,r0:sh.r0,r:sh.r,startAngle:sh.startAngle,endAngle:sh.endAngle,clockwise:sh.clockwise},x:tx,y:ty+j,style:{fill:toi(q.c,0.42-0.012*(DAY-j))},silent:true,z:e.z,z2:e.z2-2,zlevel:e.zlevel}); s2.__la3=1; g.add(s2); } });
    zr.add(g);
  }
  echarts.init=function(){ var inst=init0.apply(echarts,arguments);
    if(inst&&!inst.__bd3){ inst.__bd3=1; DS.push(inst); try{ inst.on('rendered',function(){ try{ve(inst);}catch(e){} }); }catch(e){} }
    return inst; };
  /* tab khac / khung iframe (Ban dieu hanh nam trong iframe cua dashboard) doi 2D-3D thi trang nay doi theo */
  window.addEventListener('storage',function(e){ if(e.key==='qcBieuDo'&&window.BD3D)BD3D.ap(); });
  window.BD3D={che:che, ap:function(){ DS=DS.filter(function(i){return !(i.isDisposed&&i.isDisposed());}); DS.forEach(function(i){ i.__k3=''; try{ve(i);}catch(e){} }); },
    doi:function(m){ try{localStorage.setItem('qcBieuDo',m||(che()==='3d'?'2d':'3d'));}catch(e){} this.ap(); if(window.TD3D&&TD3D.veLai)TD3D.veLai(); return che(); }};
})();
