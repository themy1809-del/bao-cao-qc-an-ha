# -*- coding: utf-8 -*-
# 20/12/2026: (1) o "khop check" cua qc.html tinh ca cac dong ton da bo theo quy uoc; (2) xuong dong LF cho *.sh + .gitattributes;
# (3) ghi quy tac thang 12 vao CLAUDE.md, cap nhat HANDOFF.md / PROJECT_STATUS.md. Chay 1 lan: python3 cong_cu_pc/va_2012.py .
import io,sys,os
d=sys.argv[1]
def doc(f): return io.open(os.path.join(d,f),encoding='utf-8',newline='').read()
def ghi(f,s): io.open(os.path.join(d,f),'w',encoding='utf-8',newline='').write(s)
# (1)
s=doc('qc.html'); a="const all=sums(D.rows),c=D.check;const ok="
if a in s:
    assert s.count(a)==1
    ghi('qc.html',s.replace(a,"const all=sums(D.rows.concat(D.rowsTonCu||[])),c=D.check;/* 20/12: doi chieu file goc -> cong ca dong ton da bo theo qc_quy_uoc.js */const ok=")); print('qc.html: da sua o khop check')
else: print('qc.html: bo qua (da sua)')
s=doc('qc.html'); a='  var by={};for(i=0;i<R.length;i++){r=R[i];var o=by[r[0]]||(by[r[0]]=[0,0,0]);o[0]+=r[7];o[1]+=r[8];o[2]+=r[9];}\n  var khop=0,lech=[];'; b='  var R1=R.concat(D.rowsTonCu||[]),by={};/* 20/12: doi chieu file goc -> gom ca dong ton da bo theo qc_quy_uoc.js */for(i=0;i<R1.length;i++){r=R1[i];var o=by[r[0]]||(by[r[0]]=[0,0,0]);o[0]+=r[7];o[1]+=r[8];o[2]+=r[9];}\n  var khop=0,lech=[];'
if a in s:
    assert s.count(a)==1; ghi('qc.html',s.replace(a,b)); print('qc.html: da sua phep tu kiem hai duong tinh')
# (2)
for f in ['kiem_tra/harness.sh','.claude/hooks/mo_phien.sh']:
    s=doc(f)
    if '\r\n' in s: ghi(f,s.replace('\r\n','\n')); print(f,': doi sang LF')
