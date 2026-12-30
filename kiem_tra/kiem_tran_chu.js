/* kiem_tra/kiem_tran_chu.js — phan_bo_nhan_su.html tren dien thoai (320/375/414 px, 4 che do team): chu khong chong, khong tran o, trang khong rong qua man (30/12/2026) */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;
await Promise.all([320,375,414].flatMap(w=>['','KT','HAN','SON'].map(async t=>{const c=await b.newContext({viewport:{width:w,height:812},isMobile:true,hasTouch:true});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto((process.env.UA_BASE||'http://localhost:8765/')+'phan_bo_nhan_su.html');await p.waitForTimeout(3500);
await p.evaluate(t=>{if(t){document.getElementById('team').value=t;setTeam(t)}document.querySelectorAll('details').forEach(d=>d.open=true)},t);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const o={};const add=(k,e)=>{(o[k]=o[k]||[]).push(e.textContent.trim().slice(0,30))};
const tr=(e,k)=>{const q=e.getBoundingClientRect();if(!q.width)return;const g=document.createRange();g.selectNodeContents(e);for(const x of g.getClientRects())if(x.width>1&&(x.right>q.right+1.5||x.left<q.left-1.5)){add(k,e);return}};
document.querySelectorAll('#paper td,#paper th').forEach(e=>{if(!e.closest('#pgw')||e.closest('table').id==='pgw')return;tr(e,'bang#'+(e.closest('table').id||e.closest('table').parentElement.id))});
document.querySelectorAll('.qcn,.chip,.toN,.nut,.cdg,.tai>*,.xm .ch span,.gy1>*').forEach(e=>tr(e,'o.'+e.className.split(' ')[0]));
document.querySelectorAll('.mmx .qcn,.mmx .nut,.tai').forEach(e=>{if(e.getBoundingClientRect().right>innerWidth+1)add('ngoai man',e)});
const de=(sel)=>{document.querySelectorAll(sel).forEach(x=>{const k=[...x.children].map(e=>e.getBoundingClientRect()).filter(q=>q.width);for(let i=1;i<k.length;i++)if(k[i].left<k[i-1].right-1&&k[i].top<k[i-1].bottom-1&&k[i].bottom>k[i-1].top+1){add('de '+sel,x);break}})};de('.tai');de('.la');de('.gy1');
return {sw:document.documentElement.scrollWidth,o:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.length+' vd '+v.slice(0,2).join(' / ')]))}});
if(Object.keys(r.o).length||r.sw>w)bad++;console.log(w,t||'ALL',JSON.stringify(r));await c.close()})));console.log(bad?'LOI '+bad:'DAT');await b.close();if(bad)process.exitCode=1})()
