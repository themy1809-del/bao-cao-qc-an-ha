/* xuong_3d.js (23/12/2026) — SO DO 3D cac xuong (three.js, xoay duoc), nhung vao Ban dieu hanh.
   User: trang trong 2 ben, "thay doi bang map 3D se dep hon". Moi xuong la mot lo dat tren mat bang; tren lo co cac COT KHOI (vd San xuat / Nghiem thu / Cho NT).
   Luu y: day la SO DO bo tri gon cho de nhin, KHONG phai ban ve mat bang that cua nha may.
   MA CUA DU AN (khong phai thu vien ngoai) — dat trong lib/ vi la module ES (import), bo kiem tra cu phap chi doc script thuong o thu muc goc. Nap bang <script type="module" src="lib/xuong_3d.js">. Trang goi:  x3dVe('idKhung', {ds:[{ten, phu, canhBao, cot:[{nhan,gt,mau,gt2,mau2}], dong:[[k,v,lop]]}], chuGiai:[[nhan,mau]], khiBam:fn(ten), chon:'AH3'})
   (ham x3dVe khai bao trong trang; neu module chua nap xong thi lenh duoc xep hang trong window.X3DQ). Chi doc, khong lay du lieu rieng. */
import * as THREE from './three.module.min.js';
import {OrbitControls} from './three_OrbitControls.js';

const KH={};                                                   /* moi khung mot canh */
const IT_DONG=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f0=v=>Math.round(v||0).toLocaleString('vi-VN');
function hop(w,h,d,mau,mo){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:mau,roughness:.55,metalness:.05,transparent:mo!=null,opacity:mo==null?1:mo}));
  m.castShadow=mo==null; m.receiveShadow=true; m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.55}))); return m; }
function nhan(txt,cao,mau,dam){ const c=document.createElement('canvas'),g=c.getContext('2d'),fs=56,font=(dam||700)+' '+fs+'px "Be Vietnam Pro","Segoe UI",Arial,sans-serif'; g.font=font;
  const w=Math.ceil(g.measureText(txt).width)+24; c.width=w; c.height=fs+26; g.font=font; g.textBaseline='middle'; g.fillStyle=mau||'#14213D'; g.fillText(txt,12,c.height/2+2);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false})); s.scale.set(cao*w/c.height,cao,1); return s; }
const dat=(o,x,y,z)=>{o.position.set(x,y,z);return o;};
/* bo tri lo dat: 3 lo hang truoc, con lai hang sau (so do gon) */
function viTri(n,rong,cach,sauTruoc,motHang){ cach=cach||4.3; const P=[],hang=(n<=(motHang||3)||(rong&&!motHang))?[n]:[Math.ceil(n/2),Math.floor(n/2)];   /* khung rat rong: xep 1 hang cho kin be ngang */
  hang.forEach((sl,r)=>{ for(let i=0;i<sl;i++)P.push([(i-(sl-1)/2)*8.4,(hang.length===1?0:((r===0)!==!!sauTruoc?cach:-cach))]); }); return P; }