p=os.path.join(d,'.gitattributes')
if not os.path.exists(p): ghi('.gitattributes',"# tep shell phai xuong dong kieu LF de chay duoc tren Linux / Claude Code dam may\n*.sh text eol=lf\n"); print('.gitattributes: da tao')
# (3) CLAUDE.md
s=doc('CLAUDE.md'); nl='\r\n' if '\r\n' in s else '\n'
if '## 8. QUY TẮC USER CHỐT THÁNG 12/2026' not in s:
    them=u"""
## 8. QUY TẮC USER CHỐT THÁNG 12/2026 (ghi 20/12/2026 — áp cho mọi phiên)

**Dữ liệu và thiết kế**
- 03/12 — user: "Tuyệt đối không được thay dữ liệu." Google Sheet và app chỉ ĐỌC. Mọi thao tác ghi / sửa / xoá trên Sheet,
  hoặc hành động ghi của app (vd `punchFixImg`, xoá ảnh punch) phải HỎI và được đồng ý cho TỪNG việc. Đã được duyệt riêng:
  tiêu đề cột "QC phụ trách"; tab `WEB AH3 PB THANG` trong file LINK CHUNG.
- 06/12 — user: "Chưa áp vào, tôi chưa đồng ý mà." Thiết kế mới chỉ làm MẪU; không áp vào trang thật khi user chưa nói rõ "duyệt".
  Một chữ "tiếp tục" KHÔNG phải là duyệt. Mẫu làm lại Tổng quan vẫn đang chờ duyệt.
- Repo công khai: không số điện thoại, ngày sinh, lương, ảnh cá nhân, API key, mã truy cập; không dùng file lương.
  Key AI nằm trong Script Properties của Apps Script; URL máy chủ AI + mã truy cập do user nhập trên trình duyệt.
- `.github/workflows/*`: không ghi, không tìm đường vòng. Để mẫu ở `cong_cu_pc/*_workflow.txt` và đưa user lệnh chép.

**Quy ước số liệu mới**
- 20/12 — TỒN chờ nghiệm thu (`qc_quy_uoc.js`, user chốt): KHÔNG tính dòng "Chưa QC" khi (1) đã quá `QC_TON_TOI_DA_NGAY` = 365 ngày
  kể từ ngày gia công, HOẶC (2) thuộc tổ không còn dòng "Đã QC" nào trong `QC_TO_CON_PASS_NGAY` = 90 ngày gần đây (90 ngày là số
  Claude chọn, user chưa phản đối). Tổ còn được QC pass thì tồn trong 1 năm tính đủ. Cách làm: `qcQuyUoc(window.QCDATA)` bỏ các
  dòng đó khỏi `D.rows` (giữ ở `D.rowsTonCu`) TRƯỚC khi trang tính; không sửa `qcdata.js`.
  Trang nào đọc `qcdata.js` phải nạp `qc_quy_uoc.js` và gọi `qcQuyUoc` trước khi dùng `window.QCDATA`.
  HỆ QUẢ ĐÃ BIẾT: các dòng bị bỏ cũng ra khỏi tổng khối lượng của kỳ cũ (20/12: 363 dòng, 717,8 t tồn; tổng Fitup giảm ~313 t,
  Welding ~288 t, Painting ~117 t — đều thuộc kỳ từ đầu 2026 trở về trước). Số "Đã QC" KHÔNG đổi. Ô "khớp check" ở `qc.html`
  cộng cả `D.rowsTonCu` nên vẫn đối chiếu đúng file gốc. Mail tự động (Apps Script) CHƯA áp quy ước này.
- 11/12 — Phân bổ nhân sự: số người hiện số chẵn, phần lẻ TRÊN 0,5 mới lên 1 người (`lamTron`); hệ số độ khó theo dự án do user
  nhập tay (`DR.hs`), hệ số tính từ SPM chỉ là gợi ý, không tự áp. AH9 nhóm KT QC chỉ gồm Điệp, Tròn, Huy, Trưởng, Dinh.
- 11/12 — tab KHSX mặc định mở BẢN CHI TIẾT, các khối mở sẵn (bản gọn còn sau nút). QC nghiệm thu THEO MILESTONE lấy từ hồ sơ QC
  (file DATA trong danh mục Doc Control) vì SPM không ghi milestone; dự án chưa đọc trực tiếp được thì dùng bản nạp tay
  `ms_bo_sung.js` (tạo bằng `cong_cu_pc/ms_nap_checklist.py <file checklist>`; chỉ số tổng hợp, KHÔNG tên người / mã thợ hàn).
- 14/12 — Web App phân công / ảnh section: thẻ `<script>` JSONP bị lỗi trên trình duyệt đăng nhập nhiều tài khoản Google
  → mọi chỗ gọi `QC_ASSIGN_API` phải có đường dự phòng `_qcApiDuPhong` (fetch không kèm cookie) khai trong `apiurl.js`.
- 20/12 — `bao_cao_du_an.html`: mặc định ẨN section đã đóng hàng (ô "Section đã đóng hàng (đã xuất)"), có cột "Việc QC cần làm";
  tên section ghi đủ "Section 18", không viết tắt "S18".

**Tồn đọng kiểm giao diện (ui_audit chạy 20/12)**
- `qc.html`: DAT HET. Các trang CHƯA đạt và chưa nằm trong danh sách mặc định của `ui_audit.js`:
  `phan_bo_nhan_su.html` (tương phản 59–95 chỗ, 6 emoji, 133 nút < 44 px trên điện thoại, 3 ô thiếu nhãn),
  `dieu_hanh.html` (3 ô thiếu nhãn, 9 nút < 44 px), `bao_cao_du_an.html` (5 nút < 44 px), `link_nguon.html` (13 chỗ tương phản 4,48, 2 nút < 44 px).
  Sửa các lỗi này là đổi giao diện → cần user duyệt trước.
- Các thay đổi từ 02/12 đến 20/12 được làm trong phiên chat, mới chạy kiểm cú pháp + kiểm link + thử Puppeteer từng tính năng;
  CHƯA chạy đủ harness cho từng lần giao.
""".replace('\n',nl)
    ghi('CLAUDE.md',s.rstrip('\r\n')+nl+them); print('CLAUDE.md: da them muc 8')
