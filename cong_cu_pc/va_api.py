# -*- coding: utf-8 -*-
# Them duong du phong: the <script> goi Web App bi loi (trinh duyet dang nhap nhieu tai khoan Google) -> goi lai bang fetch khong kem cookie.
import io,sys,os
d=sys.argv[1]
P={'qc.html':["sc.onerror=function(){_ASG_ST='err';if(cb)cb();};","sc.onerror=function(){_SECG_ST='err';};"],
 'dieu_hanh.html':["sc.onerror=function(){QLA.tt='loi';renderQL();};"],
 'bao_cao_du_an.html':["sc.onerror=function(){ANH.tt='loi';ve();};"],
 'ban_do_qc.html':["sc.onerror=function(){QCTO.tt='err';ra();};","sc.onerror=function(){PMS_SYNC.tt='loi';PMS_SYNC.loi='không kết nối được Web App';try{delete window[fn];}catch(e){}cb&&cb();};"],
 'phan_bo_nhan_su.html':["sc.onerror=function(){QCTO.tt='err';if(cb)cb();};"]}
for f,L in P.items():
    p=os.path.join(d,f); s=io.open(p,encoding='utf-8',newline='').read(); n=0
    assert 'apiurl.js' in s,(f,'khong nap apiurl.js')
    for a in L:
        if a not in s: print('  !! khong thay trong',f,':',a[:50]); continue
        assert s.count(a)==1,(f,a)
        body=a[len("sc.onerror=function(){"):-2]
        s=s.replace(a,"sc.onerror=function(){(window._qcApiDuPhong||function(u,f,l){l();})(sc.src,fn,function(){"+body+"});};"); n+=1
    io.open(p,'w',encoding='utf-8',newline='').write(s); print(f,'va',n,'cho')
p=os.path.join(d,'apiurl.js'); s=io.open(p,encoding='utf-8',newline='').read()
if '_qcApiDuPhong' not in s:
    s=s.rstrip('\n')+"\n/* 14/12/2026: du phong khi the <script> goi Web App bi loi (trinh duyet dang nhap nhieu tai khoan Google thi Google chuyen huong sang trang dang nhap).\n   Goi lai bang fetch KHONG kem cookie, boc JSON ra roi dua cho ham nhan cu. Chi DOC. */\nwindow._qcApiDuPhong=function(src,fn,loi){\n  try{ fetch(src,{credentials:'omit',cache:'no-store'}).then(function(r){return r.text();}).then(function(t){\n      var i=t.indexOf('('),j=t.lastIndexOf(')'); if(i<0||j<=i||typeof window[fn]!=='function')throw new Error('sai dinh dang');\n      window[fn](JSON.parse(t.slice(i+1,j)));\n    }).catch(function(){ if(loi)loi(); }); }catch(e){ if(loi)loi(); }\n};\n"
    io.open(p,'w',encoding='utf-8',newline='').write(s); print('apiurl.js: da them ham du phong')
