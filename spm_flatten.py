#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SPM PivotTable -> du lieu dashboard (CHI nha may AH + QC An Ha).
Cau truc Pivot: ROW = Project>Zone>Workshop>WorkDate>QCWorkshop>QCDate>QCUser>memo
                COL = Stage (00.BOM,01.Fitup,02.Welding,03.Painting[,04.Final]) x {Qnty,Weight}
*** TU DONG DO CULL ***: doc 2 dong tieu de (Stage + Qnty/Weight) de tim DUNG cot Weight
   va so cap row-label, nen chay duoc CA layout cu (co 04.Final) LAN moi (khong Final / lech cot).
Xuong AH = ten Workshop CO CHUA 'AHx' (vd AH2.HHT1, TO5RHAH2, RHAH3...). Factory = AHx do.
San luong/BOM/du an/QC: suy TRUC TIEP tu dong tong phu Pivot -> khop 100%, khong bleed.
Waiting (cho QC accept) = SX cua to - phan da QC accept (QCWorkshop con trong = chua QC).
Dung: python spm_flatten.py [SPM.xlsx] [out_dir]
"""
import sys, os, re, json, csv, datetime, glob
from collections import Counter, defaultdict
try:
    import openpyxl
except ImportError:
    sys.exit("Thieu thu vien: chay  pip install openpyxl")
HERE=os.path.dirname(os.path.abspath(__file__))
def find_input():
    if len(sys.argv)>1 and os.path.exists(sys.argv[1]): return sys.argv[1]
    for pat in [os.path.join(HERE,'Update spm','*.xlsx'),os.path.join(HERE,'*.xlsx'),os.path.join(os.path.dirname(HERE),'Update spm','*.xlsx')]:
        for f in sorted(glob.glob(pat),key=os.path.getmtime,reverse=True):
            b=os.path.basename(f).lower()
            if 'spm' in b and not b.startswith('~'): return f
    sys.exit("Khong tim thay file SPM (*.xlsx) trong 'Update spm'.")
# Co: --ghep (ghep vao qcdata.js cu) | --thay-sach (ghi de toan bo). Khong co co -> TU DONG (xem MERGE ben duoi)
FLAGS=[a.lower() for a in sys.argv[1:] if a.startswith('--')]
sys.argv=[sys.argv[0]]+[a for a in sys.argv[1:] if not a.startswith('--')]
INP=find_input(); ODIR=(sys.argv[2] if len(sys.argv)>2 else HERE).strip().strip('"').strip() or HERE
CANON=['AH1','AH2','AH3','AH4','AH6','AH9']
MIEN_QC_TO={'TO1TO','TO1XG','TO1TI'}   # to khong qua QC o cong doan Fitup
PROC=['Fitup','Welding','Painting','Final']            # thu tu xuat ra (Final=0 neu file khong co)
STAGE_KW=[('BOM','bom'),('Fitup','fitup'),('Welding','welding'),('Painting','painting'),('Final','final')]
AHD=re.compile(r'AH[123469]')
def ah_parse(nm):
    U=str(nm).upper(); m=AHD.search(U)
    if not m: return None,None
    return m.group(0), (U[:m.start()]+U[m.end():]).strip('. -/') or '(chung)'
def clean(v):
    s=str(v).strip(); return s[:-6].strip() if s.endswith(' Total') else s
def cset(v):
    if v in (None,''): return None
    c=clean(v); return c if (c and c!='Total') else None
def shortpj(s):
    s=str(s).strip()
    s=re.sub(r'^((?:DGRP|[0-9][\w.\-/]*)\s+)+','',s,flags=re.I)
    s=re.sub(r'\s*[\(].*$','',s).strip()
    return (s[:26]).strip() or str(s)[:26]
def _hm(ctx):      # Hang muc = Phase (neu co) ; Zone (neu co) -> 'PHASE | ZONE'
    a=(ctx[L_PHASE] if L_PHASE is not None else '') or ''
    b=(ctx[L_ZONE] if L_ZONE is not None else '') or ''
    return (a+' | '+b) if (a and b) else (a or b)
def num(v): return v if isinstance(v,(int,float)) else 0
def sstr(v): return '' if v is None else str(v).strip()
try:
    wb=openpyxl.load_workbook(INP,read_only=True,data_only=True)
except Exception as e:
    sys.exit("\n[LOI] Khong mo duoc file SPM: %s\n   File '%s' co the BI HONG / CAT CUT hoac dang mo trong Excel.\n   -> DONG Excel, COPY/XUAT lai file day du, chep de vao 'Update spm' roi chay lai.\n   (Du lieu cu duoc GIU NGUYEN, khong ghi de.)"%(e, os.path.basename(INP)))
ws=wb[wb.sheetnames[0]]
allrows=[list(r) for r in ws.iter_rows(values_only=True)]
wb.close()
maxc=max((len(r) for r in allrows[:60]),default=0)
allrows=[r+[None]*(max(maxc,22)-len(r)) for r in allrows]

# ===== TU DONG DO CULL: tim dong tieu de Stage + dong Qnty/Weight =====
HR=None
for i,r in enumerate(allrows[:40]):
    if any('bom' in sstr(c).lower() for c in r) and any('fitup' in sstr(c).lower() for c in r):
        HR=i; break
if HR is None:
    sys.exit("\n[LOI] Khong tim thay dong tieu de cong doan (00.BOM / 01.Fitup...).\n   -> File SPM co the sai dinh dang. Hay xuat lai PivotTable dung mau.")
SUB=HR+1
hdr=allrows[HR]; sub=allrows[SUB]
STG_W={}; STG_HDR={}              # stage -> cot Weight / cot tieu de (= cot Qnty dau cong doan)
for key,kw in STAGE_KW:
    for j,c in enumerate(hdr):
        if kw in sstr(c).lower():
            STG_HDR[key]=j
            wc=None
            for cc in (j,j+1,j+2):
                if cc<len(sub) and sstr(sub[cc]).lower()=='weight': wc=cc; break
            if wc is None: wc=j+1     # mac dinh Weight = cot ke phai
            STG_W[key]=wc; break
if 'BOM' not in STG_W or 'Fitup' not in STG_W:
    sys.exit("\n[LOI] Khong do duoc cot Weight cua BOM/Fitup. File sai mau.")
BOMW=STG_W['BOM']
ND=min(STG_HDR.values())          # so cot row-label = cot tieu de cong doan dau (BOM) = noi vung du lieu bat dau

if ND<4:
    sys.exit("""