# HANDOFF.md
s=doc('HANDOFF.md'); nl='\r\n' if '\r\n' in s else '\n'
moc='> **Cập nhật lần cuối: 02/11/2026'
if 'Cập nhật 20/12/2026' not in s and moc in s:
    them=u"""> **Cập nhật 20/12/2026 — tổng hợp các thay đổi 02/12 → 20/12 làm trong phiên chat (xem `CLAUDE.md` mục 8 và `PROJECT_STATUS.md` mục DONE đầu tiên):**
> quy ước tồn mới (`qc_quy_uoc.js`), QC theo milestone trong tab KHSX (`ms_bo_sung.js`), đường dự phòng gọi Web App (`apiurl.js`),
> báo cáo dự án có nút ẩn section đã đóng hàng + cột "Việc QC cần làm", phân bổ nhân sự làm tròn + hệ số độ khó.
> VIỆC CÒN TREO: (1) user duyệt mẫu làm lại Tổng quan; (2) bấm "Cho phép truy cập" ở ô N1 tab `WEB AH3 PB THANG` (LINK CHUNG);
> (3) mở quyền xem file DATA Wolf Summit Steel hoặc gửi lại checklist để nạp; (4) cột khối lượng của file CHECK_LIST BISON / Gregory Steel
> (bảng milestone mới đếm theo cấu kiện); (5) tạo API key + triển khai `cong_cu_pc/AI_QC.gs.txt` cho nút "Hỏi AI"; (6) điền cột "QC phụ trách";
> (7) 13 mục punch có ảnh sau sửa nằm nhầm cột — chưa được phép gỡ; (8) mail tự động chưa áp quy ước tồn mới;
> (9) lỗi ui_audit ở 4 trang (danh sách trong `CLAUDE.md` mục 8) — chờ user duyệt sửa; (10) `harness.sh` trước 20/12 lưu CRLF nên không chạy
> được trên Linux — đã đổi sang LF + `.gitattributes`.
""".replace('\n',nl)
    ghi('HANDOFF.md',s.replace(moc,them+moc,1)); print('HANDOFF.md: da them ghi chu 20/12')
# PROJECT_STATUS.md
s=doc('PROJECT_STATUS.md'); nl='\r\n' if '\r\n' in s else '\n'
moc='### DONE'+nl
if 'Hệ 3 — 02/12 → 20/12/2026' not in s and s.count(moc)>=1:
    them=u"""**Hệ 3 — 02/12 → 20/12/2026: các thay đổi làm trong phiên chat — ĐÃ COMMIT, user đẩy bằng `DAY_LEN_GITHUB.bat`.**
- 20/12 `qc_quy_uoc.js` (mới): không tính tồn chờ NT quá 1 năm hoặc của tổ không còn được QC pass trong 90 ngày; áp cho `qc.html`, `dieu_hanh.html`,
  `bao_cao_thang.html`, `phan_bo_nhan_su.html`, `nhat_ky.html`, `ban_do_qc.html`, `bao_cao_du_an.html`. Số 20/12: bỏ 363 dòng / 717,8 t; tồn AH6 1.580,4 → 1.149,5 t.
  Ô "khớp check" của `qc.html` cộng cả dòng đã bỏ. Mail tự động chưa áp.
- 20/12 `bao_cao_du_an.html`: ô tắt "Section đã đóng hàng (đã xuất)" (mặc định ẩn, có dòng nêu section đã đóng mà chưa ghi Final), cột "Việc QC cần làm", ghi đủ "Section 18".
- 14/12 `apiurl.js` + 5 trang: đường dự phòng `_qcApiDuPhong` khi thẻ script gọi Web App lỗi (ảnh section, phân công QC).
- 11/12 `qc.html` tab KHSX: mặc định bản chi tiết; bảng + cột "QC nghiệm thu theo Milestone" lấy từ hồ sơ QC; sửa lỗi bộ đọc hồ sơ (cột A lặp → `COLUMN_ONLY_ONCE`), sửa cả `doc.html`;
  `ms_bo_sung.js` (mới) nạp tay Wolf Summit Steel 21.527 cấu kiện / 1.351,1 t từ checklist user gửi.
- 11/12 `phan_bo_nhan_su.html`: số người làm tròn (lẻ trên 0,5 mới lên), hệ số độ khó theo dự án nhập tay; bật / tắt từng mục khi in; sửa bố cục bản in.
- 04–07/12: `link_nguon.html` (mới, mọi link Sheet nguồn), lọc section theo xưởng + nhóm dự án AH3 ở tab Quản lý DA (`dieu_hanh.html`), `thiet_ke.css` + `DESIGN.md` (hệ thiết kế chung),
  `ai_qc.js` + `cong_cu_pc/AI_QC.gs.txt` (nút "Hỏi AI", chưa triển khai máy chủ), `cong_cu_pc/punch_lay_anh.js` (xếp ảnh trước / sau theo vị trí trên Sheet).
- Kiểm: mỗi lần giao chạy `kiem_cu_phap.js` + `kiem_link.js` = DAT và thử Puppeteer cho tính năng mới. 20/12 chạy thêm `kiem_du_lieu.js` = DAT;
  `ui_audit`: `qc.html` DAT HET, 4 trang khác còn lỗi (xem `CLAUDE.md` mục 8). `kiem_nguon.js`: bỏ qua, môi trường chạy không có mạng tới Google.

""".replace('\n',nl)
    ghi('PROJECT_STATUS.md',s.replace(moc,moc+them,1)); print('PROJECT_STATUS.md: da them muc 02/12-20/12')
