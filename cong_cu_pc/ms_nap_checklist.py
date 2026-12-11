import sys,openpyxl,json,re,collections
wb=openpyxl.load_workbook(sys.argv[1],read_only=True,data_only=True)
ws=wb['Checklist_QC']
it=ws.iter_rows(min_row=5,values_only=True)
H=[str(c or '').replace('\n',' ').strip() for c in next(it)]
def col(*names,exact=False,nth=0):
    hits=[i for i,h in enumerate(H) if any((h.lower()==n) if exact else h.lower().startswith(n) for n in names)]
    return hits[nth] if len(hits)>nth else -1
C=dict(pn=col('member punch no'),ph=col('phase',exact=True),ms=col('milestone'),w=col('weight'),weld=7,ws=col('after cutting pl',nth=1),
 rfi=col('rfi fab no'),rfiD=col('rfi fab date'),fur=col('fur_no'),furD=col('fur_date'),vt=col('vt no'),dir=col('dir_no'),n6=col('note6'),trial=col('rfi tair'),trialD=col('rfi lắp thử date'))
print({k:(v,H[v][:30] if v>=0 else None) for k,v in C.items()})
def real(v):
    s=str(v if v is not None else '').strip()
    return bool(s) and not re.match(r'^(#n/a|#value!|#ref!|not applicable|n/?a|-+|0|none|false|x)$',s,re.I)
def ten(v):
    v=re.sub(r'\s+',' ',str(v or '')).strip(); m=re.match(r'^mil+e?stone?\s*0*(\d+)$',v,re.I)
    return 'Milestone '+m.group(1) if m else (v if len(v)>1 and not v.startswith('#') else '?')
G=collections.OrderedDict(); n=0; tot=0; latest=None; seen=set(); dup=0
for r in it:
    pn=str(r[C['pn']] or '').strip()
    if not pn or pn.startswith('#'): continue
    if pn in seen: dup+=1
    seen.add(pn)
    try: t=float(r[C['w']] or 0)/1000
    except: t=0
    ms=ten(r[C['ms']]); ph=re.sub(r'\s+',' ',str(r[C['ph']] or '?')).strip(); x=str(r[C['ws']] or '?').strip()
    if not re.match(r'^AH\d|^[A-Z .]{2,12}$',x): x='?'
    k='‖'.join([ms,x,ph,''])
    g=G.setdefault(k,dict(mem=0,tan=0,han=0,fitReq=0,fitInv=0,fitRep=0,fitInvT=0,finInv=0,finInvT=0,finDone=0,finDoneT=0,bgHs=0,ndt=0,rev=0,od=0))
    w=str(r[C['weld']] or '').strip().lower()=='hàn'
    g['mem']+=1; g['tan']+=t; n+=1; tot+=t
    if w:
        g['han']+=1; g['fitReq']+=1
        if real(r[C['fur']]) or real(r[C['furD']]): g['fitInv']+=1; g['fitRep']+=1; g['fitInvT']+=t
    if real(r[C['rfi']]) or real(r[C['rfiD']]): g['finInv']+=1; g['finInvT']+=t
    if real(r[C['dir']]) or real(r[C['vt']]): g['finDone']+=1; g['finDoneT']+=t
    for d in (r[C['rfiD']],):
        if hasattr(d,'year') and d.year>2020 and (latest is None or d>latest): latest=d
for g in G.values():
    for f in ('tan','fitInvT','finInvT','finDoneT'): g[f]=round(g[f],2)
print('rows',n,'tan',round(tot,1),'dup',dup,'latest RFI',latest)
MS=collections.OrderedDict()
for k,g in G.items():
    o=MS.setdefault(k.split('‖')[0],collections.Counter())
    for f,v in g.items(): o[f]+=v
for k in sorted(MS): o=MS[k]; print(k.ljust(14),o['mem'],round(o['tan'],1),'fit',o['fitInv'],'/',o['fitReq'],'finInv',o['finInv'],round(o['finInvT'],1),'done',o['finDone'],round(o['finDoneT'],1))
XS=collections.Counter()
for k,g in G.items(): XS[k.split('‖')[1]]+=g['mem']
print(XS.most_common(12))
P=dict(ma='10726-043 WOLF SUMMIT STEEL (file checklist 27/09/2026)',mem=n,tan=round(tot,2),byGrp=G,meta=dict(upd=(latest.strftime('%d/%m/%Y') if latest else ''),tinh=True,file='AH-Checklist_QC_10726-043_Wolf_Summit_Steel_200POR17540'))
open('/home/claude/wolf_P.json','w',encoding='utf-8').write(json.dumps(P,ensure_ascii=False,separators=(',',':')))
print(len(G),'nhom',len(json.dumps(P,ensure_ascii=False)),'bytes')
