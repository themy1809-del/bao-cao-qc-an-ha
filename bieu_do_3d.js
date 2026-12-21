/* bieu_do_3d.js (20/12/2026) — che do 3D cho cac bieu do ECharts SAN CO (cot, vong, duong) cua dashboard va bao cao thang.
   Khong sua tung bieu do: boc echarts.init, sau moi lan ve thi them "be day" cho cot / vong / duong khi dang o che do 3D.
   Dung chung lua chon 2D / 3D voi tien_do_3d.js (localStorage 'qcBieuDo'); ban in theo dung che do dang chon. Phai nap NGAY SAU lib/echarts.min.js. */
(function(){
  if(!window.echarts||echarts.__bd3d)return; echarts.__bd3d=1;
  var DS=[], init0=echarts.init, dang=false;
  function che(){ try{return localStorage.getItem('qcBieuDo')==='2d'?'2d':'3d';}catch(e){return '3d';} }
  function trang(inst){ if(dang)return; var o; try{o=inst.getOption();}catch(e){return;} if(!o||!o.series||!o.series.length)return;
    var on=che()==='3d', toi=document.documentElement.getAttribute('data-theme')==='dark', den=toi?'rgba(0,0,0,.7)':'rgba(10,18,40,.5)';
    var s=o.series.map(function(x){ var t=x.type;
      if(t==='bar')return {itemStyle:{shadowColor:on?den:'transparent',shadowBlur:0,shadowOffsetX:on?5:0,shadowOffsetY:on?-4:0}};
      if(t==='pie')return {itemStyle:{shadowColor:on?den:'transparent',shadowBlur:0,shadowOffsetX:0,shadowOffsetY:on?8:0}};
      if(t==='line')return {lineStyle:{shadowColor:on?den:'transparent',shadowBlur:on?2:0,shadowOffsetX:0,shadowOffsetY:on?5:0}};
      return {}; });
    dang=true; try{inst.__so({series:s});}catch(e){}finally{dang=false;} }
  echarts.init=function(){ var inst=init0.apply(echarts,arguments);
    if(inst&&!inst.__so){ inst.__so=inst.setOption; inst.setOption=function(){ var r=inst.__so.apply(inst,arguments); if(!dang&&che()==='3d')trang(inst); return r; }; DS.push(inst); }
    return inst; };
  window.BD3D={che:che, ap:function(){ DS=DS.filter(function(i){return !(i.isDisposed&&i.isDisposed());}); DS.forEach(trang); },
    doi:function(m){ try{localStorage.setItem('qcBieuDo',m||(che()==='3d'?'2d':'3d'));}catch(e){} this.ap(); if(window.TD3D&&TD3D.veLai)TD3D.veLai(); return che(); }};
})();