function tao(el){
  const o={el,moc:[],khoi:[],sang:null}; el.style.position='relative';
  const cv=document.createElement('canvas'); cv.setAttribute('role','img'); cv.setAttribute('aria-label',el.getAttribute('data-mota')||'Sơ đồ 3D các xưởng; số liệu đầy đủ ở các thẻ và bảng bên dưới'); cv.style.cssText='display:block;width:100%;height:100%;border-radius:8px;cursor:grab;touch-action:pan-y'; el.appendChild(cv);
  const tip=document.createElement('div'); tip.style.cssText='position:absolute;pointer-events:none;display:none;background:#fff;color:#1B2430;border:1px solid #D9DEE6;border-radius:6px;padding:7px 10px;font-size:12px;line-height:1.45;box-shadow:0 6px 20px rgba(20,33,61,.22);max-width:270px;z-index:3'; el.appendChild(tip);
  const chu=document.createElement('div'); chu.style.cssText='position:absolute;left:10px;bottom:8px;display:flex;flex-wrap:wrap;gap:3px 12px;font-size:11.5px;color:#1B2430;background:rgba(255,255,255,.86);padding:5px 9px;border-radius:6px'; el.appendChild(chu);
  let R; try{ R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true}); }catch(e){ el.style.display='none'; return null; }
  R.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap;
  const sc=new THREE.Scene(), cam=new THREE.OrthographicCamera(-20,20,6,-6,0.1,600); cam.position.set(0,46,70);   /* phep chieu song song (khong phoi canh) de cot dung thang, khong nghieng o hai mep */
  const ctl=new OrbitControls(cam,cv); ctl.enableDamping=true; ctl.enableZoom=false; ctl.enablePan=false; ctl.maxPolarAngle=Math.PI*0.46; ctl.minPolarAngle=Math.PI*0.16; ctl.target.set(0,2.9,0); ctl.autoRotate=!IT_DONG; ctl.autoRotateSpeed=0.45;
  sc.add(new THREE.HemisphereLight(0xffffff,0xC9D2E3,1.35)); const sun=new THREE.DirectionalLight(0xffffff,1.7); sun.position.set(14,26,16); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:90}); sc.add(sun);
  const san=new THREE.Mesh(new THREE.CircleGeometry(220,64),new THREE.MeshStandardMaterial({color:0xF4F6FA,roughness:1})); san.rotation.x=-Math.PI/2; san.receiveShadow=true; sc.add(san);
  Object.assign(o,{cv,tip,chu,R,sc,cam,ctl,nhom:new THREE.Group()}); sc.add(o.nhom);
  const kich=()=>{ const w=el.clientWidth,h=el.clientHeight; if(!w||!h)return; R.setSize(w,h,false); o.ti=w/h; o.kh=0; khung(); };
  /* 23/12 (user gui anh: xoay la khoi tran ra ngoai khung, 'che het'): khung nhin tinh lai THEO GOC DANG XOAY, nen xoay goc nao cung thay du tat ca cac lo */
  const khung=()=>{ if(!o.ti)return; const az=ctl.getAzimuthalAngle(),pl=ctl.getPolarAngle(),W=(o.beNgang||26)/2,D=(o.beSau||6)/2,ca=Math.abs(Math.cos(az)),sa=Math.abs(Math.sin(az));
    const hh=Math.max((W*ca+D*sa+1.6)/o.ti,(W*sa+D*ca)*Math.cos(pl)+4.9*Math.sin(pl)+1.5+(o.cfg&&o.cfg.tenTren?(o.cfg.ds.some(d=>d.ten2)?3.0:2.1):0)); if(Math.abs(hh-o.kh)<0.01)return; o.kh=hh; const hw=hh*o.ti; cam.left=-hw; cam.right=hw; cam.top=hh; cam.bottom=-hh; cam.updateProjectionMatrix(); };
  o.kich=kich; if(window.ResizeObserver)new ResizeObserver(kich).observe(el); window.addEventListener('resize',kich);
  const ray=new THREE.Raycaster(),ch=new THREE.Vector2(); const trung=ev=>{ const r=cv.getBoundingClientRect(); ch.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(ch,cam); const h=ray.intersectObjects(o.khoi,false)[0]; return h?h.object:null; };
  cv.addEventListener('pointermove',ev=>{ const m=trung(ev); if(o.sang&&o.sang!==m){o.sang.material.emissive.setHex(0);o.sang=null;}
    if(m){ o.sang=m; m.material.emissive.setHex(0x2A3350); const tt=m.userData.tt,r=el.getBoundingClientRect(); tip.innerHTML='<b style="display:block;font-size:12.5px;margin-bottom:2px">'+esc(tt.ten)+'</b>'+tt.dong.map(d=>esc(d[0])+': <b'+(d[2]?' style="color:'+d[2]+'"':'')+'>'+esc(d[1])+'</b>').join('<br>'); tip.style.display='block';
      tip.style.left=Math.min(ev.clientX-r.left+14,r.width-280)+'px'; tip.style.top=Math.max(ev.clientY-r.top-10,6)+'px'; cv.style.cursor='pointer'; } else { tip.style.display='none'; cv.style.cursor='grab'; } });
  cv.addEventListener('pointerleave',()=>{tip.style.display='none';});
  let p0=null; cv.addEventListener('pointerdown',ev=>{p0=[ev.clientX,ev.clientY]; ctl.autoRotate=false; o.bay=null;});
  cv.addEventListener('pointerup',ev=>{ if(!p0||Math.hypot(ev.clientX-p0[0],ev.clientY-p0[1])>5)return; const m=trung(ev); if(m&&o.cfg&&o.cfg.khiBam)o.cfg.khiBam(m.userData.tt.khoa,m.userData.k); });
  (function vong(){ if(o.chet)return; requestAnimationFrame(vong); if(!el.offsetParent)return;          /* tab dang an thi khong ve */
    if(o.moc.length){ const n=performance.now(); o.moc=o.moc.filter(a=>{ const k=Math.min(Math.max((n-a.t)/(a.sp?450:850),0),1),e=1-Math.pow(1-k,3); if(a.sp)a.o.material.opacity=e; else { a.o.scale.y=Math.max(e,0.001); a.o.position.y=a.y-a.h/2+a.h/2*e; } return k<1; }); }
    if(o.bay){ const k=Math.min((performance.now()-o.bay.t)/900,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; datMay(o,o.bay.a0+o.bay.da*e,o.bay.p0+(o.bay.p1-o.bay.p0)*e); if(k>=1)o.bay=null; }
    ctl.update(); khung(); R.render(sc,cam); })();
  kich(); return o;
}
function datMay(o,a,p){ const r=85,t=o.ctl.target; o.cam.position.set(t.x+r*Math.sin(p)*Math.sin(a),t.y+r*Math.cos(p),t.z+r*Math.sin(p)*Math.cos(a)); o.cam.lookAt(t); }
function ve(id,cfg){
  const el=typeof id==='string'?document.getElementById(id):id; if(!el)return; if(KH[el.id]&&KH[el.id].el!==el){ const cu=KH[el.id]; cu.chet=true; try{cu.R.dispose();cu.R.forceContextLoss();}catch(e){} delete KH[el.id]; }   /* khung cu da bi trang ve lai: bo canh cu */
  const o=KH[el.id]||(KH[el.id]=tao(el)); if(!o)return; o.cfg=cfg;
  const rong=el.clientWidth/Math.max(el.clientHeight,1)>2.9; const khoa=JSON.stringify([rong,cfg.ds.map(d=>[d.ten,d.ten2||'',d.phu,d.canhBao,d.cot.map(c=>[Math.round(c.gt),Math.round(c.gt2||0),c.chu,c.mau])]),cfg.chon||'',cfg.beCot||0,cfg.tenTren?1:0]); if(khoa===o.khoa)return; const lanDau=!o.khoa; o.khoa=khoa;
  o.sc.remove(o.nhom); o.nhom.traverse(x=>{ if(x.geometry)x.geometry.dispose(); if(x.material){ if(x.material.map)x.material.map.dispose(); x.material.dispose(); } });
  const g=o.nhom=new THREE.Group(); o.sc.add(g); o.khoi=[]; o.moc=[];
  const ds=cfg.ds, P=viTri(ds.length,rong,cfg.cachHang,cfg.sauTruoc,cfg.motHang);
  /* goc may theo tung cap xem (y tuong 'camera language' tham khao tu skill morph-ppt-3d va teardown trong repo: moi cap mot goc, xoay cung mot chieu, lech 30-90 do): cfg.goc=[phuong vi, do nghieng] tinh bang do; may luot em toi goc moi */
  if(cfg.goc){ const kg=cfg.goc.join(); if(kg!==o.kGoc){ o.kGoc=kg; const a1=cfg.goc[0]*Math.PI/180,p1=cfg.goc[1]*Math.PI/180; if(lanDau||IT_DONG)datMay(o,a1,p1); else { const a0=o.ctl.getAzimuthalAngle(); let da=a1-a0; da=Math.atan2(Math.sin(da),Math.cos(da)); o.bay={t:performance.now(),a0,p0:o.ctl.getPolarAngle(),da,p1}; } } } o.beNgang=Math.max(...P.map(p=>Math.abs(p[0])))*2+7.6; o.beSau=(Math.max(...P.map(p=>p[1]))-Math.min(...P.map(p=>p[1])))+5.6; const mx=cfg.max||Math.max(1,...ds.map(d=>Math.max(...d.cot.map(c=>(c.gt||0)+(c.gt2||0))))), K=5.6/mx, t0=performance.now();
  if(new Set(P.map(p=>p[1])).size>1){ g.add(dat(hop(Math.max(...P.map(p=>Math.abs(p[0])))*2+9,0.04,1.5,0xCBD3E1),0,0.03,0)); }                    /* duong noi bo giua 2 hang */
  ds.forEach((d,i)=>{ const [x,z]=P[i], chon=cfg.chon===d.ten, tt={ten:(cfg.tienTo==null?'Xưởng ':cfg.tienTo)+d.ten,khoa:d.khoa||d.ten,dong:d.dong||[]};
    const lo=dat(hop(7.2,0.3,5.2,chon?0x14213D:(d.canhBao?0xFBE7E3:0xFFFFFF)),x,0.15,z); lo.userData.tt=tt; g.add(lo); o.khoi.push(lo);
    const n=d.cot.length, bw=Math.min(cfg.beCot||1.25,5.2/n-0.3), x0=x-(n-1)*(bw+0.42)/2;
    d.cot.forEach((c,k)=>{ let y=0.3; const xx=x0+k*(bw+0.42);
      [[c.gt,c.mau],[c.gt2,c.mau2,cfg.mo2]].forEach(([v,mau,mo])=>{ if(!(v>0))return; const h=Math.max(v*K,0.05), m=dat(hop(bw,h,bw,mau,mo),xx,y+h/2,z-0.35); m.userData.tt=tt; m.userData.k=k; g.add(m); o.khoi.push(m);
        if(!IT_DONG){ m.scale.y=0.001; m.position.y=y; o.moc.push({o:m,y:y+h/2,h,t:t0+i*110+k*60}); } y+=h; });
      const tong=(c.gt||0)+(c.gt2||0), chuCot=c.chu!=null?c.chu:(tong>0?f0(tong):''); if(chuCot){ const s=dat(nhan(chuCot,0.8,'#14213D',700),xx,y+0.75,z-0.35); g.add(s); if(!IT_DONG){ s.material.opacity=0; o.moc.push({o:s,sp:1,t:t0+i*110+500}); } } });
    /* 23/12 (user gui anh xoay ra sau: 'sao k the hien du an'): ten lo dat o mep truoc thi xoay la bi cot che -> cfg.tenTren: treo ten PHIA TREN cot, luon ve de len tren (khong bi che o goc nao) */
    if(cfg.tenTren){ const noi=(sp)=>{ sp.material.depthTest=false; sp.material.depthWrite=false; sp.renderOrder=20; return sp; };
      /* neo o dinh cot, day len tren THEO MAN HINH (sprite.center) nen may nghieng the nao ten cung nam tren cac so % */
      const t1=noi(dat(nhan(d.ten+(d.phu?' · '+d.phu:''),1.05,d.canhBao?'#B3261E':'#14213D',800),x,6.35,z-0.35)); t1.center.set(0.5,d.ten2?-2.25:-1.4); g.add(t1); if(d.ten2){ const t2=noi(dat(nhan(d.ten2,0.74,'#4A5568',600),x,6.35,z-0.35)); t2.center.set(0.5,-2.0); g.add(t2); } }
    else { g.add(dat(nhan(d.ten,d.phu?1.2:1.0,chon?'#FFFFFF':'#14213D',800),d.phu?x-2.2:x,1.0,z+2.15)); if(d.phu)g.add(dat(nhan(d.phu,0.72,chon?'#DDE5F7':(d.canhBao?'#B3261E':'#4A5568'),600),x+1.1,0.75,z+2.15)); } });
  o.chu.innerHTML=(cfg.chuGiai||[]).map(c=>'<span><i style="display:inline-block;width:11px;height:11px;border-radius:2px;background:'+c[1]+';margin-right:5px;vertical-align:-1px"></i>'+esc(c[0])+'</span>').join('');
  o.kich();
}
window.X3D={ve}; (window.X3DQ||[]).splice(0).forEach(a=>{ try{ve(a[0],a[1]);}catch(e){console.error('x3d',e);} });