[LOI] File SPM xuat SAI KIEU PIVOT: chi co %d cot nhan dong (Project, Zone).
   Cac truong Workshop / WorkDate / QCWorkshop / QCDate / QCUser dang nam o vung
   FILTER hoac bi bo khoi Pivot -> khong co du lieu chi tiet de len dashboard.
   -> Mo lai Pivot trong SPM, keo du cac truong vao vung ROWS theo thu tu:
      Project > Zone > Workshop > WorkDate > QCWorkshop > QCDate > QCUser (> memo)
      COLUMNS = Stage, VALUES = Qnty + Weight. Xuat lai file roi chay lai.
   (Du lieu cu tren dashboard duoc GIU NGUYEN, khong ghi de.)"""%ND)
DATA0=SUB+1                       # chi so dong du lieu dau tien (0-based)
PRESENT=[s for s in PROC if s in STG_W]
def gw(row,stage):                # weight cua 1 cong doan (0 neu file khong co)
    c=STG_W.get(stage)
    return num(row[c]) if (c is not None and c<len(row)) else 0
def gq(row,stage):                # so luong (Qnty) cua 1 cong doan
    c=STG_HDR.get(stage)
    return int(round(num(row[c]))) if (c is not None and c<len(row)) else 0
# ===== TU DONG NHAN DIEN VI TRI CAP row-label theo NOI DUNG =====
# (Pivot co the doi thu tu WorkDate/QCWorkshop/QCUser/QCDate giua cac lan xuat)
import collections as _co
_samp=_co.defaultdict(list)
for _row in allrows[DATA0:DATA0+8000]:
    for _c in range(1,ND):
        _v=_row[_c] if _c<len(_row) else None
        if _v not in (None,''):
            _sv=str(_v).strip()
            if _sv.endswith('Total'): _sv=_sv[:-6].strip()
            if _sv and _sv!='Total': _samp[_c].append(_sv)
def _clsfy(vals):
    if not vals: return 'empty'
    n=len(vals)
    nd=sum(1 for v in vals if re.match(r'^\d{1,2}/\d{1,2}/\d{4}$',v) or re.match(r'^\d{4}-\d{2}-\d{2}',v))
    qc=sum(1 for v in vals if re.search(r'\.(QC|VP)\b',v,re.I))
    us=sum(1 for v in vals if re.match(r'^[a-z][a-z0-9._]{1,14}$',v))
    sg=sum(1 for v in vals if re.match(r'^\d\d?\.(Waiting|Accept|Reject)',v,re.I))
    if sg/n>0.5: return 'status'
    if nd/n>0.6: return 'date'
    if qc/n>0.5: return 'qcws'
    if us/n>0.5: return 'user'
    return 'other'
_clsm={_c:_clsfy(_samp[_c]) for _c in range(1,ND)}
_dateC=sorted([c for c in _clsm if _clsm[c]=='date'])
_qcwsC=sorted([c for c in _clsm if _clsm[c]=='qcws'])
_userC=sorted([c for c in _clsm if _clsm[c]=='user'])
# Workshop = cot co nhieu gia tri chua 'AHx' nhat (khong phai cot QCWorkshop .QC/.VP).
# Zone (Hang muc) = cot nam GIUA Project va Workshop neu co -> co Zone hay khong deu chay.
def _ahRate(c):
    v=_samp.get(c) or []
    return (sum(1 for x in v if AHD.search(x.upper()))/len(v)) if v else 0
_wsC=[c for c in range(1,ND) if _clsm[c] not in ('qcws','date','user','status') and _ahRate(c)>0.5]
L_PROJ=0
L_WS=max(_wsC,key=lambda c:(_ahRate(c),-c)) if _wsC else 2   # ti le 'AHx' cao nhat (Zone co chu AH cung khong nham)
L_ZONE=1 if L_WS>=2 else None
print("   [DO CAP] Project=c0 Zone=%s Workshop=c%s"%(('c%d'%L_ZONE) if L_ZONE is not None else 'KHONG CO',L_WS))
L_WD=_dateC[0] if _dateC else 3
L_QCDATE=(_dateC[-1] if len(_dateC)>=2 else None)
L_QCWS=_qcwsC[0] if _qcwsC else 4
L_QCU=_userC[0] if _userC else None   # khong co cot nguoi kiem -> de trong, KHONG lay nham memo
_statC=sorted([c for c in _clsm if _clsm[c]=='status']); L_STATUS=_statC[0] if _statC else None
L_MEMO=ND-1
print("   [DO CAP] WorkDate=c%s QCWorkshop=c%s QCUser=c%s QCDate=c%s Status=c%s"%(L_WD,L_QCWS,L_QCU,L_QCDATE,L_STATUS))
L_PHASE=None
# ===== UU TIEN: dong 'RowAreaHeaders: Project, Phase, Zone, Workshop, ...' (SPM xuat kem) -> lay cot THEO TEN =====
_RAH=None
for _r in allrows[:HR]:
    for _c in _r:
        if isinstance(_c,str) and _c.strip().lower().startswith('rowareaheaders'):
            _RAH=[x.strip().lower() for x in _c.split(':',1)[1].split(',')]
if _RAH and len(_RAH)==ND:
    _ix=lambda *names: next((i for i,h in enumerate(_RAH) if h in names),None)
    L_PROJ=_ix('project') or 0
    L_PHASE=_ix('phase'); L_ZONE=_ix('zone'); L_WS=_ix('workshop')
    L_WD=_ix('work date','workdate'); L_QCWS=_ix('qc workshop','qcworkshop')
    L_QCDATE=_ix('qc date','qcdate'); L_QCU=_ix('qc user','qcuser')
    L_STATUS=_ix('qc status','qcstatus','status'); L_MEMO=_ix('memo')
    if L_WS is None or L_WD is None or L_QCWS is None:
        sys.exit("\n[LOI] Pivot thieu truong Workshop / Work Date / QC Workshop trong ROWS. Keo vao roi xuat lai.")
    if L_MEMO is None: L_MEMO=ND-1
    # cot QC User / QC Status co ten nhung KHONG co gia tri nao -> coi nhu khong co
    if L_QCU is not None and not _samp.get(L_QCU): L_QCU=None
    if L_STATUS is not None and not _samp.get(L_STATUS): L_STATUS=None
    print("   [DO CAP theo TEN] %s"%', '.join(_RAH))
    print("   [DO CAP] Phase=%s Zone=%s Workshop=c%s"%(L_PHASE,L_ZONE,L_WS))
    if L_QCU is None: print("   [!] QC User TRONG (khong co gia tri) -> thong ke theo nguoi QC se thieu. Kiem tra Pivot SPM.")
    # 15/10/2026: SPM Export chi xuat 7 cap + Memo — cap thu 8, 9 bi BO TRONG. Thieu ngay -> ghep sai, xoa lich su.
    if L_QCDATE is None or not _samp.get(L_QCDATE) or not _samp.get(L_WD):
        sys.exit("\n[LOI] Cot Work Date / QC Date TRONG trong file SPM (SPM chi xuat 7 cap + Memo).\n   -> Xep lai Pivot: Project > Phase > Workshop > Work Date > QC Workshop > QC User > QC Date > Memo, xuat lai.\n   (Du lieu cu duoc GIU NGUYEN, khong ghi de.)")

ctxp=None; cur_xu=cur_to=None
projBOM={}; byTo={}; byProj={}; byToProj=defaultdict(lambda:defaultdict(float)); qcW=defaultdict(lambda:defaultdict(float))
waitTo=defaultdict(float); qcAllByTo=defaultdict(float); flatAgg=defaultdict(lambda:[0.0,0.0,0.0,0.0])
fctx=[None]*ND; flatFull=[]; bomAH=defaultdict(float)
for row in allrows[DATA0:]:
    if ND>len(row): row=row+[None]*(ND-len(row))
    # ===== FLAT row-level: chi AH (Workshop chua AHx), kem QC user + phan loai QC + BOM =====
    fsub=False
    if _RAH and all(row[_i] in (None,'') for _i in range(ND)): fctx[L_MEMO]=None   # dong la khong memo -> khong ke thua memo dong truoc
    for _i in range(ND):
        _cv=row[_i]
        if _cv not in (None,''):
            _sv=str(_cv).strip()
            if _sv.endswith('Total'): fsub=True; fctx[_i]=_sv[:-6].strip()
            else: fctx[_i]=_sv
            for _j in range(_i+1,ND): fctx[_j]=None
    if not fsub:
        _bom=num(row[BOMW]); _fw=[gw(row,s) for s in PROC]   # F,W,P,Final theo thu tu PROC
        if _bom or any(_fw):
            _fx,_ft=ah_parse(fctx[L_WS] or ''); _qc=(fctx[L_QCWS] or '')
            if _fx in CANON:
                _statusRaw=(fctx[L_STATUS] if L_STATUS is not None else '') or '';_stv=_statusRaw.lower()
                if _stv:
                    _pl='Rớt' if 'reject' in _stv else ('Đã QC (AH)' if 'accept' in _stv else 'Chưa QC')
                else:
                    _pl='Đã QC (AH)' if _qc.upper().startswith('AH') else ('Chưa QC' if not _qc.strip() else 'QC khác')
                # Miễn QC: to Tole/Xa go/Tien (TO1TO/TO1XG/TO1TI) chua QC, chi co Fitup -> khong can QC
                # (khop 487/487 dong 'Miễn QC' trong qcdata.js 08/10/2026)
                if _pl not in ('Đã QC (AH)','Rớt') and _ft in MIEN_QC_TO and not (fctx[L_QCDATE] if L_QCDATE is not None else '') \
                   and not ((fctx[L_QCU] if L_QCU is not None else '') or '').strip() and not _fw[1] and not _fw[2]:
                    _pl='Miễn QC'
                _memo=(fctx[L_MEMO] if (L_MEMO is not None and L_MEMO!=L_STATUS and L_MEMO not in (L_QCU,L_QCDATE,L_QCWS,L_WD)) else '') or ''
                flatFull.append([fctx[L_PROJ] or '',_hm(fctx),_fx,_ft,fctx[L_QCDATE] or '',_qc,((fctx[L_QCU] if L_QCU is not None else '') or ''),_pl,_statusRaw]+[round(x/1000,3) for x in _fw]+[fctx[L_WD] or '']+[gq(row,'Fitup'),gq(row,'Welding'),gq(row,'Painting'),_memo])
                bomAH[fctx[L_PROJ] or '']+=_bom
    c0=cset(row[L_PROJ])
    if c0 is not None: ctxp=c0
    if c0 is not None and num(row[BOMW])>0: projBOM[ctxp]=max(projBOM.get(ctxp,0),num(row[BOMW]))
    rawws=row[L_WS]
    if rawws not in (None,'') and str(rawws).strip().endswith('Total'):
        nm=clean(rawws); xu,to=ah_parse(nm)
        if xu and xu in CANON:
            stg={s:gw(row,s) for s in PROC}
            a=byTo.setdefault((xu,to),{s:0.0 for s in PROC}); p=byProj.setdefault(ctxp,{s:0.0 for s in PROC})
            for s in PROC: a[s]+=stg[s]; p[s]+=stg[s]
            tw=sum(stg.values())
            if tw>0:
                byToProj[(xu,to)][ctxp]+=tw
                fa=flatAgg[(ctxp,xu,to)]
                for _i,_s in enumerate(PROC): fa[_i]+=stg[_s]
    vws=cset(row[L_WS])
    if vws is not None:
        _f,_t=ah_parse(vws)
        if _f in CANON: cur_xu,cur_to=_f,_t
        else: cur_xu=cur_to=None
    rawq=row[L_QCWS]
    if rawq not in (None,'') and str(rawq).strip().endswith('Total') and cur_to is not None:
        q=clean(rawq); _w=sum(gw(row,s) for s in PROC)
        qcAllByTo[(cur_xu,cur_to)]+=_w
        if q and q.upper().startswith('AH'): qcW[(cur_xu,cur_to)][q]+=_w
# QC USER theo to (tu flatFull): [2]Xuong [3]To [6]QCUser [9..12] F/W/P/Final
qcUserByTo=defaultdict(lambda:defaultdict(float))
for _fr in flatFull:
    _u=str(_fr[6]).strip()
    if _u: qcUserByTo[(_fr[2],_fr[3])][_u]+=(_fr[9]+_fr[10]+_fr[11]+_fr[12])
def monthkey(wd):
    wd=str(wd).strip()
    m=re.match(r'(\d{4})-(\d{2})',wd)
    if m: return m.group(1)+'-'+m.group(2)
    m=re.match(r'(\d{1,2})/(\d{1,2})/(\d{4})',wd)
    if m: return '%s-%02d'%(m.group(3),int(m.group(1)))
    return None
byMonth=defaultdict(lambda:[0.0,0.0,0.0])
for _fr in flatFull:
    _mk=monthkey(_fr[4])
    if not _mk: continue
    byMonth[_mk][0]+=_fr[9]; byMonth[_mk][1]+=_fr[10]; byMonth[_mk][2]+=_fr[11]
byMonthL=[{'m':k,'f':round(v[0],1),'w':round(v[1],1),'p':round(v[2],1)} for k,v in sorted(byMonth.items())]
qcStats={}
for _fr in flatFull:
    if _fr[7]!='Đã QC (AH)': continue
    _u=str(_fr[6]).strip()
    if not _u: continue
    _F,_W,_P,_Fin=_fr[9],_fr[10],_fr[11],_fr[12]; _tot=_F+_W+_P+_Fin
    _sx=qcStats.setdefault(_u,{'kl':0.0,'n':0,'f':0.0,'w':0.0,'p':0.0,'tos':defaultdict(float)})
    _sx['kl']+=_tot; _sx['n']+=1; _sx['f']+=_F; _sx['w']+=_W; _sx['p']+=_P; _sx['tos'][_fr[2]+'.'+_fr[3]]+=_tot
byQC=[]
for _u,_sx in qcStats.items():
    _tos=sorted(_sx['tos'].items(),key=lambda kv:-kv[1])[:4]
    byQC.append({'u':_u,'kl':round(_sx['kl'],1),'n':_sx['n'],'f':round(_sx['f'],1),'w':round(_sx['w'],1),'p':round(_sx['p'],1),'tos':[t for t,_ in _tos]})
byQC.sort(key=lambda x:-x['kl'])
for _k,_sd in byTo.items():
    waitTo[_k]=max(0.0, sum(_sd.values()) - qcAllByTo.get(_k,0))
t3=lambda x: round(x/1000,1)
def status(pct,bom):
    if bom==0: return 'Không BOM'
    if pct>=95: return 'Hoàn thành'
    if pct>=50: return 'Đang hoàn thiện'
    if pct>0: return 'Còn tồn đọng'
    return 'Chưa sơn'
byProjL=[]
for pr,p in byProj.items():
    if not pr: continue
    bom=projBOM.get(pr,0); pct=round(p['Painting']/bom*100) if bom else 0
    byProjL.append({'proj':pr,'bom':t3(bom),'st':{s:t3(p[s]) for s in PROC},'ton':{s:t3(max(0,bom-p[s])) for s in PROC},'pct':pct,'status':status(pct,bom),'wait':t3(0)})
byProjL.sort(key=lambda x:-x['ton']['Painting'])
byToOut=[]
for (xu,to),v in byTo.items():
    k=(xu,to)
    pj=sorted(byToProj.get(k,{}).items(),key=lambda kv:-kv[1])[:3]; qc=sorted(qcUserByTo.get(k,{}).items(),key=lambda kv:-kv[1])[:3]
    byToOut.append({'x':xu,'to':to,'f':t3(v['Fitup']),'w':t3(v['Welding']),'p':t3(v['Painting']),'wait':t3(waitTo.get(k,0)),'proj':[[shortpj(pp),t3(ww)] for pp,ww in pj if ww>0],'qc':[q for q,_ in qc] or ['—']})
byToOut.sort(key=lambda d:(d['x'],-(d['f']+d['w']+d['p'])))
byXacc={}
for (xu,to),v in byTo.items():
    a=byXacc.setdefault(xu,{'f':0.0,'w':0.0,'p':0.0,'wait':0.0})
    a['f']+=v['Fitup']; a['w']+=v['Welding']; a['p']+=v['Painting']; a['wait']+=waitTo.get((xu,to),0)
byXL=[{'x':xu,'f':t3(a['f']),'w':t3(a['w']),'p':t3(a['p']),'wait':t3(a['wait'])} for xu,a in sorted(byXacc.items())]
statusCounts=dict(Counter(r['status'] for r in byProjL))
topTon=[[shortpj(r['proj']),r['ton']['Painting']] for r in byProjL if r['bom']>0][:6]
TB=sum(projBOM.get(p,0) for p in byProj if p)
totals={'bom':t3(TB),'fitup':t3(sum(v['Fitup'] for v in byTo.values())),'welding':t3(sum(v['Welding'] for v in byTo.values())),'painting':t3(sum(v['Painting'] for v in byTo.values())),'wait':t3(sum(waitTo.values()))}
out={'updated':datetime.date.today().strftime('%d/%m/%Y'),'source':os.path.basename(INP),'hasFinal':('Final' in STG_W),'hasWaiting':True,'waitMethod':'SX - da QC accept','totals':totals,'byX':byXL,'status':statusCounts,'topTon':topTon,'byMonth':byMonthL,'byQC':byQC,'byTo':byToOut,'byProject':byProjL}
_sx=totals['fitup']+totals['welding']+totals['painting']
if _sx<=0 or len(flatFull)==0:
    sys.exit("\n[LOI] Doc duoc cau truc nhung TONG SAN LUONG = 0 tan (file co the mat gia tri cache / sai dinh dang).\n   -> Mo file SPM bang Excel, nhan Ctrl+S de luu lai (tao cache gia tri), roi chay lai.\n   (Du lieu cu duoc GIU NGUYEN, khong ghi de.)")
# ===== CAP NHAT = THAY SACH: luon ghi de hoan toan theo file moi (KHONG giu du lieu cu) =====
_lcf=os.path.join(ODIR,'DuLieu_SPM','.last_count')
try: _lastn=int(open(_lcf,encoding='utf-8').read().strip())
except Exception: _lastn=0
# (ban cu luon duoc tu dong sao luu trong DuLieu_SPM/ truoc khi ghi de -> khong mat vinh vien)
_wds=[fr[13] for fr in flatFull if fr[13]]
def _mmd(v):
    m=re.match(r'(\d{1,2})/(\d{1,2})/(\d{4})',str(v)); return (int(m.group(3)),int(m.group(1)),int(m.group(2))) if m else (0,0,0)
if _wds:
    print('   [DOC SPM] %d dong | WorkDate %s -> %s'%(len(flatFull),min(_wds,key=_mmd),max(_wds,key=_mmd)))
if _lastn>=200 and len(flatFull)<_lastn*0.6:
    print('   [i] File SPM nay it dong hon lan truoc (%d vs %d). File THEO THANG thi binh thuong -> xem dong [GHEP THEO KY] ben duoi.'%(len(flatFull),_lastn))
open(os.path.join(ODIR,'spm_data.js'),'w',encoding='utf-8').write('window.SPM_DATA='+json.dumps(out,ensure_ascii=False)+';')
with open(os.path.join(ODIR,'spm_project.csv'),'w',newline='',encoding='utf-8-sig') as fp:
    w=csv.writer(fp); w.writerow(['Project','BOM_caduan_t','Fitup_t','Welding_t','Painting_t','Final_t','Ton_Fitup','Ton_Welding','Ton_Painting','Ton_Final','PhanTram','TrangThai'])
    for r in byProjL: w.writerow([r['proj'],r['bom']]+[r['st'][s] for s in PROC]+[r['ton'][s] for s in PROC]+[r['pct'],r['status']])
with open(os.path.join(ODIR,'spm_flat.csv'),'w',newline='',encoding='utf-8-sig') as fp:
    w=csv.writer(fp); w.writerow(['Project','Zone','Xuong','To','QCDate','QCWorkshop','QCUser','PhanLoaiQC','Status','Fitup_t','Welding_t','Painting_t','Final_t','WorkDate','Qnty_F','Qnty_W','Qnty_P','Memo'])
    w.writerows(flatFull)
with open(os.path.join(ODIR,'spm_to.csv'),'w',newline='',encoding='utf-8-sig') as fp:
    w=csv.writer(fp); w.writerow(['Project','Xuong','To','Fitup_t','Welding_t','Painting_t','Final_t','Tong_t'])
    for (pr,xu,to),stv in sorted(flatAgg.items(),key=lambda kv:(kv[0][0],-sum(kv[1]))):
        w.writerow([pr,xu,to]+[round(v/1000,3) for v in stv]+[round(sum(stv)/1000,3)])
# ----- qcdata.js cho dashboard_spm_qc.html (TU NAP - khoi nhung tay) -----
def _isoq(x):
    m=re.match(r'(\d{1,2})/(\d{1,2})/(\d{4})',str(x or ''))
    return '%s-%02d-%02d'%(m.group(3),int(m.group(1)),int(m.group(2))) if m else ''
_P=[];_X=[];_T=[];_Q=[];_PL=[];_Z=[];_Pm={};_Xm={};_Tm={};_Qm={};_PLm={};_Zm={}
def _ixq(mp,lst,v):
    if v not in mp: mp[v]=len(lst);lst.append(v)
    return mp[v]
_HASZ=(L_ZONE is not None or L_PHASE is not None)
_R=[]
for fr in flatFull:
    _R.append([_ixq(_Pm,_P,fr[0]),_ixq(_Xm,_X,fr[2]),_ixq(_Tm,_T,fr[3]),_isoq(fr[4]),_isoq(fr[13]),
               _ixq(_Qm,_Q,(fr[6] or '—')),_ixq(_PLm,_PL,fr[7]),
               round(fr[9],3),round(fr[10],3),round(fr[11],3),int(fr[14]),int(fr[15]),int(fr[16]),fr[17]]+
              ([_ixq(_Zm,_Z,(fr[1] or '(chua ghi)'))] if _HASZ else []))   # [14] Zone = Hang muc (chi khi Pivot co Zone)
_projq=[{'name':r['proj'],'bom':r['bom'],'f':r['st']['Fitup'],'w':r['st']['Welding'],'p':r['st']['Painting'],
         'tf':r['ton']['Fitup'],'tw':r['ton']['Welding'],'tp':r['ton']['Painting'],'pct':r['pct'],'status':r['status']} for r in byProjL]
# ===================== GHEP THEO KY (SPM xuat tung thang) =====================
# SPM 'From..To' lay dong co NGAY LAM hoac NGAY QC trong khoang -> file moi = trang thai MOI NHAT cua khoang [F,T].
#  1) Giu dong cu co ca ngay lam & ngay QC NGOAI [F,T]; bo dong cu trong khoang (file moi thay the).
#  2) Dong cu 'Chua QC' (lam truoc F) nay da duoc QC trong [F,T] -> tru phan moi nghiem thu them (khong dem 2 lan).
#  3) proj: BOM lay theo file moi (khong co thi giu cu); F/W/P = cong lai tu dong da ghep (giong ban PC).
_MODE='thay-sach'; _OLD=None
_oldp=os.path.join(ODIR,'qcdata.js')
if '--thay-sach' not in FLAGS and os.path.exists(_oldp):
    try:
        _t=open(_oldp,encoding='utf-8').read(); _OLD=json.loads(_t[_t.index('{'):_t.rindex('}')+1])
        if not _OLD.get('rows'): _OLD=None
    except Exception as _e:
        _OLD=None; print('   [!] Khong doc duoc qcdata.js cu (%s) -> khong ghep duoc'%_e)
_acts=[max(r[3] or '',r[4] or '') for r in _R if (r[3] or r[4])]
_KF=min(_acts) if _acts else ''; _KT=max(_acts) if _acts else ''
if _OLD is not None:
    _owd=[r[4] for r in _OLD['rows'] if r[4]]
    _omin=min(_owd) if _owd else ''
    if '--ghep' in FLAGS: _MODE='ghep'
    elif _omin and _KF and _omin < _KF[:8]+'01' and (int(_KF[:4])*12+int(_KF[5:7]))-(int(_omin[:4])*12+int(_omin[5:7]))>=2:
        _MODE='ghep'      # file moi bat dau muon hon du lieu cu >= 2 thang -> la file THEO KY
if '--ghep' in FLAGS and _OLD is None:
    sys.exit("\n[LOI] --ghep nhung khong doc duoc qcdata.js cu (chua co / da KHOA). Du lieu cu GIU NGUYEN.")
if _MODE=='ghep':
    _OP,_OX,_OT,_OQ,_OPL=_OLD['P'],_OLD['X'],_OLD['T'],_OLD['Q'],_OLD['PL']; _OZ=_OLD.get('Z')
    _inr=lambda d: bool(d) and _KF<=d<=_KT
    _kept=[]; _oldAcc=defaultdict(lambda:[0.0]*6); _wait=[]
    for r in _OLD['rows']:
        k=(_OP[r[0]],_OX[r[1]],_OT[r[2]],r[4])
        if _inr(r[3]) or _inr(r[4]):
            if r[4] and r[4]<_KF and _OPL[r[6]]!='Chưa QC':       # dong cu da QC trong ky, lam truoc ky
                a=_oldAcc[k]
                for i in range(6): a[i]+=r[7+i]
            continue
        _kept.append(r)
        if _OPL[r[6]]=='Chưa QC' and r[4] and r[4]<_KF: _wait.append(len(_kept)-1)
    _newAcc=defaultdict(lambda:[0.0]*6)
    for r in _R:
        if r[4] and r[4]<_KF:
            a=_newAcc[(_P[r[0]],_X[r[1]],_T[r[2]],r[4])]
            for i in range(6): a[i]+=r[7+i]
    _delta={k:[max(v[i]-_oldAcc[k][i],0) for i in range(6)] for k,v in _newAcc.items()}
    _tru=0.0; _bo=set()
    for ix in _wait:
        r=_kept[ix]=list(_kept[ix]); k=(_OP[r[0]],_OX[r[1]],_OT[r[2]],r[4]); d=_delta.get(k)
        if not d: continue
        for i in range(6):
            m=min(r[7+i],d[i]); r[7+i]=round(r[7+i]-m,3) if i<3 else int(round(r[7+i]-m)); d[i]-=m
            if i<3: _tru+=m
        if r[7]+r[8]+r[9]<=0.0005: _bo.add(ix)
    _HASZ=_HASZ or bool(_OZ)
    _M=[]
    for ix,r in enumerate(_kept):
        if ix in _bo: continue
        z=(_OZ[r[14]] if (_OZ and len(r)>14) else '(chua ghi)')
        _M.append([_ixq(_Pm,_P,_OP[r[0]]),_ixq(_Xm,_X,_OX[r[1]]),_ixq(_Tm,_T,_OT[r[2]]),r[3],r[4],
                   _ixq(_Qm,_Q,_OQ[r[5]]),_ixq(_PLm,_PL,_OPL[r[6]])]+list(r[7:14])+([_ixq(_Zm,_Z,z)] if _HASZ else []))
    if _HASZ:
        for r in _R:
            if len(r)<15: r.append(_ixq(_Zm,_Z,'(chua ghi)'))
    print('   [GHEP THEO KY] File moi: %s -> %s | giu %d dong cu ngoai ky, bo %d dong cu trong ky, them %d dong moi'
          %(_KF,_KT,len(_M),len(_OLD['rows'])-len(_kept),len(_R)))
    print('                  Tru %.1f t "Chua QC" cu da duoc nghiem thu trong ky (%d dong cu het cho -> bo)'%(_tru/1.0,len(_bo)))
    _R=_M+_R
    _pf=defaultdict(lambda:[0.0,0.0,0.0])
    for r in _R:
        a=_pf[_P[r[0]]]; a[0]+=r[7]; a[1]+=r[8]; a[2]+=r[9]
    _bom={q['name']:q['bom'] for q in (_OLD.get('proj') or [])}
    _bom.update({q['name']:q['bom'] for q in _projq if q['bom']>0})
    _projq=[]
    for nm,(f,w,pp) in _pf.items():
        b=_bom.get(nm,0); pct=round(pp/b*100) if b else 0
        _projq.append({'name':nm,'bom':b,'f':round(f,1),'w':round(w,1),'p':round(pp,1),
                       'tf':round(max(0,b-f),1),'tw':round(max(0,b-w),1),'tp':round(max(0,b-pp),1),'pct':pct,'status':status(pct,b)})
    _projq.sort(key=lambda x:-x['tp'])
    _wds2=[r[4] for r in _R if r[4]]
    print('                  Sau ghep: %d dong | ngay lam %s -> %s'%(len(_R),min(_wds2) if _wds2 else '-',max(_wds2) if _wds2 else '-'))
else:
    print('   [THAY SACH] Ghi de toan bo bang file moi%s'%('' if _OLD is None else ' (file moi phu du lich su cu, hoac dung --thay-sach)'))
_qcobj={'updated':out['updated'],'source':os.path.basename(INP),'P':_P,'X':_X,'T':_T,'Q':_Q,'PL':_PL,'rows':_R,'proj':_projq,
        'check':{'f':round(sum(x[7] for x in _R),1),'w':round(sum(x[8] for x in _R),1),'p':round(sum(x[9] for x in _R),1)}}
if _HASZ: _qcobj['Z']=_Z      # khong co Zone -> khong ghi Z (dashboard tu an cot QC theo hang muc)
# 15/10/2026: CHOT CHAN — ghep ma lam MAT du lieu cu thi DUNG, khong ghi (ep bang --ep neu that su muon)
if _MODE=='ghep' and '--ep' not in FLAGS:
    _of=(_OLD.get('check') or {}).get('f') or 0
    if len(_R) < len(_OLD['rows'])*0.9 or (_of and _qcobj['check']['f'] < _of*0.97):
        sys.exit("\n[LOI] Ket qua ghep lam GIAM du lieu bat thuong: %d -> %d dong, Fitup %s -> %s t.\n   File SPM co the thieu cot / sai bo cuc. KHONG ghi de. (Du lieu cu duoc GIU NGUYEN.)"
                 %(len(_OLD['rows']),len(_R),_of,_qcobj['check']['f']))
_qc_txt='window.QCDATA='+json.dumps(_qcobj,ensure_ascii=False,separators=(',',':'))+';'
_qc_tmp=os.path.join(ODIR,'qcdata.js.tmp')
with open(_qc_tmp,'w',encoding='utf-8') as _qf:
    _qf.write(_qc_txt); _qf.flush(); os.fsync(_qf.fileno())
# doc lai file tam, chi thay the khi nguyen ven (chong ghi cut / OneDrive can thiep)
_qc_back=open(_qc_tmp,encoding='utf-8').read()
if len(_qc_back)==len(_qc_txt) and _qc_back.rstrip().endswith(';'):
    os.replace(_qc_tmp,os.path.join(ODIR,'qcdata.js'))
else:
    print('    [!] GHI LOI: file tam bi cut (%d/%d) — GIU NGUYEN qcdata.js cu, chay lai!'%(len(_qc_back),len(_qc_txt)))
_qcp=os.path.join(ODIR,'qcdata.js')
try:
    _chk=open(_qcp,encoding='utf-8').read(); _co=json.loads(_chk[_chk.index('{'):_chk.rindex('}')+1]); _cn=len(_co.get('rows',[]))
    if _chk.rstrip().endswith(';') and _cn==len(_R): print("    KIEM TRA: qcdata.js HOP LE - %d dong (KHONG bi cut)."%_cn)
    else: print("    [!] CANH BAO: qcdata.js nghi LOI (dong %d/%d) - dung dung, chay lai!"%(_cn,len(_R)))
except Exception as _qe:
    print("    [!] CANH BAO: qcdata.js KHONG doc lai duoc -",_qe)
try:
    os.makedirs(os.path.join(ODIR,'DuLieu_SPM'),exist_ok=True)
    open(os.path.join(ODIR,'DuLieu_SPM','.last_count'),'w',encoding='utf-8').write(str(len(flatFull)))
except Exception: pass
import shutil as _sh
_arch=os.path.join(ODIR,'DuLieu_SPM'); os.makedirs(_arch,exist_ok=True)
_ts=datetime.datetime.now().strftime('%Y%m%d_%H%M')
# Chi tao ban backup theo ngay-gio khi SPM THUC SU doi (tranh rac khi chay lich lap moi 30')
try:
    _ist=os.stat(INP); _sig='%d_%d_%d'%(int(_ist.st_mtime),_ist.st_size,len(flatFull))
except Exception:
    _sig=str(len(flatFull))
_sigf=os.path.join(_arch,'.last_sig'); _changed=True
try:
    if os.path.exists(_sigf) and open(_sigf,encoding='utf-8').read().strip()==_sig: _changed=False
except Exception: pass
for _fn in ('spm_data.js','spm_project.csv','spm_flat.csv','spm_to.csv'):
    _src=os.path.join(ODIR,_fn)
    if os.path.exists(_src):
        _sh.copy2(_src,os.path.join(_arch,_fn))
        if _changed:
            _st,_ex=os.path.splitext(_fn); _sh.copy2(_src,os.path.join(_arch,_st+'_'+_ts+_ex))
try: open(_sigf,'w',encoding='utf-8').write(_sig)
except Exception: pass
print("OK  do cot tu dong: BOM_w=%d  Fitup_w=%d  ...  Final=%s  | row-label=%d cap  | data tu dong %d"%(BOMW,STG_W['Fitup'],('co' if 'Final' in STG_W else 'KHONG'),ND,DATA0+1))
print("    Zone (hang muc): %s"%(("%d gia tri -> cot QC theo hang muc tren dashboard SE CO SO"%len(_Z)) if _HASZ else "KHONG CO trong Pivot -> keo truong Zone vao ROWS ngay sau Project"))
print("    spm_flat.csv = %d dong (TOAN BO AH, co cot PhanLoaiQC + QC user) | %s"%(len(flatFull),("Da luu ban moi DuLieu_SPM/ (%s)"%_ts) if _changed else "SPM khong doi -> khong tao backup moi"))
