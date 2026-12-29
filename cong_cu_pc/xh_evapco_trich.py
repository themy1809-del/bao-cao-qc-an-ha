# Trich lich xuat hang EVAPCO tu file "EVAPCO'S PROJET TRACKING TODAY.xlsx" -> xh_evapco.js
# Dung: python -I xh_evapco_trich.py <file.xlsx> <thu muc ra> <ngay chup dd/mm/yyyy>
import sys,openpyxl,datetime,json,io,re
wb=openpyxl.load_workbook(sys.argv[1],data_only=True,read_only=True)
SH=[('GREGORY','GREGORY'),('BISON','BISON'),('VIOLA','VIOLA'),('WOLF-SUMMIT','WOLF SUMMIT'),('CP2X','CP2X'),('MC NEW','MC NEW'),('GT2','GT2')]
def num(v):
    if isinstance(v,(int,float)): return float(v)
    try: return float(str(v).replace(',',''))
    except: return 0.0
out=[];log=[]
for sn,ten in SH:
    if sn not in wb.sheetnames: log.append('thieu sheet '+sn); continue
    ws=wb[sn]; rows=list(ws.iter_rows(min_row=1,max_row=120,max_col=30,values_only=True))
    hi=None
    for i,r in enumerate(rows[:8]):
        t=[str(c or '').upper() for c in r]
        if any('SHIPPING DATE' in c for c in t) and any(c.strip()=='SM' for c in t): hi=i;H=t;break
    if hi is None: log.append('khong thay tieu de '+sn); continue
    def col(k): 
        for j,c in enumerate(H):
            if k in c: return j
        return -1
    cS=col('SHIPPING DATE'); cK=col('KL DỰ KIẾN'); cC=col('SỐ LƯỢNG CONT'); cY=col('NGÀY YC'); cT=col('TÌNH TRẠNG'); cD=col('KL ĐÃ ĐÓNG'); ma=str(rows[hi-1][0] or rows[0][0] or '').strip()
    n=0
    for r in rows[hi+1:]:
        sm=str(r[0] or '').strip()
        if not sm or sm.upper().startswith('TỔNG'): 
            if sm.upper().startswith('TỔNG'): break
            continue
        sd=r[cS] if cS>=0 else None
        if not isinstance(sd,(datetime.datetime,datetime.date)): continue
        kl=num(r[cK]) if cK>=0 else 0.0
        cont=str(r[cC] if cC>=0 and r[cC] is not None else '').strip()
        yc=r[cY] if cY>=0 else None
        tt=str(r[cT] or '').strip() if cT>=0 else ''
        nx=str(r[cS+1] or '').strip() if cS+1<len(r) else ''
        cha=not re.search(r'\d+\.\d+',sm)   # dong milestone me (Milestone 5) — chi lay moc con (5.1, 5.2 …); me giu khi khong co con
        out.append({"da":ten,"ma":ma,"sm":sm,"me":cha,"ngay":sd.strftime('%Y-%m-%d'),"kl":round(kl),"cont":cont,"yc":yc.strftime('%Y-%m-%d') if isinstance(yc,(datetime.datetime,datetime.date)) else '',"tt":tt,"di":bool(re.search('đã đi hàng|done',nx,re.I))})
        n+=1
    log.append('%s: %d dong (tieu de dong %d, ma "%s")'%(sn,n,hi+1,ma))
print('\n'.join(log))
if len(sys.argv)>2:
    io.open(sys.argv[2]+'/xh_evapco.js','w',encoding='utf-8',newline='\n').write('/* Lich xuat hang cac du an EVAPCO — chup tu file Excel "EVAPCO\'S PROJET TRACKING TODAY.xlsx" (cac sheet du an, cot SHIPPING DATE) bang cong_cu_pc/xh_evapco_trich.py. File Excel khong doc truc tiep tu trang duoc: muon cap nhat thi chay lai script. kl = kg du kien dong cont. */\nwindow.XH_EVAPCO='+json.dumps({"updated":sys.argv[3],"src":"EVAPCO'S PROJET TRACKING TODAY.xlsx","rows":out},ensure_ascii=False,separators=(',',':'))+';\n')
for o in out:
    if o['ngay'][:7] in ('2027-01',): print(o)
