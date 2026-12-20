# Tao kh_pb_thang.js: KHGC phan bo THEO THANG cho TUNG XUONG, tu ban xuat cua file TRACKING KHSX AH (tab KHGC thang moi nhat).
# Dung: python -I kh_pb_thang.py <file xuat TRACKING KHSX> <ten tab> <thu muc ra>
import sys,io,re,csv,json,datetime
csv.field_size_limit(10**9)
src,tab,out=sys.argv[1],sys.argv[2],sys.argv[3]
import unicodedata
t=unicodedata.normalize('NFC',io.open(src,encoding='utf-8').read())
parts=re.split(r'(?m)^## Sheet name: (.*)$',t)
i=[k for k in range(1,len(parts),2) if parts[k].strip()==unicodedata.normalize('NFC',tab)][0]
R=list(csv.reader(io.StringIO(parts[i+1].strip('\n'))))
def n(v):
    v=str(v).strip().replace('.','').replace(',','.')   # file ghi 1.758 = mot nghin bay tram
    try: return float(v)
    except: return 0.0
X=['AH2','AH3','AH4','AH6','AH9']
h0=[c.replace('\n',' ').strip() for c in R[0]]; h2=[c.replace('\n',' ').strip() for c in R[2]]
assert [h2[5+6*k] for k in range(5)]==X,h2[5:35]
dk=[]  # [(ym, cot dau)]
for j,c in enumerate(h0):
    m=re.search(r'DỰ KIẾN THÁNG (\d{2})/(\d{4})',c)
    if m: dk.append((m.group(2)+'-'+m.group(1),j)); assert [h2[j+k] for k in range(5)]==X
m0=re.search(r'KHGC\s+THÁNG\s+(\d{1,2})\s*/\s*(\d{4})',' '.join(h0)); ym=m0.group(2)+'-'+m0.group(1).zfill(2)
rows=[];tot=None
for r in R[4:]:
    r=r+['']*(62-len(r)); ten=r[1].strip()
    if ten.upper().startswith('TỔNG CỘNG'): tot=r; break
    if not re.match(r'^\s*\d+\s*$',r[0]) or not ten: continue
    o={'p':re.sub(r'\s+',' ',ten),'ton':n(r[2]),'moi':n(r[3]),'kh':n(r[4]),'x':{},'dk':{}}
    for k,x in enumerate(X):
        pb,du,td=n(r[5+6*k]),n(r[6+6*k]),n(r[7+6*k])
        if pb or du or td: o['x'][x]=[pb,du,td]
    for y,j in dk:
        d={x:n(r[j+k]) for k,x in enumerate(X) if n(r[j+k])}
        if d: o['dk'][y]=d
    rows.append(o)
assert tot, 'khong thay dong TONG CONG'
# doi chieu voi dong TONG CONG cua file (lech > 2 t thi dung)
chk=[]
for k,x in enumerate(X):
    a=sum(o['x'].get(x,[0,0,0])[0] for o in rows); b=n(tot[5+6*k]); chk.append((ym,x,round(a),round(b)))
for y,j in dk:
    for k,x in enumerate(X):
        a=sum(o['dk'].get(y,{}).get(x,0) for o in rows); b=n(tot[j+k]); chk.append((y,x,round(a),round(b)))
bad=[c for c in chk if abs(c[2]-c[3])>2]
print('du an',len(rows),'| thang',ym,[y for y,_ in dk],'| lech voi TONG CONG:',bad or 'khong')
D={'ym':ym,'dk':[y for y,_ in dk],'xuong':X,'src':'TRACKING KHSX AH T12.2026 · tab "'+tab+'"','built':datetime.date.today().strftime('%d/%m/%Y'),
   'tong':{'ton':n(tot[2]),'moi':n(tot[3]),'kh':n(tot[4])},'rows':rows,'lech':bad}
io.open(out+'/kh_pb_thang.js','w',encoding='utf-8',newline='\n').write('/* KHGC phan bo theo thang cho tung xuong (tu file TRACKING KHSX AH) — tu sinh bang cong_cu_pc/kh_pb_thang.py, khong sua tay */\nwindow.KHPBT='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
