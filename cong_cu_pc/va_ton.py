# -*- coding: utf-8 -*-
# 20/12/2026: gan quy uoc "khong tinh ton cho nghiem thu qua 1 nam" (qc_quy_uoc.js) vao cac trang. Chay 1 lan: python cong_cu_pc/va_ton.py .
import io,sys,os
d=sys.argv[1]
def patch(f,pairs):
    p=os.path.join(d,f); s=io.open(p,encoding='utf-8',newline='').read()
    if 'qc_quy_uoc.js' in s: print(f,'da va roi, bo qua'); return
    for a,b in pairs:
        assert s.count(a)==1,(f,a[:50],s.count(a)); s=s.replace(a,b)
    io.open(p,'w',encoding='utf-8',newline='').write(s); print(f,'ok')
G="try{window.qcQuyUoc&&window.qcQuyUoc(window.QCDATA);}catch(e){}\n"
patch('qc.html',[('["qcdata.js","qc_khoa.js",','["qcdata.js","qc_quy_uoc.js","qc_khoa.js",'),
 ("const D=window.QCDATA;",G+"const D=window.QCDATA;"),
 ("  it(true,'<b>Độ mới</b>: file cập nhật '","  try{var _gc=window.qcTonCuGhiChu&&qcTonCuGhiChu();if(_gc)it(true,'<b>Quy ước tồn</b>: '+_dhEsc(_gc)+'.');}catch(e){}\n  it(true,'<b>Độ mới</b>: file cập nhật '")])
a="f1(g.wait30)+' t đã quá 30 ngày · NCR mở '+open.length+' ('+old7.length+' phiếu >7 ngày)'"
patch('dieu_hanh.html',[('["qcdata.js",','["qcdata.js","qc_quy_uoc.js",'),
 ("var D=window.QCDATA||{rows:[],P:[],X:[],T:[],Q:[],PL:[]};",G+"var D=window.QCDATA||{rows:[],P:[],X:[],T:[],Q:[],PL:[]};"),
 ("'cập nhật '+esc(D.updated||'—')+' · '+f0(D.rows.length)+' dòng · '+D.P.length+' dự án · '+D.Q.length+' QC');","'cập nhật '+esc(D.updated||'—')+' · '+f0(D.rows.length)+' dòng · '+D.P.length+' dự án · '+D.Q.length+' QC'+((window.qcTonCuGhiChu&&qcTonCuGhiChu())?' · '+esc(qcTonCuGhiChu()):''));"),
 (a,a+"+((window.QC_TON_CU&&QC_TON_CU.n)?' · đã bỏ '+f1(QC_TON_CU.t)+' t tồn quá 1 năm (toàn nhà máy)':'')")])
for f,decl in [('bao_cao_thang.html',"var D=window.QCDATA||{rows:[],P:[],X:[],T:[],Q:[],PL:[]};"),('phan_bo_nhan_su.html',"var D=window.QCDATA||{rows:[],P:[],X:[],T:[],Q:[],PL:[]},PB="),('nhat_ky.html',"var D=window.QCDATA||{rows:[],P:[]},ALL="),('ban_do_qc.html',"var D=window.QCDATA||{rows:[],P:[],X:[],T:[],Q:[],PL:[]};"),('bao_cao_du_an.html',"var D=window.QCDATA||{P:[],PL:[],rows:[]};")]:
    patch(f,[('["qcdata.js",','["qcdata.js","qc_quy_uoc.js",'),(decl,G+decl)])
