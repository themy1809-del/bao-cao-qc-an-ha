# HANDOFF.md
# Current Project Handoff

> Cầu nối giữa các phiên Chat/Cowork và Claude Code Cloud. Cập nhật mỗi khi xong việc lớn
> hoặc đổi việc đang làm.
> **Cập nhật 20/12/2026 — tổng hợp các thay đổi 02/12 → 20/12 làm trong phiên chat (xem `CLAUDE.md` mục 8 và `PROJECT_STATUS.md` mục DONE đầu tiên):**
> quy ước tồn mới (`qc_quy_uoc.js`), QC theo milestone trong tab KHSX (`ms_bo_sung.js`), đường dự phòng gọi Web App (`apiurl.js`),
> báo cáo dự án có nút ẩn section đã đóng hàng + cột "Việc QC cần làm", phân bổ nhân sự làm tròn + hệ số độ khó.
> VIỆC CÒN TREO: (1) user duyệt mẫu làm lại Tổng quan; (2) bấm "Cho phép truy cập" ở ô N1 tab `WEB AH3 PB THANG` (LINK CHUNG);
> (3) mở quyền xem file DATA Wolf Summit Steel hoặc gửi lại checklist để nạp; (4) cột khối lượng của file CHECK_LIST BISON / Gregory Steel
> (bảng milestone mới đếm theo cấu kiện); (5) tạo API key + triển khai `cong_cu_pc/AI_QC.gs.txt` cho nút "Hỏi AI"; (6) điền cột "QC phụ trách";
> (7) 13 mục punch có ảnh sau sửa nằm nhầm cột — chưa được phép gỡ; (8) mail tự động chưa áp quy ước tồn mới;
> (9) lỗi ui_audit ở 4 trang (danh sách trong `CLAUDE.md` mục 8) — chờ user duyệt sửa; (10) `harness.sh` trước 20/12 lưu CRLF nên không chạy
> được trên Linux — đã đổi sang LF + `.gitattributes`.
> **Cập nhật lần cuối: 02/11/2026 — soát giao diện bằng ui-ux-pro-max: `doc.html` có theme tối; `qc.html` 11 tab audit = 0; Doc Control nhúng theo theme cha. Chi tiết: PROJECT_STATUS.md mục DONE đầu tiên.**
> Kiểm từng tab: `kiem_tra/ui_audit.js` chỉ đo tab mặc định — muốn đo tab khác phải gọi `setView('<mã>')` (qc.html) / `_dcSetMod('<mã>')` (doc.html) / `go('<mã>')` (app.html) trước khi đo.
> (Bản 29/09: nâng cấp dashboard `qc.html`, trang chủ chuyển hướng về `qc.html`.)
> Bản 27/09 chỉ mô tả hệ 1 + hệ 2. Bản này bổ sung **hệ 3 (dashboard web = repo này)**
> đã được dựng lại từ mã nguồn thật, và ghi rõ các lệch pha đã xác minh.

## 1. PROJECT
Project name: Hệ thống hồ sơ QC thép EVAPCO — DDC An Hạ (đồng bộ + kiểm tra + dashboard).
Purpose: Tự động kéo Excel checklist QC lên Google Sheets, dựng bảng chuẩn DATA QC 18 cột
cho từng dự án, tự kiểm chứng, cảnh báo thiếu hồ sơ, theo dõi nâng Rev, đối chiếu
đi hàng theo từng cấu kiện với packing list, và trình bày toàn bộ trên dashboard web.

Current deployment / environment:
- **Hệ 1 "DATA HỒ SƠ"**: Apps Script id `1vSH9wS0aen0UH62_b0vjC2SzKJuEppVQWxNw1HV6L9OJ6qUvejMpj9FQ`,
  code = `AppsScript_Code.gs.txt`. Bản trong gói bàn giao = `'27/09 gre-duct'` (**chưa dán**);
  bản ĐÃ deploy = `'26/09 bit-lo-hong'` **Version 9** (26/09 12:53). Web app /exec:
  `https://script.google.com/macros/s/AKfycbwYnGKYdxVb6BdrZzpDuDzqhfwCs_hQSeminIHHk-KbMVKnOIYqeVfKk9LhcY2Nb7X1uA/exec`
  (TOKEN `thau2026`; kiểm tra sống: mở /exec → `READY - phien ban dang chay: …`).
- **Hệ 2 "KIEM TRA BC-REV"**: project Apps Script riêng —
  **UNKNOWN — NEED USER CONFIRMATION: script id** (xem tab `DANH MUC LINK` nhóm B).
  Code chuẩn = `KIEMTRA_BC_REV.gs.txt` `'27/09 ban-8'`. Không có deployment.
  *(Đã đối chiếu: file user gửi lên 28/09 và file trong gói bàn giao **giống hệt nhau**.)*
- File kết quả hệ 2 "TRUNG TAM KIEM TRA BC & REV" (ĐÃ XÁC NHẬN):
  `1PlIysoeBO0GLxx849iEA3Biu8l0I496V7Kauf1-UJCo` — bản ban-7 đã chạy 16:58 27/09.
- **Hệ 3 "DASHBOARD WEB" = repo `themy1809-del/bao-cao-qc-an-ha`**:
  nhánh `main`, **repo CÔNG KHAI** (`private: false`), **GitHub Pages BẬT** (`has_pages: true`),
  có `.nojekyll`. 50 commit, toàn bộ do `Themy <themy1809@gmail.com>` đẩy từ PC.
  **Từ 29/09: `qc.html` là dashboard DUY NHẤT.** `index.html` chỉ còn là trang chuyển hướng
  sang `qc.html` (giữ nguyên `?query` và `#hash`). Bản 11/08 cũ lưu ở `index_backup_1108.html`.
  Link chung: `https://themy1809-del.github.io/bao-cao-qc-an-ha/` → tự mở `qc.html`.
- **PC Windows**: KEO_DULIEU.vbs + QUAN_LY.vbs + NHAT_KY.txt + DANG_CHAY.khoa, Task Scheduler
  17:00 hằng ngày (chế độ 1). Đường dẫn thư mục trên PC: **UNKNOWN — NEED USER CONFIRMATION**.

## 2. CURRENT TASK

**08/12/2026 — `chup_qc.html` V2 (app chụp QC hiện trường, dựng mới thay FieldSnap)** — trên nhánh `claude/modest-faraday-i70fcf`. Chi tiết: PROJECT_STATUS.md mục DONE đầu tiên. Mở: `https://themy1809-del.github.io/bao-cao-qc-an-ha/chup_qc.html` (sau khi gộp main).

**15/10 — CÁCH 2: XỬ LÝ SPM TRÊN GOOGLE (IT không cho cài Python/Git trên máy công ty).**
- Mới: `cong_cu_pc/SPM_TU_DONG.gs` (Apps Script độc lập, `v2026-10-15-goc`) + `cong_cu_pc/HUONG_DAN_SPM_GOOGLE.md`.
  Luồng: Export SPM → kéo vào Drive `SPM_UPLOAD` → trigger 30' → `spmXuLy_` (chuyển nguyên văn `spm_flatten.py`, nhánh
  RowAreaHeaders + GHÉP THEO KỲ, `pyRound_` = round nửa-chẵn của Python) → đọc/đẩy `qcdata.js` qua GitHub API (Git Data API)
  → mail báo. PAT trong Script Properties `GITHUB_TOKEN`. Cần bật Advanced Service **Drive API** (đổi xlsx → Sheet tạm).
- **Đối chiếu Node vs Python trên 3 file SPM thật: GIỐNG HỆT 100%** (05/09–09/10 ghép 19.563 dòng; ca trừ "Chưa QC" 223,2 t;
  chế độ thay sạch). Mail có dòng `GIONG HET / KHAC` so với bản trên web để chạy song song.
- Mặc định `CHE_DO='THU'` (không đẩy). Chuyển `'THAT'` sau 3–5 ngày GIONG HET, rồi bỏ bat trên máy cá nhân + xoá PAT cũ.
- **Vá lỗ hổng chung** (cả `spm_flatten.py` lẫn `.gs`): file SPM mất cột Work Date/QC Date (SPM chỉ xuất 7 cấp + Memo) trước
  đây sẽ ghép SAI và XOÁ lịch sử (19.570 → 3.979 dòng). Nay: cột ngày trống → dừng; ghép làm giảm >10% dòng hoặc >3% Fitup
  → dừng không ghi (Python ép bằng `--ep`). Đã thử: file lỗi bị chặn ở cả 2 bản; file tốt vẫn giống hệt.

**11/10 — AN TOÀN (user: "hãy làm cho tôi an toàn"):**
- Quét repo + TOÀN BỘ lịch sử: KHÔNG có PAT (`ghp_`/`github_pat_`), không có file Excel/CSV/mật khẩu nào từng bị commit.
- PC (máy CÁ NHÂN đang chạy bat + push): `credential.helper=manager` → PAT nằm trong Windows Credential Manager (tốt).
  Khuyến nghị: PAT fine-grained, chỉ repo này, Contents RW, có hạn; sau chuyển sang máy công ty → PAT riêng, xoá PAT cũ.
- `.gitignore` thêm: `*.xlsx *.xls *.xlsm`, `Update spm/*` (trừ DOC_TOI_DAY.txt), `spm_*.csv`, `spm_data.js`, `BAN_DO_SPM.txt`,
  `cau_hinh_ai.txt`, `.env`, `*.pem`, `*.key` — vì `qc_dashboard_public` trên PC có thư mục `Update spm` và bat dùng `git add -A`.
- `qc.html`: BỎ mã cứng `'anha2026'` khỏi `asgSave()`; hỏi mã bằng `prompt` (hàm mới `_asgKey`, nhớ trong sessionStorage của tab,
  lưu không khớp thì xoá để hỏi lại). **User PHẢI đổi `ASSIGN_TOKEN` trong Apps Script mail + Deploy → Manage → New version**
  (giữ URL) thì mã cũ mới hết tác dụng. 2 file backup HTML vẫn chứa chuỗi cũ — vô hại sau khi đổi token.
  Kiểm: node --check 15 khối OK; Playwright: huỷ → không gửi, nhập → gửi đúng mã, KPI Tổng quan lệch 0.
- 11/10: user ĐÃ đổi `ASSIGN_TOKEN` trong Apps Script và cập nhật New version cho deployment GỐC `AKfycbwXuN…Y_jx4g`
  (lỡ bấm New deployment → đã hướng dẫn Archive bản thừa, KHÔNG đụng bản gốc). User xác nhận "ok" sau khi thử Lưu phân công.
  Còn mở: repo công khai (`qcdata.js` ai cũng tải) → bật đăng nhập/mã hoá khi user muốn; chuyển bat+PAT sang máy công ty;
  tự động xuất SPM (pywinauto, `DO_NUT_SPM.py` chờ chạy trên máy công ty); xin IT quyền đọc DB SPM.

**09/10 (6) — BẪY SPM EXPORT: "Export to Excel" chỉ xuất TỐI ĐA 7 cấp ROWS + Memo.** Cấp thứ 8–9 bị BỎ HẲN (không có trong file,
kể cả sharedStrings) dù màn hình SPM hiện đủ. Đã thử 3 lần: mất QC User+QC Status, rồi mất QC Workshop+QC Date.
**Bố cục CHUẨN (đã xác minh đủ dữ liệu):** `Project > Phase > Workshop > Work Date > QC Workshop > QC User > QC Date > Memo`
(bỏ Zone + QC Status; script tự suy trạng thái từ QC Workshop như bản cũ). Kết quả ghép 01/09–09/10: 19.563 dòng, tổng F/W/P
**lệch 0** so với main, 2.102/2.102 dòng accept T9–T10 có tên QC, 67 Phase. Thêm trường nào vào ROWS thì phải bỏ bớt 1 trường.

**09/10: QC theo Hạng mục (Zone) — sửa `spm_flatten.py` (repo), CHỜ user chạy thử trên PC.**
- User muốn bảng hạng mục trong `khDrill` (vd lắp thử "Milestone 1 LT …" của WOLF SUMMIT) có cột QC thay vì "chưa có Zone trong SPM".
  User sẽ kéo trường **Zone** vào ROWS của Pivot SPM (ngay sau Project).
- `spm_flatten.py` nay **tự dò** cột Workshop (tỉ lệ giá trị chứa `AHx` cao nhất) → có Zone hay không đều chạy;
  chỉ ghi `Z` + `r[14]` khi Pivot có Zone (không có thì `qcdata.js` y như cũ, 14 phần tử).
- Thêm quy tắc **"Miễn QC"** (bản PC có, bản repo thiếu): tổ `TO1TO/TO1XG/TO1TI` chưa QC (không QCDate, không QCUser), chỉ có Fitup
  → khớp **487/487** dòng `Miễn QC` trong `qcdata.js` 08/10, 0 dòng thừa.
- Mới: `cong_cu_pc/so_sanh_qcdata.py cu.js moi.js` — so tổng F/W/P, số dòng theo phân loại, lệch theo dự án, liệt kê Zone.
- Dashboard ghép Zone ↔ Hạng mục KHSX bằng `_khN` (khớp TÊN Y HỆT, chỉ bỏ hoa/thường + khoảng trắng). Tên Zone trong SPM phải gõ trùng tên KHSX.
- Thử với Pivot giả lập 2 kiểu (có/không Zone): đúng cột, đúng Miễn QC, tổng khớp. **Chưa chạy với spm.xlsx thật.**
- Bản PC có thể còn khác biệt chưa biết → bắt buộc chạy ra thư mục thử + `so_sanh_qcdata.py` trước khi thay.
- **09/10 (2)**: user gửi `spm.xlsx` mới có **Phase + Zone**. Pivot nay kèm dòng `RowAreaHeaders: Project, Phase, Zone, Workshop,
  Work Date, QC Workshop, QC Date, QC User, QC Status, Memo` → script **đọc cột theo TÊN** (ưu tiên), không có thì dò như cũ.
  Hạng mục `Z` = `"PHASE | ZONE"`. Chạy thật: đúng (tổng AH Fitup 6.765,9 t = đếm tay từ dòng tổng Workshop).
  **KHÔNG ĐẨY ĐƯỢC file này**: (1) chỉ có ngày làm ~T8–T10/2026 (2.528 dòng, 40 dự án vs 19.380 dòng / 117 dự án) → đẩy là mất lịch sử;
  (2) cột **QC User trống hoàn toàn** → mất thống kê theo người QC. T9/2026 khớp gần đúng (F 5.183 vs 5.246 t).
  Tên Phase ≠ tên hạng mục KHSX (WOLF: SPM "STEEL STRUCTURE MODULE" vs KHSX "Milestone 1 LT PLENUM MODULE A") →
  bảng hạng mục `khDrill` (khớp tên y hệt) sẽ KHÔNG ra số → làm bảng QC riêng theo Phase/Zone (dưới đây).
- **09/10 (3) — user duyệt ("oke")**: `qc.html` thêm bảng **"QC nghiệm thu theo Phase / Zone (SPM) → xưởng"** trong `khDrill`
  (`_khRenderPZ`, `khPzTog`, `khPzLT`, `_khIsLT`; khung `#khPzBar` + `#tKhDrillPZ`). Cùng quy tắc `_khSpmByZone`
  (accept / Chờ NT / Rớt / Final DIM). Nhãn **LẮP THỬ** (tên có "lắp thử"/"LT"/"trial"), nút "Chỉ lắp thử", bung theo xưởng,
  cột Tình trạng QC. Không có `D.Z` → hiện 1 dòng hướng dẫn. Dữ liệu SPM qua `esc2()`.
  Kiểm: 15 khối script `node --check` OK; Playwright với SPM thật 09/10: WOLF tổng NT Fitup 141,9 t (= KPI drill), 0 lỗi JS;
  với `qcdata.js` hiện tại: `QCDATA.check` + 12 KPI Tổng quan **giống hệt bản trước sửa (lệch 0)**.
- **09/10 (4)**: user "thêm đối chiếu sx, ráp HT, fitup, hàn HT, welding" → bảng Phase/Zone thêm cặp
  **Ráp HT ↔ NT Fitup** và **Hàn HT ↔ NT Welding** (SX = mọi dòng SPM của dự án/hạng mục; NT kèm % so SX).
  Đã thử thêm cột BOM theo Phase từ SPM rồi **BỎ**: BOM SPM theo Phase = đúng bằng NT Fitup (SPM chỉ ghi BOM cho cấu kiện đã NT fitup)
  → không phải khối lượng thiết kế, hiện ra sẽ gây hiểu nhầm. KPI Tổng quan vẫn lệch 0.
- **09/10 (5) — QUAN TRỌNG**: user xuất SPM **theo tháng** (Setting From/To). `qcdata.js` đang chạy là kết quả **GHÉP dần**
  (vd Phú Quốc BOM 1.142 t nhưng Fitup cộng dồn 6.874 t) → bản PC có ghép, bản repo trước đây THAY SẠCH (sẽ mất lịch sử).
  SPM lọc: dòng có **ngày làm HOẶC ngày QC** trong [From,To] (kiểm 2.528/2.528 dòng).
  `spm_flatten.py` thêm **GHÉP THEO KỲ** (tự động khi file mới bắt đầu muộn hơn dữ liệu cũ ≥ 2 tháng; ép bằng `--ghep` / `--thay-sach`):
  giữ dòng cũ ngoài kỳ, thay dòng trong kỳ, trừ phần "Chưa QC" cũ (làm trước kỳ) đã được NT trong kỳ (= NT mới − NT cũ cùng
  dự án/xưởng/tổ/ngày làm) để không đếm 2 lần; `proj`: BOM theo file mới (không có giữ cũ), F/W/P cộng lại từ dòng.
  Thử: SPM 01/09–09/10 ghép vào qcdata 08/10 → 19.520 dòng, 117 dự án, +46,6 t F / +132,7 t W (≈1 ngày SX), proj↔dòng lệch 0/117,
  dashboard 0 lỗi. **Chưa đẩy**: file này thiếu QC User (2.061 dòng accept T9–T10 sẽ mất tên QC) → chờ user xuất lại có QC User.
  → **User đã chạy trên PC 09/10 09:51** (`main` 8091567): qcdata.js trên `main` **giống hệt từng dòng** bản thử (19.520 dòng, 117 DA,
  107 Zone, proj lệch 0). Tồn: T9–T10 **thiếu tên QC** (QC User trống) → lần xuất sau From 9/1 có QC User sẽ tự thay. `qc.html` bảng
  Phase/Zone vẫn ở nhánh, chờ user "gộp vào main".
  → 09/10: đã gộp lên `main` (0df9986). Tiếp: bảng hạng mục KHSX khi **không hạng mục nào trùng tên** Phase/Zone SPM → gộp 4 cột QC
  thành 1 ô "tên khác Phase SPM — xem bảng QC theo Phase / Zone ↓" (biến `ZHIT`), thay vì cả cột "·". KHÔNG ghép tên gần đúng
  (1 Phase SPM có thể trải nhiều Milestone → gán số sẽ sai). KPI lệch 0.

**MỚI 29/09 (vòng 8): nâng cấp tab Chất lượng + Bảng điều khiển KHSX** (đã lên `main`).
- Tab 07 Chất lượng (khối `cl2909`): xu hướng FPY 12 tháng + tấn lỗi mã/rớt; lỗi mã theo tổ (dùng `fpyCalc`);
  NCR theo tháng bỏ 2 trục tung → 2 khung; 8M vòng → thanh ngang; tên dự án đầy đủ; escape dữ liệu Sheet NCR.
  Đối chiếu: FPY T9 99,51% = KPI; tổng lỗi mã theo tổ 54,3 t = KPI.
- Tab 11 KHSX (khối `kh2909`): thêm tab con **"Bảng điều khiển"** làm trang mở đầu — 4 ô số (phân bổ, tiến độ chung,
  quá hạn, đến hạn 7 ngày), dòng chảy 6 công đoạn, lịch đến hạn theo xưởng × tuần (bấm ô xem danh sách),
  20 dự án kèm mốc gần nhất (bấm dòng → `khDrill`). Chỉ trình bày lại `_khLive` bằng đúng công thức `_khTq`/`_khLiveDraw`.
  5 tab con cũ giữ nguyên. Đối chiếu trên dữ liệu mẫu đúng cấu trúc sheet: quá hạn, đến hạn 7 ngày, tiến độ chung,
  phân bổ, ráp HT — khớp tab cũ. **Chưa chạy với sheet thật** (máy phát triển bị chặn Google).
- **01/10 (3)**: user "QUAY VỀ BẢN GỐC CHO TỔNG QUAN" → tab Tổng quan **về đúng bản gốc** (`556cb61`): bỏ nhãn ✓/✕ và ⓘ trên thẻ KPI,
  bỏ Tóm tắt nhanh, bỏ dòng tuổi tồn dưới Waiting, "Top dự án" về lại biểu đồ vòng, chữ phụ KPI tháng như gốc, bỏ xếp dọc biểu đồ công đoạn.
  Nút "Chú giải" chuyển lên thanh công cụ trên cùng. Đối chiếu tự động với bản gốc: 56/56 dòng chữ, 6/6 biểu đồ giống hệt, KPI lệch 0.
  Các tab khác KHÔNG đổi (nhãn trạng thái/ⓘ vẫn còn ở tab khác).
- **01/10 (2)**: dữ liệu mới lên (01/10/2026, 19.015 dòng). User "Tổng quan chart quá tệ, trở lại lúc cũ" → 2 biểu đồ Tổng quan
  (`cTime` sản lượng ngày, `cNcrMini` NCR 6 tháng) **trở lại dạng ban đầu** (1 biểu đồ); lớp tách 2 biểu đồ nay chỉ áp cho KHSX (`cKh*`).
  Lưu ý: đầu tháng, kỳ mặc định "Tháng mới nhất" chỉ có 1–vài ngày → biểu đồ "15 ngày gần nhất" chỉ có 1 cột (chờ user chốt cách xử lý).
- **01/10**: xem `CAP_NHAT_VA_PUSH.bat` thật trên PC → nó chạy `spm_flatten.py` ở THƯ MỤC GỐC PC (khác bản trong repo —
  bản repo ghi `Z` vào qcdata.js, bản đang chạy thì không: đây là gốc lệch pha 2C.2), copy `qcdata.js` sang
  `qc_dashboard_public` rồi `git add -A / commit / pull --rebase / push`. Bản mới `cong_cu_pc/CAP_NHAT_VA_PUSH.bat`:
  thêm bước khoá (`khoa_qcdata.py`) khi có `nguoi_dung.csv`, khoá lỗi thì `git checkout -- qcdata.js`; bỏ nhắc huy hiệu cũ.
  Lần chạy 30/09 lỗi "SAI KIEU PIVOT" (Pivot chỉ 2 cột nhãn dòng) — chờ user xuất lại SPM. `spm_flat.csv` user gửi = đúng dữ liệu 28/09.
- **30/09**: user "quá chiếm mặt bằng" → Tổng quan gọn ~216px: Tóm tắt nhanh còn 1 dòng (chỉ mục cần chú ý + tồn >90 ngày),
  thẻ Waiting 1 dòng tuổi tồn (chi tiết ở tooltip), nhãn trạng thái KPI ngắn đặt cạnh con số, Nhận định điều hành 2 cột.
- **30/09**: user "không cần thiết" → **tắt chế độ xem theo vai trò** (bỏ nút "Đang xem", thẻ "Bạn là ai?", nhóm menu;
  link `?vai=` cũ vẫn mở bình thường, tham số bị bỏ qua; cột `vai` trong `nguoi_dung.csv` không còn tác dụng).
  User "không ổn, chart riêng ra" → biểu đồ 2 trục tung tách thành **2 biểu đồ riêng**, mỗi cái có trục ngày/tháng + tiêu đề
  (Tổng quan: sản lượng ngày, NCR 6 tháng; Chất lượng: xu hướng FPY/tấn lỗi, NCR theo tháng; KHSX: lũy kế, % đạt).
- **Việc a+b (29/09)**: `.github/workflows/capnhat.yml` ĐÃ TẮT (chỉ còn workflow_dispatch + `if: false`) — tránh sinh lại
  `qcdata.js` chưa khoá; KHSX 5 tab con cũ đã escape dữ liệu sheet (S3 đóng hết 3 chỗ).
- **Tổng quan**: biểu đồ sản lượng ngày + NCR 6 tháng tách 2 khung (hết 2 trục tung); "Top dự án" vòng → thanh ngang
  (tổng 11.043,4 t khớp KPI, bấm thanh vẫn lọc dự án). **Bảo mật S3**: NCR + ảnh Section đã escape; KHSX tab cũ còn mở.
- **Tab KHSX — khung chuyên nghiệp** (khối `kh2909b`): đầu tab có trạng thái dữ liệu live + Đọc lại + Mở sheet;
  thanh 6 tab con có mô tả; thanh "Số liệu QC lấy theo" gọn 1 dòng (chỉ ở tab con dùng SPM); phần "Còn lại" đỏ → xám;
  biểu đồ 2 trục tung trong KHSX tự tách 2 khung (bọc `setOpt` cho id `cKh*`); tên dự án không còn cắt cứng 26 ký tự.
- **Đăng nhập** (user cho phép 29/09): đã gắn vào `qc.html` + `kiem_tra_waiting.html`, đã lên `main`, **chưa bật** —
  tự bật khi PC đẩy `qcdata.js` đã khoá bằng `khoa_qcdata.py`. 18/18 kịch bản kiểm thử đạt. Hướng dẫn: `HUONG_DAN_DANG_NHAP.md`.

---

**MỚI 29/09 (vòng 7): giao diện đa người dùng — "ai nhìn cũng hiểu".** Chỉ thêm lớp trình bày
(khối `<style id="ux2909">` + script cuối `qc.html`), **không đổi cách tính số nào** — KPI 6/6 khớp,
`QCDATA.check` không đổi, bảng tab Dự án giống từng ký tự.
| Việc | Chi tiết |
|---|---|
| Sửa tràn ngang | Trước: điện thoại 390px bị phình 637–916px ở 6 tab; màn rộng 1500px bị phình ở Tổng quan + Báo cáo ngày. Nguyên nhân: ô lưới `.r2/.r23/.kpis` mặc định `min-width:auto`. Sau: 11/11 tab đúng bề rộng ở 390 / 1280 / 1500px |
| Dòng phụ KPI | bỏ cắt "…" → xuống dòng (trước đó phần phân tuổi Waiting bị cắt mất) |
| Bỏ huy hiệu nổi | "BẢN MỚI 20/9 v100 · COMPONENT CONTROL ✓" cố định góc phải, đè lên bảng/biểu đồ ở mọi tab |
| Nhãn trạng thái KPI | ✓/✕/! + chữ, **chỉ** cho KPI có ngưỡng thật trong mã (bảng `KST`) — nhiều KPI dùng lớp `b` chỉ để tô màu nhấn, không gắn nhãn. NCR: nếu chưa đọc được sheet live thì ghi "? Chưa đọc được NCR live" thay vì "không có phiếu" |
| Số CHƯA ĐẠT ở theme tối | trước hiện màu XANH LÁ (màu nhấn theme tối) → nay đỏ |
| Tóm tắt nhanh | đầu tab Tổng quan: Cần chú ý / Đang tốt / Tồn chờ NT — đọc lại chính các KPI đã vẽ |
| Chú giải thuật ngữ | nút "ⓘ Chú giải" + ⓘ cạnh nhãn KPI; 19 mục, chỉ ghi điều đọc được trong mã |
| Cổng vai trò | Ban Giám đốc / Quản lý QC / QC viên / Sản xuất / Hồ sơ — đổi thứ tự menu + trang mở đầu; link riêng `?vai=gd|qlqc|qcv|sx|hs`; nhớ trên máy (`localStorage qcVaiTro_v1`). Lần đầu vào (link không tham số) hiện thẻ mời chọn, không chặn trang. Link `?qc=…` cũ vẫn chạy |
| Biểu đồ công đoạn | thẻ hẹp thì xếp dọc thanh + vòng tỉ trọng, không cắt nhãn |

**Chưa làm (cần duyệt vì là đổi biểu đồ):** 2 biểu đồ 2 trục tung (sản lượng ngày + %; NCR số vụ + kg)
nên tách làm 2; vòng "Top dự án" 7 lát nhãn bị cắt → nên đổi sang thanh ngang; ô chọn ngày hiện
theo ngôn ngữ trình duyệt.

---

**MỚI 29/09 (vòng 6): rà soát số liệu + nâng cấp dashboard** theo yêu cầu "kiểm tra rà soát số liệu,
nâng cấp, đưa dữ liệu vào tab Doc Control, thêm bớt bỏ để vận hành chuyên nghiệp".

Rà soát số liệu (`qcdata.js` 28/09: 18.826 dòng, 115 dự án) — đếm lại độc lập bằng Python:
- `QCDATA.check` f/w/p khớp tổng `rows`; `proj[]` khớp `rows` **115/115** dự án (không đếm trùng).
- KPI Tổng quan tháng 9/2026 **khớp 6/6**: 4.165,4 · 3.688,9 · 3.536,2 · 3.189,2 · Waiting 5.797,2 t · FPY 99,5 %.
- Dải "Tỷ lệ QC NT/SX" 82,8 % = 10.018,4 / 12.095,6 t — khớp.
- 290 dòng giống hệt nhau = va chạm khi làm phẳng SPM (mất Zone/Xưởng QC) — **không phải đếm trùng**.
- PL ↔ ngày QC nhất quán 100 %. 5 dòng tồn = 0 tấn.
- **131 dòng ngày NT trước ngày gia công** (518,4 t; >3 ngày: 9 dòng) = lỗi nhập SPM, không phải lỗi dashboard.
- **Waiting: 2.546,1 t (44 %, 734 dòng) đã chờ >90 ngày** → con số Waiting đúng nhưng dễ hiểu sai;
  đã thêm dòng phân tuổi ngay dưới KPI, **không đổi con số**.

Đã sửa (chỉ `qc.html`, `index.html`, `app.html`; KHÔNG đụng `qcdata.js`/`doc.html`/Apps Script):
| Việc | Chi tiết |
|---|---|
| Trang chủ | `index.html` → chuyển hướng `qc.html`; bản cũ lưu `index_backup_1108.html` |
| Tab **06 Dự án** (khôi phục) | View "tiến độ & tồn so với BOM" của bản 11/08 bị Doc Control đè `rDU` → mất. Giữ lại qua `var rPJ=rDU;` trước chỗ đè; HTML chép nguyên văn từ bản cũ. Tab sau đánh số lại 07→11 |
| Doc Control | nút **🔍 Tra cứu hàng loạt · import Excel** mở `app.html?embed=1` trong khung (nạp lười, lần bấm đầu) |
| `app.html` | chế độ `?embed=1`: ẩn header, theo theme trang mẹ. Mở độc lập thì y như cũ |
| Tổng quan | dưới KPI Waiting: ">90 ngày: X t (Y %)" + "≤30 · 31–90" |
| Tab 09 Dữ liệu | khối **SỨC KHOẺ DỮ LIỆU** tự kiểm 7 mục mỗi lần mở |
| Nhãn | 3 thẻ dải tháng ghi rõ cơ sở ngày (NT vs gia công) — **chỉ đổi chữ, không đổi số** |

Kiểm thử: KPI bản cũ vs bản mới 6/6 KHỚP; bảng tab Dự án giống từng ký tự bản cũ; `/?qc=kientv` →
`/qc.html?qc=kientv` còn giữ bộ lọc; không lỗi JS. Còn để nguyên: mô-đun Doc Control bị lặp 2 lần
trong `qc.html` (`rDU` bị gán ~dòng 5500 và ~5850) — gộp là việc RIÊNG.

**Chờ user:** (1) Waiting có nên tách riêng phần >90 ngày khỏi KPI không (hiện chỉ thêm ngữ cảnh);
(2) dọn 131 dòng ngày NT < ngày gia công và các cây chờ >90 ngày trên SPM.

---

**MỚI 28/09 (vòng 4): đã dựng xong APP TRA CỨU riêng biệt** theo yêu cầu của user
("một app riêng biệt, đa chức năng, tương tác được, import list vào được, giao diện chuyên nghiệp").
Thêm **2 file mới**, **không đụng** `index.html` / `qc.html` / `doc.html`:

| File | Nội dung |
|---|---|
| `ddc_core.js` | Tách **nguyên văn** bộ đọc bảng gốc từ `doc.html` (dòng 123–414). Đã `diff`: giống 100%. `doc.html`/`qc.html` vẫn giữ bản nội tuyến của chúng — gộp lại là việc RIÊNG, phải hỏi trước. |
| `app.html` | App tra cứu độc lập, **chỉ đọc** Google Sheet qua gviz. |

Chức năng `app.html`: chọn & tải nhiều dự án (tải 1 lần → tra cứu chạy tức thì trên máy) ·
tra 1 mã (khớp đúng hoặc một phần) ra thẻ chi tiết + bậc thang tiến độ hồ sơ + cảnh báo nâng Rev ·
**tra nhiều mã: dán danh sách hoặc import `.xlsx/.xls/.csv/.txt`** → bảng kết quả + 5 KPI bấm lọc được
+ xuất Excel · duyệt theo bản vẽ · tổng quan theo xưởng + danh sách nâng Rev · sáng/tối · chạy được trên điện thoại.

**Đã TEST thật** bằng Chromium + giả lập phản hồi gviz (egress ra `docs.google.com` bị chính sách
môi trường chặn — không phải lỗi app): registry → `detectLayout`=A → `buildMap` → `normRow` →
chỉ mục → tra cứu. 7 cấu kiện mẫu: 5 đã mời fitup / 5 đã mời final / 2 chưa / 1 bàn giao / 1 nâng Rev
— **khớp 100%** với số đếm tay. Không còn lỗi JS.

**Lỗi đã bắt được và sửa trong lúc test:** `onclick` nội tuyến dùng `JSON.stringify` sinh dấu nháy kép
**bên trong** `onclick="..."` làm **vỡ thuộc tính HTML** (lọc chip không ăn, mở bản vẽ ra 0 dòng, 2 lỗi JS)
→ đã chuyển sang `data-*` + uỷ nhiệm sự kiện.

**Vòng 5 — stress test + hoàn thiện (28/09):**
- Test với **45.832 cấu kiện** (đúng quy mô `BISON_U2` thật): tải 1,3–2,8s · bộ nhớ 121 MB ·
  tra 1 mã 0,22s · tra 500 mã 1,3s · tab Bản vẽ 0,2s · tab Tổng quan 0,4s · không lỗi JS.
- **Lỗi hiệu năng tìm được:** dán 3.000 mã KHÔNG tồn tại → **44,5 giây đứng máy**
  (mỗi mã không khớp lại gọi `Object.keys(IDX)` dựng lại mảng 45.000 khoá).
  Đã sửa: dựng sẵn `KEYS` một lần + tra **theo lô 150 mã** qua `setTimeout` có hiện tiến độ
  → 24,8s và **không còn đóng băng trình duyệt**.
- **Lỗi đúng/sai nghiêm trọng hơn đã sửa:** khi tra danh sách, mã không khớp đúng thì code lấy
  `hits[0]` của phép **khớp một phần** và trình bày như thể đó chính là cấu kiện cần tra
  → người QC có thể tin nhầm sang **một cây khác**. Nay có nhãn **"khớp một phần"**,
  thẻ số liệu + bộ lọc riêng, và cột **"Kiểu khớp"** trong file Excel xuất ra.
- Thêm **`HUONG_DAN_APP.md`** (hướng dẫn cho người dùng cuối + ràng buộc kỹ thuật + số đo hiệu năng).
- Thêm **`.gitignore`**, gỡ `__pycache__/*.pyc` khỏi repo.

**CÒN LẠI cho app:** chưa chạy thử với **Google Sheet thật** (container bị chặn egress) —
anh mở `app.html` trên máy anh và thử 1 dự án là biết ngay. Hai dự án WOLF sẽ **không tải được**
vì chưa chia sẻ (xem `SECURITY_MODEL.md` §S0c).

**Việc đang làm:** *Rà soát toàn hệ thống (audit) — dựng lại kiến trúc thật từ mã nguồn,
lập bộ tài liệu chuẩn, CHƯA sửa mã ứng dụng.* Yêu cầu của user: "Do NOT modify application
code yet. Do not make major code changes until I approve the architecture."

**Đã làm xong trong phiên này (28/09):**
- Đọc toàn bộ repo: 6 trang HTML, 5 file dữ liệu JS, `spm_flatten.py`, workflow, `apiurl.js`.
- Đọc `AppsScript_Code.gs.txt` (3.904 dòng), `KIEMTRA_BC_REV.gs.txt` (913 dòng),
  `KEO_DULIEU.vbs`, `QUAN_LY.vbs`.
- Đếm lại `qcdata.js` bằng script (không tin tài liệu cũ).
- Tạo/cập nhật 7 tài liệu: `CLAUDE.md`, `HANDOFF.md`, `PROJECT_STATUS.md`,
  `SYSTEM_ARCHITECTURE.md`, `DATA_MODEL.md`, `SECURITY_MODEL.md`, `PERFORMANCE_PLAN.md`.

**3 PHÁT HIỆN LỚN (có bằng chứng, chưa sửa):**

1. **`index.html` — trang chủ GitHub Pages — cũ hơn `qc.html` 2 thế hệ.**
   `index.html` commit 11/08 (`afaa7ad`); `qc.html` commit 20/09 (`bcc0ea8`).
   Đã đo chính xác: `index.html` có **9 tab** (tab 05 là "Dự án" bản cũ, **không có** tab `10 KHSX`),
   **thiếu 188 hàm**, và **không có hàm nào riêng** — tức là **tập con thực sự** của `qc.html`.
   Repo chỉ có **1 nhánh `main`**, không có `gh-pages`, không có `docs/`
   → Pages phục vụ từ `main`/gốc, nên `/` **chắc chắn** trả về `index.html`.
   **Tin tốt:** logic lõi (`F()`, `val()`, `isReject`, `fpyCalc`, `STG`) của 2 file **giống hệt nhau**
   → đồng bộ hoặc chuyển hướng là thao tác **rủi ro thấp**, không mất logic nào.

2. **`spm_flatten.py` trong repo KHÔNG phải bộ sinh ra `qcdata.js` đang chạy.**
   | | `spm_flatten.py` (repo) | `qcdata.js` (đang chạy 27/09) |
   |---|---|---|
   | dài 1 dòng | 15 phần tử (có `[14]` Zone) | **14 phần tử** |
   | mảng `Z` | có | **không có** |
   | giá trị `PL` | …/`Rớt` | …/**`Miễn QC`** (469 dòng) |
   Hệ quả: `KH_HASZONE` (`qc.html:4110`) = false → **drill-down KHSX theo Hạng mục đang tắt âm thầm**.
   Và nếu workflow `capnhat.yml` chạy, nó sẽ ghi đè `qcdata.js` bằng cấu trúc sai → **sai số liệu SX**
   (4 chỗ trong `qc.html` đang lọc bỏ `'Miễn QC'`).

3. **Rủi ro bảo mật: repo CÔNG KHAI + khoá ghi nằm trong mã client.**
   `qc.html:2277` / `index.html:1957` gửi `POST {key:'anha2026', cfg}` tới Web App phân công QC;
   URL nằm ở `apiurl.js`. Cả hai đều công khai → bất kỳ ai cũng ghi đè được bảng phân công
   (email nhận mail nhắc việc, phạm vi xưởng/tổ/dự án). Ngoài ra toàn bộ `qcdata.js`
   (115 dự án, 55 QC viên, sản lượng theo ngày) và `aop_data.js` (KPI/AOP 2026) đang công khai.
   Chi tiết: `SECURITY_MODEL.md`.

**BỔ SUNG 28/09 (vòng 3, đọc trực tiếp Google Drive) — 4 việc GẤP:**

- 🔴 **6 file Google Sheet đang mở `anyone: WRITER`** — ai có link cũng sửa được:
  3 file PACKING (`1Tq3pCRh…`, `1610zRYT…`, `1RCTPxc3…`) + 3 file DATA dự án
  **do chính anh sở hữu** (`VIOLA_KCT` 40.524 CK, `10725-008` 53.966 CK,
  `CHECKLIST_BISON` 45.139 CK = **139.629 cấu kiện**). File packing chính là
  "cơ sở thật của việc đã đi hàng" — sửa được nó là toàn bộ cảnh báo đi hàng sai theo.
  *(File `TRUNG TAM CANH BAO` đang để `domain daidung.vn · reader` — đây là mẫu đúng.)*
- 🟠 Registry mở `commenter` thay vì `reader`.
- 🟡 **2 dự án WOLF không chia sẻ** (`10726-043`, `WOLF QC DINH FITUP`)
  → tab Doc Control trên web **không đọc được**, sẽ hiện lỗi (seed không có 2 dự án này).
- 🔴 **Bằng chứng cứng: hệ 1 `'27/09 gre-duct'` VẪN CHƯA ĐƯỢC DÁN.**
  Tab `BAO CAO DATA QC` ngày 28/09 ghi `EVAPCO - GREGORY - DUCTING` = **"CHUA KHAI BAO COT"**.
  Tab `NHAT KY` ngày 28/09 19:29 vẫn còn dòng **`#ERROR!`** (bug `'=== CHOT CUOI NGAY ==='`).
  Ngoài ra `BISON_U2` 28/09: **+594 mới / −9 mất → "CAN XEM LAI"**, chưa ai xử lý;
  `10725-011`: **+22 VIR** (khớp đúng 22 CK nợ DIR/VIR đã kiểm chứng — có thể đã xong).

**Exact next action — CHỜ USER TRẢ LỜI TRƯỚC KHI SỬA CODE:**

0. **(LÀM NGAY, không cần chờ gì)** Đổi quyền 3 file DATA của anh từ `writer` → `reader`
   và registry từ `commenter` → `reader`; báo trungpt/cuongntk đổi 3 file packing.
   Việc này **không ảnh hưởng hệ nào** (web chỉ cần reader; Apps Script chạy bằng tài khoản anh).
1. **Repo công khai là cố ý hay vô ý?** (quyết định mọi bước bảo mật tiếp theo)
2. **Link dashboard đang phát cho nhân viên là `/` (index.html) hay `/qc.html`?**
   - Nếu là `/` → cần quyết: đồng bộ `index.html` theo `qc.html`, hay đổi `index.html`
     thành trang chuyển hướng sang `qc.html`.
3. **Gửi bản `spm_flatten.py` THẬT đang chạy trên PC** để đồng bộ với repo và sửa `capnhat.yml`.
4. **Cột "Chưa có DIR" trên dashboard cảnh báo báo thừa cho dự án dùng chung cột DIR/VIR
   là LỖI hay CỐ Ý?** (nếu là lỗi thì sửa 1 dòng trong `capNhatCanhBao`, nhưng đây là
   hệ 1 đang đóng băng nên phải có anh duyệt)
5. ~~Tên chính xác của `10725-011`~~ → **ĐÃ TỰ TRA ĐƯỢC**:
   `10725-011 DGRP VIOLA - DUCTING SDM & TED` → có chứa "VIOLA" → **CÓ** khớp `CB_LOC`
   → **CÓ** dính bug báo thừa "Chưa có DIR". Không cần anh trả lời nữa.
6. **6 file mở `anyone: writer` là cố ý hay lỡ tay?**
7. **Có muốn 2 dự án WOLF lên tab Doc Control không?** (muốn thì phải mở public — thêm phơi nhiễm;
   không thì chấp nhận WOLF chỉ có trên Google Sheet, không có trên web)
8. **`WOLF QC DINH FITUP` có cần khai `BD_EP` không?** (hiện đang bị chặn "CHUA KHAI BAO COT")
4. Sau khi user duyệt kiến trúc → thực hiện theo thứ tự trong `SECURITY_MODEL.md` §4
   và `PERFORMANCE_PLAN.md` §3 (giai đoạn A trước, rẻ và rủi ro thấp).

**Việc cũ vẫn treo (hệ 1 + hệ 2, từ bản 27/09 — chưa có bằng chứng đã làm):**
- User dán hệ 1 `'27/09 gre-duct'` → Save → Deploy → Manage deployments → ✏️ → New version
  (GIỮ URL) → ▷ `chayTatCa`/`chayTiep` → ▷ `kiemChung`.
  *Lưu ý:* GREGORY DUCTING đổi mã cấu kiện từ mã SPM `2-00BLK…` sang mã hồ sơ `00BLK…`
  → NHAT KY sẽ báo ~736 mới / 736 mất MỘT LẦN — đúng chủ đích.
- User dán hệ 2 `ban-8` → Save → ▷ `quetTatCa` → kiểm tra `VIOLA_KCT` đã có số ở cột
  "DA DI HANG mà còn thiếu hồ sơ" chưa (ước từ packing: ~13.179 cấu kiện đã đi).
- Xử lý 57 cấu kiện GREGORY đã đi hàng còn thiếu DIR/VIR (tab CHI TIET, lọc B7="CO").

## 3. COMPLETED
- [x] Hệ 1 hoàn chỉnh + đóng băng: đồng bộ ghi đè tại chỗ, DOI CHIEU KHOP/LECH, chunk thích ứng,
      khoá chống chạy chéo, resume 6 phút, ảnh chụp _CHUP + NHAT KY, chốt cuối ngày 17:00/18:00.
- [x] BD_EP toàn quyền trong code (tab BAN DO COT chỉ hiển thị); **11 khai báo** đã xác minh trong mã:
      BISON_U2, CHECKLIST_BISON, VIOLA_KCT, VIOLA_TED, SVĐVINFATS, 10725-011, 10725-009,
      10725-008, 10726-043, 10726-054, `EVAPCO - GREGORY - DUCTING`.
- [x] kiemChung 11 hạng mục + đối chiếu ngược 25 mẫu; các dự án chính 11/11 DAT.
- [x] Bịt lỗ hổng tự đoán cột (26/09): chưa khai BD_EP → CHẶN + báo "CHUA KHAI BAO COT";
      deploy Version 9, URL giữ nguyên.
- [x] Sửa tieuDe TED 7→4; layKhaiBao chuẩn hoá -1; khai 10726-054 và 10726-043 WOLF.
- [x] Dashboard cảnh báo: quy tắc B cột ngày, chuẩn hoá Milestone/Xưởng, VIOLA vào CB_LOC.
- [x] Hệ 2 BC-REV ban-1→ban-8 (mã hoàn chỉnh): nợ FUR/DIR-VIR, Rev + NHAT KY REV,
      DOI CHIEU SX, TRA CUU tương tác + _HOSO + menu 🔎 + TIM THAY, DANH MUC LINK,
      đối chiếu packing per-piece; ban-8 thêm khoá `VIOLA_KCT`.
- [x] Kiểm chứng độc lập TED: nợ đúng 22 CK DIR/VIR, FUR = 0 — khớp dashboard 100 %.
- [x] Skill `qc-evapco-dongbo` đã lưu vào tài khoản user.
- [x] **(28/09) Rà soát toàn bộ hệ 3 + lập bộ 7 tài liệu chuẩn.**

## 4. IN PROGRESS
- Item: Chờ user duyệt kiến trúc sau đợt rà soát; chờ trả lời 3 câu hỏi ở mục 2.
- Related files: `SYSTEM_ARCHITECTURE.md`, `DATA_MODEL.md`, `SECURITY_MODEL.md`, `PERFORMANCE_PLAN.md`.
- Expected result: user chốt phương án → mới bắt đầu sửa mã (giai đoạn A của `PERFORMANCE_PLAN.md`
  và mục 3–5 của `SECURITY_MODEL.md` §4).

## 5. TODO
- ~~Đồng bộ `index.html` ↔ `qc.html`~~ — **XONG 29/09** (chuyển hướng).
- **(MỚI 29/09)** User xác nhận cách hiển thị Waiting >90 ngày; dọn SPM 131 dòng ngày NT < ngày gia công.
- **(MỚI, cao)** Lấy `spm_flatten.py` thật; sửa hoặc tắt `.github/workflows/capnhat.yml`.
- **(MỚI, cao)** Xử lý lộ khoá `'anha2026'` + quyết định repo public/private.
- **(MỚI, trung bình)** Bỏ poll lại 1,26 MB mỗi 180 giây (`PERFORMANCE_PLAN.md` A1).
- **(MỚI, trung bình)** Escape 3 chỗ `innerHTML` còn hở (`SECURITY_MODEL.md` S3).
- **(MỚI, thấp)** Thêm `.gitignore`; gỡ `__pycache__/spm_flatten.cpython-310.pyc`;
  bổ sung `HUONG_DAN_VAN_HANH.md` + `HUONG_DAN_PHANCONG_WEBAPP.md` (đang bị tham chiếu mà không tồn tại).
- Đưa 6 dự án chỉ có bên file SX vào hệ thống QC: 10725-003 (đã giao 2.867 tấn!),
  10725-007 (255 tấn), 10725-012, 10725-092, 10626-025, 10726-046. Ưu tiên CAO với -003/-007.
  Cần user cho PC kéo PKL lên + đọc cấu trúc file thật rồi khai BD_EP (KHÔNG đoán cột).
- Vệ sinh hệ 1 — xoá hàng VIOLA_TED cũ trong DANH MUC DU AN; archive cổng cũ
  `AKfycbzJTmFaBe3HmtG_U2W6XuaeB0kwT6MFB0FMa0ruEM7ry3aIZdSLB4fICG2q10doyBFzcQ`;
  xác nhận timezone GMT+7 ở CẢ 2 project.
- Packing cho DUCTING (TED 10725-011, WOLF...) — 3 file hiện tại chỉ là Steel Structure. Hỏi user.
- BISON U1: xác nhận cột Part No của U1 trùng định dạng packing (00BLB1001-001…).

## 6. BLOCKED
- **Duyệt kiến trúc**: chờ user trả lời 3 câu hỏi ở mục 2 → chưa được sửa mã ứng dụng.
- **Repo public/private**: chỉ user quyết được. Nếu chuyển private thì GitHub Pages của repo
  private cần gói trả phí → cần phương án phát dashboard thay thế.
- **`spm_flatten.py` thật**: Claude không truy cập được PC của user.
- Xác minh số "đã đi hàng còn thiếu hồ sơ" chính thức: chờ user chạy `quetTatCa` ban-8
  (Claude không chạy Apps Script thay user).
- 6 dự án SX-only: chờ user quyết + kéo PKL lên.
- Script id project hệ 2 + script id Web App phân công QC: chờ user cung cấp.

## 7. KNOWN BUGS
| Bug | Vùng ảnh hưởng | Trạng thái | Ghi chú |
|---|---|---|---|
| Drill-down KHSX theo Hạng mục **tắt âm thầm** | `qc.html` `KH_HASZONE` (dòng 4110) | **MỞ** | `qcdata.js` không có mảng `Z`; nguyên nhân gốc = lệch `spm_flatten.py` |
| `index.html` (trang chủ Pages) thiếu Doc Control + KHSX | `index.html` | **ĐÃ SỬA 29/09** | `index.html` chuyển hướng sang `qc.html`; bản cũ = `index_backup_1108.html` |
| Tab "Dự án: tiến độ & tồn" biến mất khỏi `qc.html` | `qc.html` `rDU` | **ĐÃ SỬA 29/09** | khôi phục thành tab 06 qua `rPJ` |
| Mô-đun Doc Control lặp 2 lần trong `qc.html` | `qc.html` ~5500/~5850 | **MỞ** | chạy đúng (bản sau thắng); gộp là việc riêng |
| Dashboard cảnh báo **báo thừa cột "Chưa có DIR"** | hệ 1 `capNhatCanhBao` | **MỞ — chờ xác nhận** | Không áp ngưỡng `AD` như `taoDataQC` → dự án dùng chung cột DIR/VIR (`VIOLA_TED`, `EVAPCO - GREGORY - DUCTING`, có thể cả `10725-011`) bị đếm thừa. Cột "Chưa đủ HS" vẫn ĐÚNG |
| Hệ 1 và hệ 2 đếm "nợ final" **khác định nghĩa** | `capNhatCanhBao` ↔ `quetMotDuAn_` | **MỞ — chờ xác nhận** | Hệ 1 tách riêng DIR/VIR; hệ 2 chỉ tính khi **cả hai** rỗng → số 2 file không so trực tiếp được |
| Khoá `'anha2026'` lộ trong mã client trên repo công khai | `qc.html:2277` (+ `index_backup_1108.html`) | **MỞ** | ai cũng ghi đè được bảng phân công QC |
| 3 chỗ nhét dữ liệu Sheet vào `innerHTML` không escape | `qc.html` NCR list / `secGalRender` / bảng KHSX | **MỞ** | XSS lưu trữ từ người sửa được Sheet |
| `capnhat.yml` có thể ghi đè `qcdata.js` bằng cấu trúc sai | `.github/workflows/capnhat.yml` | **MỞ** | chưa từng chạy, nhưng vẫn kích hoạt được |
| `__pycache__/*.pyc` bị commit; repo không có `.gitignore` | repo | **MỞ** | dọn dẹp |
| Rủi ro: file packing đổi tên cột lần nữa | `layPacking_` | THEO DÕI | dò theo tên không dấu |
| Rủi ro: 'Tổng hợp da' của SX đổi bố cục | `ghiDoiChieuSX_` | THEO DÕI | dò dòng tiêu đề "Tên dự án"; cột E/P/Q cố định vị trí |
| (Hệ 1 & hệ 2) | — | không còn bug mở nào đã biết | |

## 8. IMPORTANT BUSINESS LOGIC
Chỉ ghi quy tắc ĐÃ XÁC MINH trong mã. Chi tiết đầy đủ: `DATA_MODEL.md`.

**Hệ 1 — dựng DATA QC:**
- "Not applicable" / "-" / "N/A" / "0" / trống = **KHÔNG có giá trị** (`khongApDung`, `coGiaTri`).
- **Quy tắc B** (user chốt 24/09): cột NGÀY chỉ bị báo thiếu khi cột SỐ tương ứng có giá trị THẬT (`coThat`).
- Công đoạn mà **cả dự án đều trống** (tỷ lệ < `NGUONG = 0.02`) → coi như dự án không có công đoạn đó,
  **không báo thiếu** (`AD.*`).
- Cột số báo cáo mà nội dung **toàn ngày tháng** → **bỏ trống**, không điền bừa (`cotToanNgay`).
- Dự án 1 file nhiều tab: **tab NHIỀU DÒNG NHẤT** là tab chính (`laTabChinh`) — chỉ tab đó dựng DATA QC.
- 4 chốt an toàn trước khi ghi DATA QC: nguồn thiếu dòng / chưa khai BD_EP / cột mã sai /
  số cấu kiện tụt > 20 % (trừ khi vừa `choPhepGiam()` trong 30 phút).
- `_CHUP`: khoá = **Member punch no**; trạng thái = 4 bit `[RFI fab][VIR][DIR][RFI Gal]`, tiền tố `T`.
- Dashboard cảnh báo chỉ nhận dự án khớp `CB_LOC = ['EVAPCO','BISON','GREGORY','VIOLA']`;
  dự án **đang đồng bộ / đọc lỗi → GIỮ số liệu lần trước**, không để trống bảng;
  "Đủ hồ sơ" = cột `Cảnh báo` RỖNG; "Chưa mời NT" = `thieu(RFI fab)`;
  "Chưa có DIR/VIR" = `coGiaTri(RFI fab) && thieu(DIR/VIR)` — **không** áp ngưỡng `AD`
  (xem bug ở §7). Giới hạn danh sách cấu kiện `CB_MAX = 45.000`.
- `kiemChung` có **12 hạng mục (0→11)**; mục 0 = "chưa khai `BD_EP`" thì dừng luôn,
  không chấm 11 mục còn lại bằng cột đoán mò.
- Milestone/Xưởng chuẩn hoá hoa/thường/khoảng trắng KHI GỘP NHÓM (không sửa dữ liệu gốc).
- BISON_U2: `Guid = Member punch no` là **CỐ Ý** (đối tác chạy code theo punch).
- VIOLA_TED/10725-011 và GREGORY DUCTING: DIR và VIR chung 1 cột → **chỉ điền VIR, DIR để trống**.

**Hệ 2 — rà nợ báo cáo:**
- Nợ fit-up: **có RFI FUR (cột 17)** mà **FUR Report (cột 18) trống**.
- Nợ final: **có RFI fab (cột 5)** mà **VIR (7) VÀ DIR (9) đều trống**.
- Rev: đã nghiệm thu ở rev X (cột Rev NT), bản vẽ đang rev Y ≠ X → **CẦN NGHIỆM THU LẠI**;
  rev đổi giữa 2 lần quét → ghi NHAT KY REV kèm tình trạng đã NT ở rev cũ hay chưa.
- Cơ sở "đã đi hàng" = **PACKING LIST per-piece** (tab `Status`, `SL đã đi hàng > 0`);
  số tấn của điều hành SX **chỉ tham khảo cấp dự án**.
- Ghép dự án ↔ SX: khớp bằng **mã số** `/\d{5}-\d{3}/` (`maSo_`).

**Hệ 3 — dashboard web:**
- `isAcc(r)` = **có QCDate** (`r[3]`) và **không phải reject** → tính vào khối lượng nghiệm thu.
- `isAccAH` = `isAcc` và **không phải "QC khác"** → dùng cho **bảng xếp hạng từng QC viên**
  (người ngoài BD.VP/luongnd không được đứng tên).
- `isReject(r)` = `PL === 'Rớt'` **hoặc** memo khớp `reject|fail|rớt|không đạt`.
- `isTon(r)` = `PL === 'Chưa QC'` → tồn chờ nghiệm thu.
- **FPY** = `(accept − accept_có_lỗi) / (accept + reject)`, tính **theo tấn** (`fpyCalc`).
- Mã lỗi NCR nhận từ memo bằng regex `\b(MAT|PRE|FIT|DIM|WEL|GRI|BLA|PAI|PAC|DRW)\s*-\s*\d{1,2}\b`.
- Khi tính **sản lượng SX** (mẫu số), `'Miễn QC'` bị **loại trừ** (4 chỗ trong `qc.html`).
- `DDC_CORE`: `revWarn` = đã mời/NT ở rev cũ mà bản vẽ đã nâng rev
  (`finRev < rev` với final, `fitRev < rev` với fitup và cấu kiện có hàn);
  `moiLai` = RFI kết thúc `-R2/-R3` hoặc ô RFI có nhiều giá trị;
  thang tiến độ hồ sơ `_dcStep`: bàn giao hồ sơ › trình kí KH › trình kí DDC › đã NT final ›
  đã mời final › bàn giao QA › FUR xong › đã mời fitup › chưa mời.

## 9. DATA / GOOGLE SHEETS
Danh sách ID đầy đủ: `SYSTEM_ARCHITECTURE.md` §4. Lược đồ chi tiết: `DATA_MODEL.md`.

- **DANH MUC DU AN (registry)**: `146lyk2TjTD6LwNR9R6bpXYhKzZxXISTIDvBzEbD5tz0`
  - **Cả 3 hệ đọc CÙNG tab `DANH MUC`** (đó chính là `getSheets()[0]`).
    Cột A = `Ma du an`, B = `Spreadsheet ID`. *(Đính chính bản 28/09 vòng 1 — không có lệch tab.)*
  - Thứ tự tab thật: `DANH MUC` · `KIEM CHUNG` · `NHAT KY` · `THAY DOI` · `BAN DO COT`
    · `TIEU DE GOC` · `BAO CAO DATA QC` · `Sheet1`.
  - Registry hiện có **11 dự án** — danh sách đầy đủ ở `DATA_MODEL.md` §5.5,
    gồm dự án mới **`WOLF QC DINH FITUP`** (27/09) chưa có trong tài liệu cũ.
  - Cột `SPM` mà hệ 3 tìm (`_dcSpmName`) **chưa tồn tại** trong registry → hệ 3 luôn phải
    đoán tên dự án bằng so tiền tố/token hoặc `localStorage['ddc_alias']` của từng máy.
- TRUNG TAM CANH BAO - EVAPCO: `1m-3O2NQ76hYAj1OysAonSClnFCPM1dixyKJOBH317Nc`
- TONG HOP BAO CAO EVAPCO (SX): `1RrP0qmkGH9dsYYpf3ZzkXgkqxOVlVQvtMdITZX8KHQ0`, tab `Tổng hợp da`
  (A=Tên dự án, B=Shipment, E=TKL, P=Đã giao, Q=Chưa giao; đơn vị TẤN)
- PACKING: Bison `1Tq3pCRh…` · Viola `1610zRYT…` · Gregory `1RCTPxc3…`, tab `Status`
- File kết quả hệ 2: `1PlIysoeBO0GLxx849iEA3Biu8l0I496V7Kauf1-UJCo`
- **Sheet mà dashboard web đọc trực tiếp (phải công khai link):**
  NCR live `1TU8xR_lQ8Nxba_HFn5RV2khytRNSLGblgvRVj1YkaiA` (gid 0) ·
  Quản lý dự án / Section `1hDz5QDbf4hEJAYJhq7JLlut9pMLK9wDXnAXaXt_1LCE` ·
  KHSX `1kqMlDG4zJljpK9l6IpZf6-RAEdZj_CcwmliRcZgUMMs` (gid 0 và 731881045)
- File dự án tiêu biểu: 10725-011 TED `15zHzlQPxmOwy-Rle1MPJblGedF8Cyh65fpVKkoJMieI` ·
  10726-054 `1EsChDAJNBFMnYwYiwgoKxA852wrpVAwuaqenAaOedJ0` ·
  10726-043 WOLF `1WSM5ZIbYO_tlsLl4QGES1oC-TtQGBP-idghMCHq35W8`

**DATA QC 18 cột cố định:** Guid | Item | Part no | Member punch no | RFI fab | RFI Fab date |
VIR report no | VIR report date | DIR Report no | RFI Gal | RFI Gal date | Gal Report no |
Cảnh báo | Dự án | Milestone | Xưởng | RFI FUR | FUR Report no.

**`window.QCDATA` (hệ 3):** `P[115] X[5] T[45] Q[55] PL[4] rows[18733×14] proj[115] check{f,w,p}`.
Lược đồ 1 dòng: `[P, X, T, QCDate, WorkDate, Q, PL, Fitup_t, Welding_t, Painting_t, Qnty_F, Qnty_W, Qnty_P, memo]`.

**Component unique ID:** **không có ID duy nhất toàn hệ thống.**
Hệ 1/2 dùng `Member punch no`; hệ 3 dùng `pn` (cột tuỳ layout A/B/C/D); packing dùng `Part No`;
`qcdata.js` **hoàn toàn không có mã cấu kiện** (chỉ là dòng Pivot đã gộp).
`Guid` tồn tại nhưng **không được dùng làm khoá ở bất cứ đâu**.

## 10. IMPORTANT FILES
| File | Ở đâu | Purpose | Hàm quan trọng |
|---|---|---|---|
| `AppsScript_Code.gs.txt` | **gói bàn giao, KHÔNG trong repo** | Hệ 1 (~3.900 dòng) | `doPost`, `BD_EP`/`timEp`/`layKhaiBao`, `taoDataQC`, `chayTatCa`/`chayTiep`, `kiemChung`/`doiChieuNguoc`, `chotCuoiNgay`/`chotTiep`, `capNhatCanhBao`/`veTongQuan`, `nguonThieuDong`, `ghiAnhChup`/`docAnhChup`, `ghiBanDoTuCode` |
| `KIEMTRA_BC_REV.gs.txt` | **gói bàn giao, KHÔNG trong repo** | Hệ 2 (913 dòng, chỉ đọc) | `quetTatCa`/`quetTiep`/`quet_`, `quetMotDuAn_`, `kiemRev_`, `layPacking_`/`BD_PACK`, `docSection_`/`timBangGoc_`, `ghiKetQua_`, `taoTraCuu_`, `caiMenuTraCuu`/`moMenu`/`timCauKienToanBo`, `ghiDoiChieuSX_`/`maSo_`, `taoDanhMucLink`, `layFileBC` |
| `KEO_DULIEU.vbs` / `QUAN_LY.vbs` | **gói bàn giao, KHÔNG trong repo** | PC → /exec ; menu PC | `TimFileMoiNhat`, `GuiChunk`, `LayKhoa` ; `DongBoMotDuAn`, `CaiLich` |
| `qc.html` | repo | **Dashboard chính (10 tab)** | `F`/`Fnodate`/`val`/`qval`, `render`/`renderAll`/`setView`, `rTQ rND rXT rQC rDU rCL rKP rDL rQL rKH`, `fpyCalc`, `gsInput`, `asgFetch`/`asgSave`, `DDC_CORE`, `_dcLoad`/`_dcLoadProject`/`_dcMemSearchGo`, `khLiveLoad`, `_loadQLDA`, `secGalLoad` |
| `index.html` | repo | Trang chủ Pages — **bản cũ 11/08** | (như trên, thiếu `rKH` và `DDC_CORE`) |
| `doc.html` | repo | Document Control độc lập | `DDC_CORE` (`detectLayout`/`buildMap`/`normRow`/`aggregate`), `_docSearch`, `_dcRender` |
| `qcdata.js` | repo | `window.QCDATA` — **do PC đẩy, không sửa tay** | — |
| `spm_flatten.py` | repo | SPM Pivot → qcdata.js — **lệch bản thật** | `find_input`, dò cột tự động, `flatFull` |
| `.github/workflows/capnhat.yml` | repo | tự sinh qcdata.js — **chưa từng chạy** | — |
| `CLAUDE.md` / `HANDOFF.md` / `PROJECT_STATUS.md` / `SYSTEM_ARCHITECTURE.md` / `DATA_MODEL.md` / `SECURITY_MODEL.md` / `PERFORMANCE_PLAN.md` | repo | Bộ tài liệu chuẩn | — |

## 11. RECENT CHANGES

- **27/10/2026** — thêm `ban_do_qc.html` + `phan_bo_qc.js` (bản đồ phân bổ QC 3D, trang độc lập, chỉ đọc).
  Đặt `qc_khoa.js` ngay sau `qcdata.js` theo quy tắc đăng nhập. Chưa thêm link từ `qc.html` (chờ user duyệt).
  PDF ghi "24 nhân sự" nhưng đếm tên được 25 — **user xác nhận 27/10: 25 người** (trang đang hiện 25, đúng).
  Nền 3D = ảnh tổng mặt bằng user gửi (`so_do_nha_may.webp`, 1440×864, đã cắt dải "PROPOSAL ROUTE"); toạ độ xưởng trong `phan_bo_qc.js` theo ảnh này.
  Bản đồ trong xưởng có số liệu HẰNG NGÀY từng tổ (chọn ngày ◀ ▶ hoặc cả kỳ): SX = tấn theo WorkDate trừ "Miễn QC";
  NT = tấn theo QCDate "Đã QC (AH)"; Tồn = "Chưa QC" — cùng định nghĩa `qc.html`. Kiểm AH3 26/10 khớp độc lập.
  **Tải QC theo KHSX** (27/10): đọc live Sheet KHSX `1kqMlDG4…` gid 0 (tab Data, kg→t) như `qc.html`; chỉ đo công đoạn RÁP HOÀN THIỆN (Fitup).
  Tải = (KH ráp HT N ngày tới, chia đều theo ngày bắt đầu→kết thúc KH + tồn chờ NT Fitup SPM) ÷ (năng lực NT Fitup xưởng × ngày làm N×6/7).
  Ngưỡng >115% quá tải · <60% thiếu việc — **ngưỡng do Claude đặt, UNKNOWN — NEED USER CONFIRMATION**. Final DIM chưa tính (chưa có định mức).
  **27/10 (user: "tính hết")**: mở rộng đủ 3 công đoạn — Fitup (ráp HT ↔ SPM r[7]), Hàn (hàn HT ↔ r[8]), Sơn (sơn HT ↔ r[9]).
  Hàn/Sơn: sơ đồ chỉ có Team Kích thước nên "từng QC" lấy QC thực tế trong SPM. Xưởng không có lượt NT công đoạn đó → nhãn "Không NT tại xưởng"/"Có việc, chưa ai NT" (không tính %).
  Kiểm độc lập Hàn KH14 + tồn + năng lực, Sơn AH2/AH9 — khớp. User dặn: làm KHUNG trước, chỉnh chi tiết sau.
  **27/10 (user: "mỗi team mỗi sơ đồ riêng")**: `phan_bo_qc.js` có `TEAMS` = Kích thước (PDF 13/10, Fitup) · Hàn (Sheet nhân sự cột WORKSHOP, Hàn) ·
  Sơn & Đóng gói (Sheet nhân sự không ghi xưởng → khu **TẠM** theo SPM, `tam:1`). Trang có nút chọn team: bản đồ, bảng phân bổ, KPI, tải theo công đoạn của team.
  Trần Văn Dương: user xác nhận 27/10 là QC Hàn → đã bỏ khỏi Team Kích thước. **Team Kích thước = 24 người** (khớp PDF; thay cho số 25 xác nhận trước đó). Nguyễn Trí Hảo đã đi làm lại (user báo 27/10) → bỏ `vang`, đặt AH2 "Fitup · Final" theo khu AH2, line CHƯA giao. Nguyễn Hoàng Giang (AH6 Fitup) VẮNG từ 27/10 (`vang:1`). Nguyễn Phan Đăng Quang đã đi làm lại (user báo 27/10) → bỏ `vang`, AH6 "Fitup · Final", line CHƯA giao.
  Sheet nhân sự ghi mã SPM Phạm Tấn Dương = `duongpt1`, SPM thật dùng `duongpt`.
  **27/10 sau khi lên main:** sửa lỗi KHSX đọc live báo "thiếu cột" — gviz `headers=2` gộp dòng TỔNG (số) vào tiêu đề → bỏ phần số đầu như `_khLbl` của qc.html (đã thử CSV giả lập tiêu đề gộp: ra đúng tổng).
  Bản đồ to hơn trên máy tính (cao 78vh, bảng tên giữ cỡ chữ khi phóng/thu, nút ⛶ Toàn màn hình). Khung Tổng quan có **danh sách QC — bấm tên → ghim vị trí** (xưởng được giao + xưởng/tổ đang NT nhiều nhất).
  Bản đồ chuyển lên đầu trang; bảng tên xưởng thu nhỏ (`--bbk` .62). Ảnh chân dung: KHÔNG ghi mã ảnh/ID Sheet nhân sự vào repo
  (bị chặn vì dữ liệu nguồn nhạy cảm) → người xem bấm "🖼 Ảnh nhân sự" dán link Sheet (lưu localStorage). File ảnh Drive đang chia sẻ anyone-reader.
  **27/10 user yêu cầu "gắn chết"** → đã gắn **mã file ảnh** (cột EMP_IMAGE) vào `phan_bo_qc.js` trường `anh` cho cả 3 team (khớp tên sau chuẩn hoá NFC).
  KHÔNG gắn link/ID Sheet nhân sự (có SĐT, ngày sinh). Mọi máy đều thấy ảnh; nút "🖼 Ảnh nhân sự" vẫn dùng được và được ưu tiên nếu có.
  Rủi ro đã nêu với user: repo công khai → ảnh + tên QC ai cũng xem được.
  Chọn 1 QC → chỉ hiện QC đó (thẻ ảnh lớn), xưởng khác thu về nhãn tên. Bản đồ trong xưởng: mỗi tổ chia 4 cột KHÂU
  Fitup #60A5FA · Hàn #F59E0B · Final #1E40AF · Sơn #16A34A (user yêu cầu Fitup/Hàn/Final; thêm Sơn vì có tổ sơn như AH3.TO1TP, bỏ thì mất số).
  **Công việc QC — PMS đầy đủ (31/10, user chọn cả 4: dữ liệu chung · nhiều góc nhìn · thuộc tính việc · báo cáo & thông báo)**:
  - Kho `PMS.tasks` (localStorage `pms2`) + đồng bộ 2 chiều với Google Sheet qua `cong_cu_pc/QC_CONG_VIEC.gs` (doGet JSONP `?since=`, doPost `{key,ai,tasks}` upsert theo `u` mới nhất, LockService trong try). URL ở `pms_api.js` (ĐANG TRỐNG = chỉ trên máy). Mã nhóm (Script property `PMS_KEY`) nhập 1 lần trong ⚙.
  - Việc tự sinh từ kế hoạch ngày mang `u:1` (cũ nhất) → không bao giờ đè chỉnh sửa trên máy chủ. Kết quả nhập cuối ca → `pmsTuNhap` cập nhật việc (Đạt→xong, Không đạt→chờ duyệt, Chưa làm→vướng).
  - Không gian công việc toàn màn hình: Danh sách (nhóm theo trạng thái/người/dự án/xưởng/ưu tiên) · Kanban (kéo thả) · Lịch tuần · Gantt 4 tuần theo dự án · Theo người (tải = tấn mở ÷ tốc độ NT) · Báo cáo (KPI, KH vs TH 14 ngày, theo dự án). Bộ lọc + phạm vi + lưu góc nhìn.
  - Thẻ: tiêu đề, người, ưu tiên 4 mức, bắt đầu/hạn, tấn, nhãn, mô tả, việc con, đính kèm (link https), kết quả NT, duyệt + xử lý / trả về, bình luận, lịch sử tự ghi.
  - Thông báo: chuông cho QC (việc người khác giao/sửa); Notification API khi app đang mở (kiểm 60 s). Đẩy khi app tắt: CHƯA (cần máy chủ đẩy).
  - Thử với máy chủ giả lập 2 máy (QL desktop + QC điện thoại): giao việc → QC thấy + 🔔; QC nhập → QL thấy Chờ duyệt; duyệt + việc con → QC 🔔. Không lỗi.
  - 31/10 (tiếp): ĐỌC cũng cần mã nhóm (`?k=`, PHIEN_BAN_CV '31/10 doc-can-ma'); nút ⬇ Excel (CSV danh sách đang lọc, 26 cột); đầu trang gọn trên điện thoại; hướng dẫn `HUONG_DAN_CONG_VIEC.md`.
  - Thao tác hàng loạt (Danh sách: tick → giao người / trạng thái / ưu tiên / hạn / + nhãn, ghi lịch sử "(hàng loạt)"); Gợi ý cân tải (Theo người: việc "Kế hoạch" của QC >1,15 ngày việc → QC cùng xưởng + cùng khâu ≤0,9; chỉ đề xuất, bấm Áp dụng).
  - **Cần user**: tạo Sheet + triển khai Apps Script theo hướng dẫn đầu file .gs, gửi URL /exec để điền `pms_api.js`.
  **App điện thoại (PWA, 31/10)**: `app/qc.webmanifest` (start_url `ban_do_qc.html?app=1`, standalone, icon từ logo: `app/icon-*.png`, `apple-touch-icon.png`) + `sw_qc.js`.
  `sw_qc.js` CHỈ xử lý file của app (ban_do_qc.html, qc_khoa.js, ảnh, manifest, icon; qcdata.js + phan_bo_qc.js = mạng trước, mất mạng dùng bản lưu). Mọi request khác (qc.html, app.html, Google Sheets) đi thẳng mạng. Đổi file app → tăng `CACHE='qc-app-vN'`.
  Chế độ app (`?app=1` hoặc mở từ icon): lần đầu chọn "Bạn là ai" (localStorage `appToi`) → Việc của tôi: kế hoạch ngày + nút Nhập kết quả (x/y đã nhập) + thẻ việc theo trạng thái; nút "Bản đồ" về trang đầy đủ.
  **Theo mô hình ERPNext / OCA (31/10)** — đọc trực tiếp `erpnext/stock/doctype/quality_inspection(_reading).json` và README `OCA/manufacture/quality_control_oca`:
  - Mỗi việc = 1 PHIẾU NT có số `NT-yymmdd-<SPM>-nn` (≈ naming_series), tham chiếu dự án·tổ (≈ reference_type Job Card), Số CK kiểm (≈ sample_size), Số CK lỗi, người kiểm (≈ inspected_by), người duyệt + xử lý (≈ verified_by).
  - `MAU_KT` = mẫu kiểm theo khâu (≈ Quality Inspection Template / OCA Test): tiêu chí ĐỊNH LƯỢNG (min–max, nhập số đo → tự Đạt/Lỗi) và ĐỊNH TÍNH (Đạt/Lỗi). Một tiêu chí lỗi → phiếu Không đạt, tự điền loại lỗi. **Tiêu chí + dung sai là MẪU TẠM do Claude đặt — QC/QA phải duyệt.**
  - Luồng OCA: Đạt → Hoàn thành (không cần duyệt); Không đạt → Chờ duyệt → quản lý chọn XỬ LÝ (Sửa lại & NT lại / NCR / Nhượng bộ / Loại bỏ) rồi Duyệt; Chưa làm → Vướng.
  - CSV theo trường ERPNext (Số phiếu, Loại NT, Tham chiếu, Trạng thái, Số CK kiểm/lỗi, Tiêu chí lỗi, Người kiểm…).
  **Bảng công việc QC (PMS, kiểu Plane/Jira) — BẢN THỬ** (user 31/10 chọn "Quản lý công việc"): Kanban 5 cột Kế hoạch · Đang làm · Vướng · Chờ duyệt · Hoàn thành, ngay trên mục Kế hoạch ngày.
  Thẻ tự sinh từ kế hoạch ngày (việc "hôm nay") + thẻ tạo tay (người, dự án, tổ, khâu, tấn, mô tả, ưu tiên). Lọc theo QC / xưởng / tìm. Kéo thả đổi trạng thái; bấm thẻ → ngăn chi tiết (trạng thái, kết quả nhập, bình luận, nút Duyệt, mở màn nhập).
  Nối màn nhập cuối ca: Đạt/Không đạt → "Chờ duyệt"; Chưa làm → "Vướng"; trạng thái chỉnh tay ghi đè. Lưu localStorage theo ngày (`pms|tt|`, `pms|tay|`) — CHƯA dùng chung giữa máy, cần Apps Script + Sheet (chờ duyệt).
  **Nhập kết quả NT cuối ca — BẢN THỬ** (user 31/10 "nghiên cứu giao diện"): lớp phủ toàn màn hình trong ban_do_qc.html, mở từ nút "✍ Nhập kết quả" trên thẻ kế hoạch hoặc link `ban_do_qc.html#nhap-<mã SPM>` (tự chọn team).
  Danh sách = việc "hôm nay" trong kế hoạch ngày, GOM THEO DỰ ÁN (nút "Đạt hết"); mỗi việc 1 chạm Đạt / Không đạt (loại lỗi + NCR) / Chưa làm (lý do); thêm việc ngoài KH; ghi chú ca; ảnh (chỉ xem trên máy).
  Thanh tiến độ dính trên (tấn đạt / KH, số việc có kết quả). Tự lưu nháp localStorage theo ngày + QC + khu. "Gửi" = tóm tắt copy Zalo + tải CSV.
  **CHƯA ghi về hệ thống** — muốn lưu tập trung cần Apps Script (doPost ghi 1 Sheet "KET QUA NT CUOI CA") → phải user duyệt + quyết định quan hệ với SPM (SPM vẫn là nguồn NT chính thức).
  **Kế hoạch làm việc trong ngày của QC** (user 31/10): mục ngay dưới ô số tổng. Cho NGÀY LÀM VIỆC KẾ TIẾP sau ngày SPM mới nhất (bỏ Chủ nhật), theo team đang chọn.
  Mỗi QC có mặt: xưởng (KHU.spmX) + khâu (cột công đoạn, `khauDS`: "Fitup · Final" = 2 khâu, "DIM" = Final DIM). Việc = tồn "Chưa QC" của khâu tại xưởng; Final/DIM = hàng NT hàn 30 ngày chưa có Final DIM (`_fdName` rỗng).
  Chia: tổ nào QC đó NT nhiều nhất 30 ngày → giao QC đó; còn lại chia đều. Thứ tự: dự án Ưu tiên (KHSX) → mẩu ≥0,3 t → tồn lâu → tấn. Tồn >90 ngày tách riêng "cần đối chiếu SPM", KHÔNG vào mục tiêu.
  Mục tiêu = tốc độ NT thực tế của QC (≥3 ngày dữ liệu, không thì bình quân nhóm) — GỢI Ý. Nút Copy (từng người / cả team) ra tin nhắn Zalo.
  Kiểm 31/10 Team Kích thước: Fitup chờ 805,1 + Final chờ 397,6 = 1.202,7 t = tổng các thẻ (1.202,8, làm tròn). AH9 Final 0 là đúng (513,4 t hàn NT 30 ngày đều đã có Final).
  **Rà soát 4 tác tử (27/10): thiết kế · màu sắc · kỹ thuật · QC số liệu** — QC số liệu 22/24 khớp độc lập. Đã sửa:
  - Lỗi: tên dự án "[object Object]" (khoá `p` trùng); ghép dự án KHSX↔SPM chỉ dự phòng theo MÃ có chữ số và DUY NHẤT; `_num` theo `_khParseNum` của qc.html (dấu chấm nghìn); kéo cảm ứng (pointercancel + capture); Final DIM theo ĐÚNG `_fdName` của qc.html (trước đếm rộng hơn ~253 t/30 ngày); "Cộng" tồn xưởng cộng đủ mọi tổ.
  - Hiệu năng: `fm` dùng Intl.NumberFormat cache (~2×); `tocDo` tính 1 lần trong taiTinh; `veDA10` chỉ vẽ khi đọc xong KHSX dự án. Xoá mã thừa (spark, shortPj, lineCuaQC, mini…).
  - Màu: chữ trên ô khâu có màu riêng (tương phản ≥5,6:1); chấm trạng thái viền đôi; token theo theme `--sel --idle --tn --fT --wT --pT`; thiếu việc = xám; mái xưởng thang xám→cam→đỏ (không trùng màu khâu); Lắp thử #475569 (teal là Final DIM ở qc.html); ma trận có ký hiệu ▲/✓ (mù màu).
  - Dễ đọc: thẻ xưởng gọn (chi tiết khi rê chuột), che poster trên ảnh nền, ảnh QC lỗi vẫn có chữ viết tắt, chú giải xuống chân bản đồ, bảng điện thoại có cột đầu cố định, chữ ≥11,5px, nhãn "NT thực tế/ngày" + ngưỡng ghi TẠM.
  CHƯA làm (cần user quyết): tách tồn chờ NT >90 ngày (57% tồn toàn nhà máy là hàng >90 ngày); "tấn" cộng 3 khâu; ngưỡng lệch phân công; AH1 Sơn ngoài bảng tải; xưởng BC/thầu phụ trong KHSX.
  **10 dự án đang gia công — QC đáp ứng?** (user 27/10): đọc live KHSX tab "1-Báo Cáo Dự Án" (gid 731881045). Trạng thái "Đang gia công" nằm ở cột tiêu đề "Ghi Chú" → dò cột theo GIÁ TRỊ.
  Top 10 theo SX tháng (SPM, tháng của ngày dữ liệu mới nhất). **Hiển thị = MA TRẬN Xưởng × Dự án** (user: "phân bổ về xưởng để nhìn tổng quan", "chuyên nghiệp"): ô = ngày tồn chờ NT (màu) + SX·NT·tồn tháng; cột cuối = cả xưởng; dòng cuối = cả dự án. Cột: Tổng KL/Đã xuất/Còn lại (tab dự án, kg→t), còn lại F/H/S (tab Data), SX/NT tháng, tồn chờ NT, ngày tồn = tồn ÷ NT bình quân/ngày.
  Ngưỡng TẠM: không đáp ứng = ngày tồn >14 hoặc NT<70% SX; đáp ứng = NT≥90% SX và ≤7 ngày — UNKNOWN — NEED USER CONFIRMATION. Kiểm 27/10 (bản chụp KHSX 22/10): 4 đáp ứng · 2 theo sát · 4 không (Bison 25,4 · Viola SS 27,5 · Gregory SS 44,8 ngày · Kone 69%).
  **AH9 mở rộng** (user 27/10): khối `AH9MR` (gop:'AH9') ở góc trên-trái mặt bằng (x62 y100 228×235 trên ảnh nền); bấm mở AH9. Chưa rõ có tách số SPM/line riêng không.
  **LINE (user 27/10): AH3 3 · AH2 3 · AH1 2 · AH6 3 · AH9 2** (`KHU.line` trong phan_bo_qc.js); AH4 chưa có số → tạm 1.
  **QC đứng VỊ TRÍ CỐ ĐỊNH theo sơ đồ** (user 27/10): khâu (cột công đoạn) + line (cột dự án/line) → Fitup/Hàn/Final của line đó; nhiều line → đứng ở mỗi line; không ghi line → giữa xưởng; Lắp thử → ô LẮP THỬ (trên cột Sơn); vắng/chưa giao khâu → "Ngoài xưởng". Mờ = chưa NT ngày/kỳ.
  AH9 (user 27/10): Trưởng Fitup L2 · Dinh Fitup L1 · Tròn Final L1+L2. Câu "lắp thử TED RHT1 và GCN, Danieli" CHƯA rõ người — UNKNOWN — NEED USER CONFIRMATION.
  Ô tổ: KHÔNG còn thẻ nổi (user: "rối quá", "bỏ bớt khối lượng") — in phẳng trên mặt ô: tên tổ + chấm tình trạng + 1 số tấn NT ; ảnh QC ĐỨNG (billboard, user: "hiển ảnh đứng") chỉ ảnh tròn + tên ngắn, tối đa 2/ô; chọn 1 QC thì chỉ người đó. SX/tồn xem ở bảng bên phải.
  Mặt bằng trong xưởng DỰNG ĐỨNG (user: "phải theo chiều dọc"), góc nhìn thẳng trục (rz=0, rx=32), tổ xếp 1 cột trong mỗi vùng.
  Mỗi line là 1 làn dọc: dưới Fitup 45% · giữa Hàn 30% · trên Final 25%; Sơn chung ở cuối xưởng (phải). QC có ghi "Line n" trong sơ đồ đứng ở đầu line.
  **Tổ → line CHƯA có** (`TO_LINE` trống) → trang xếp TẠM luân phiên và ghi rõ — UNKNOWN — NEED USER CONFIRMATION: xin bảng tổ–line từng xưởng.
  PDF ghi Phạm Trường Vũ "SVĐ Hùng Vương · Line 5" ở AH3 nhưng AH3 chỉ 3 line → không đặt được vào line, cần xác nhận.
  **Bố cục trong xưởng (user 27/10): theo dòng công đoạn — DƯỚI Fitup · GIỮA Hàn · TRÊN Final · CUỐI (phải) Sơn**; tổ nằm ở vùng khâu nó có việc (ngày/kỳ), ô mờ = chỉ còn tồn khâu đó; QC chưa NT gom ô "Chưa NT".
  Final = Final DIM: dòng có tấn Hàn + ghi chú "acc" (chép `_fdName`/`_FD_AL` của qc.html); QC Final lấy tên trong ghi chú. Kiểm AH3 26/10: HH Hàn SX 70,1 · NT 51,1 · Final 51,1 (vupt) khớp.
  Kiểm độc lập 27/10, 14 ngày: AH4 KH 255,7 · AH3 234,7 · AH9 102,4 · AH2 21,7 · AH6 12,3 t — khớp. KHSX còn nhiều KL quá hạn/chưa có ngày (AH3 945 t, AH2 669 t) → có thể KHSX chưa cập nhật.
  Bộ đọc KHSX trong trang là bản gọn RIÊNG (không dùng chung `_khBuild` của qc.html vì nó nằm nội tuyến) — gộp là việc riêng.
  AH8 không có trên tổng mặt bằng → vị trí trên bản đồ là ước lượng. Vũ Đại Phong, Lê Minh Trí chưa có mã SPM.
| Date | Change | Files | Reason |
|---|---|---|---|
| 29/09 | Rà soát số liệu dashboard (khớp 6/6 KPI); `index.html`→chuyển hướng; khôi phục tab 06 Dự án; Doc Control nhúng app tra cứu; khối Sức khoẻ dữ liệu; phân tuổi Waiting | `qc.html`, `index.html`, `index_backup_1108.html`, `app.html` | User yêu cầu nâng cấp dashboard + đưa app vào Doc Control |
| 28/09 | **Rà soát toàn hệ thống; dựng lại kiến trúc từ mã nguồn; lập bộ 7 tài liệu. KHÔNG sửa mã ứng dụng.** | 7 file `.md` | User yêu cầu audit trước khi duyệt kiến trúc |
| 27/09 | `qcdata.js` cập nhật (commit `fba9e18`, đẩy từ PC) | `qcdata.js` | cập nhật số liệu hằng ngày |
| 27/09 | ban-8: thêm khoá `VIOLA_KCT` vào BD_PACK; hệ 1 `'27/09 gre-duct'` khai GREGORY DUCTING; fix `#ERROR!` NHAT KY (`=== ` → `*** `) | (gói bàn giao) | VIOLA_KCT không ghép được packing; dự án mới chưa khai |
| 27/09 | ban-7: đối chiếu PACKING per-piece (BD_PACK, `layPacking_`, cột "Da di hang", cột TONG QUAN đỏ đậm) | `KIEMTRA_BC_REV.gs.txt` | "đi hàng đang chỉ là đoán, không có cơ sở" |
| 27/09 | ban-4→6: DOI CHIEU SX nhóm theo dự án; DANH MUC LINK; TRA CUU tương tác + _HOSO + menu 🔎 | `KIEMTRA_BC_REV.gs.txt` | user cần truy xuất bấm-là-ra |
| 26/09 | `'26/09 bit-lo-hong'` + deploy V9: CHẶN tự đoán cột | `AppsScript_Code.gs.txt` | dự án mới dựng sai lặng lẽ |
| 24/09 | `'24/09 sua-3-loi'`: tieuDe TED 7→4; `layKhaiBao` chuẩn hoá -1; khai 10726-054 | `AppsScript_Code.gs.txt` | mất 3 CK đầu TED; crash kiemChung |
| 20/09 | `qc.html` v100 COMPONENT CONTROL (thêm Doc Control); `doc.html`; `ddc_data.js` | repo | thêm khối Document Control |
| 13/09 | `spm_flatten.py` + `khsx_data.js` | repo | thêm KHSX |
| 11/08 | `index.html`, `ncr_data.js`, `aop_data.js`, `apiurl.js`, `capnhat.yml`, 2 trang phụ | repo | **lần cuối `index.html` được cập nhật** |

Bug ĐÃ SỬA đáng nhớ (đừng tái phạm): tự đoán cột dựng sai lặng lẽ; `undefined < 0`;
tieuDe sai nuốt cấu kiện đầu; xoá-tạo-lại tab làm mất gid; `waitLock` ngoài try → trang HTML;
"SAI TOKEN" chứa "OK"; `_CHUP` "0110"→110; interleaved sync; deployment cũ vẫn sống;
starvation dự án cuối khi restart `chayTatCa` liên tục.

## 12. DO NOT CHANGE
- Existing business logic unless explicitly requested.
- Existing data structure unless explicitly approved (18 cột DATA QC, registry A/B, DOI CHIEU, _CHUP,
  lược đồ 14 phần tử của `QCDATA.rows`).
- Production-related configuration without confirmation (URL /exec, TOKEN, giờ 17/18/19h).
- Điểm sửa được phép DUY NHẤT (Apps Script): hệ 1 `BD_EP`+`CHOT_GIO`;
  hệ 2 `BD_REV`+`BD_PACK`+`GIO_QUET`+`SX_FILE_ID`.
- `qcdata.js`: **không sửa tay, không commit đè** — do PC sinh và đẩy.

## 13. NEXT SESSION INSTRUCTION
Phiên Claude Code kế tiếp nên:
1. Đọc `CLAUDE.md`.
2. Đọc `HANDOFF.md` (file này).
3. Đọc `PROJECT_STATUS.md`.
4. Đọc `SYSTEM_ARCHITECTURE.md` + `DATA_MODEL.md` (thêm `SECURITY_MODEL.md` / `PERFORMANCE_PLAN.md` nếu liên quan).
5. **Kiểm tra user đã trả lời 3 câu hỏi ở mục 2 chưa.** Chưa trả lời → **KHÔNG sửa mã ứng dụng**,
   chỉ hỏi lại cho gọn.
6. Đã trả lời → làm theo đúng thứ tự đã chốt, mỗi lần một việc, có đối soát số liệu trước/sau.
7. Bất kỳ chỗ nào ghi **UNKNOWN — NEED USER CONFIRMATION** → hỏi user hoặc tra sheet sống, **không đoán**.

### 31/10/2026 — `ban_do_qc.html`: đợt rà soát thiết kế theo Impeccable
- Bỏ emoji trong giao diện → icon SVG nét (`I(name)`, bảng `ICP`); bản text copy Zalo/CSV giữ emoji.
- Ưu tiên hiển thị bằng cột tín hiệu SVG (`pmBar`) thay ‼▲■▼.
- Xoá việc / sửa hàng loạt / cân tải: có thanh "Hoàn tác" 8 giây (`pmChup` + `pmHoanTac`); hoàn tác ghi lại với `u` mới để đồng bộ đè lên.
- Bỏ viền màu một bên (side-stripe) → nền nhuộm nhẹ; thêm `::selection`, `:focus-visible`, thanh cuộn, số dạng bảng; font số/tiêu đề `--fontD` (Barlow Condensed). Biến `--fd` vẫn là màu Final DIM — đừng dùng lại tên này.
- `npx impeccable` bị môi trường chặn (chạy mã ngoài) — áp quy tắc thủ công.
- (tiếp, 31/10) Trang chính chia 3 tab: **Công việc & kế hoạch ngày** · **Tải QC & 10 dự án** · **Bảng phân bổ** (`chonTab`, nhớ tab trong `localStorage bdTab`; In báo cáo vẫn in đủ mọi khối).
- Kéo thả / đổi trạng thái có Hoàn tác (`datTT`).
- Xoá việc nay **đồng bộ lên máy chủ**: thay vì xoá hẳn, ghi "bia mộ" `{id, xoa:1, u}` → các máy khác nhận và ẩn. Trên Sheet QC CONG VIEC, dòng việc đã xoá có cột `st` trống, `json` chứa `"xoa":1` — đừng xoá tay những dòng này (máy khác chưa đồng bộ sẽ gửi lại việc cũ). Không phải sửa Apps Script.
- (Impeccable lượt 2, 31/10) Bỏ nốt ký tự-icon trên nút (◐ ← ⟳ ⛶ ◀ ▶ ✕ ▾ ▸ ✓ ✗ ↩) → SVG `I()`; nút chỉ có icon đều có `aria-label`. Nhãn KPI bỏ chữ IN HOA giãn cách. Điện thoại (≤600px): bộ lọc gom vào nút **Lọc (n)** (`PMS_LOCMO`, class `.pmlf`). Icon đồng bộ đổi thành thanh trượt.
- Đường nét đứt hồng/tím trên bản đồ 3D nằm trong ảnh `so_do_nha_may.webp` (sơ đồ gốc), không phải màu code.
- (Impeccable lượt 3, 31/10) Gỡ "thẻ lồng thẻ": `.mxsum/.mxk` (ô số trong khối Công việc QC, 10 dự án, Báo cáo) thành dải số liệu phẳng ngăn vạch 1px; điện thoại xếp lưới 3 cột. Chỉ sửa CSS.

### 01/11/2026 — Nạp plugin `anthropics/knowledge-work-plugins` cho dự án
- `.claude/settings.json`: khai báo marketplace `knowledge-work-plugins` + bật 8 plugin: data, design, operations, productivity, product-management, engineering, enterprise-search, pdf-viewer.
- Áp dụng cho mọi phiên **Claude Code** mở repo này (web/desktop/CLI). Lần đầu Claude Code sẽ hỏi tin cậy/cài — bấm đồng ý.
- Plugin khác trong marketplace (sales, finance, legal, marketing…): gõ `/plugin` để bật thêm. Chỉ là cấu hình, không ảnh hưởng trang web.

### 01/11/2026 — `ban_do_qc.html`: kiểm tra truy cập WCAG 2.1 AA (plugin Design → accessibility-review)
- Theme sáng: `--mut #59606d`, `--warn #955409`, `--ok #146c34` (trước 4,0–4,4:1 → nay ≥4,5:1). Theme tối không đổi.
- Ô lọc / tìm có `aria-label`. Phím **Esc** đóng thẻ việc → màn nhập → không gian công việc.
- Phần tử bấm được không phải nút (xưởng trên bản đồ 3D, thẻ việc, "+ n việc khác", dòng bảng): tự gắn `tabindex=0 role=button` (`kbHoa` + MutationObserver), Enter/Space = bấm; xưởng 3D gọi `chon()` vì bản đồ dùng pointerup.
- Vùng bấm chữ ≥24px. Kết quả đo lại (1400 tối/sáng, 390 sáng): tương phản 0 lỗi, thiếu tên 0, thiếu nhãn 0, vùng bấm nhỏ 0, phần tử không tới được bằng bàn phím 0.

### 02/11/2026 — Nạp skill `ui-ux-pro-max` (nextlevelbuilder, MIT) + soát `ban_do_qc.html`
- Skill nằm ở `.claude/skills/ui-ux-pro-max/` (SKILL.md, data CSV, scripts Python chỉ dùng thư viện chuẩn, không gọi mạng; nguồn + commit trong `NGUON.txt`). Phiên Claude Code mới mở repo sẽ tự có.
- Chạy: `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<truy vấn>" --domain ux`. KHÔNG dùng `--persist` trong repo nếu chưa hỏi user.
- Kết quả `--design-system` gợi ý bảng màu/font khác → KHÔNG áp (giữ màu Đại Dũng + màu khâu theo CLAUDE.md); chỉ lấy quy tắc UX.
- Đã sửa theo skill: vùng bấm ≥44px trên điện thoại / màn cảm ứng / chế độ app (trừ checkbox); con trỏ + phản hồi khi nhấn; cuộn theo `prefers-reduced-motion` (`RM_MOTION`); ô "không đáp ứng" ở ma trận 10 dự án có dấu "!" (không chỉ dựa màu); chữ 11–11,5px → 12px (trừ nhãn 3D, chữ tắt avatar, thanh Gantt).
- Đổi trạng thái không cần kéo thả: đã có sẵn hàng nút trạng thái trong thẻ việc — không thêm trùng.

### 02/11/2026 — Áp skill `ui-ux-pro-max` cho các trang còn lại
- Mỗi trang (`qc.html`, `app.html`, `doc.html`, `kiem_tra_waiting.html`, `section_tracker.html`) có thêm `<style id="uxpm">` cuối `<head>` + `<script id="uxpmjs">` cuối `<body>`:
  CSS: viền `:focus-visible`, giảm chuyển động (`prefers-reduced-motion`), vùng bấm 44px trên màn cảm ứng (`pointer:coarse`), con trỏ bàn tay, phản hồi khi nhấn.
  JS: gắn `aria-label` cho ô chưa có nhãn (lấy placeholder / lựa chọn đầu); phần tử `[onclick]`/`.clickable` không phải nút → `tabindex=0 role=button`, Enter/Space = bấm. Chỉ thêm thuộc tính, không đổi hành vi.
- Tương phản WCAG AA (chỉ đổi màu CHỮ / biến theo theme, biểu đồ canvas giữ màu):
  `qc.html` tối: `--fd #2DD4BF`, `--f #60A5FA`, `--p #4ADE80`, chữ trên nền `--acc` → `#052e1c`; sáng: `--w #B45309`, `--warn #955409`, xám phụ `#5f6772`, nút Xưởng `#B42318`; chip `.qf` ≥24px. KPI Tổng quan + `QCDATA.check` trước/sau: GIỐNG HỆT.
  `doc.html`: chữ vàng/cam/xanh/đỏ ghi trực tiếp → bản đậm hơn qua `[style*="color:#…"]`; `--warn #b45309`.
  `kiem_tra_waiting.html`: `--mut`, `--warn`, `--good` đậm hơn; **khâu Sơn đổi tím → xanh lá #15803D** theo quy ước dự án.
- Kết quả đo (1400 tối/sáng + 375): tương phản 0, thiếu nhãn 0, phần tử bàn phím không tới 0, nút <44px trên cảm ứng 0, lỗi JS 0. Ngoại lệ: `app.html` dải tiêu đề đỏ (bộ đo báo nhầm, thực tế ~5:1); 2 link "Xem tất cả" trong câu (WCAG miễn).
- CHƯA LÀM (chờ duyệt): thay emoji làm icon (qc.html 148, doc.html 62) bằng SVG — đổi diện mạo lớn.
- (02/11, bổ sung) `dangnhap.html` cũng đã áp `uxpm` (CSS + JS chung) + ô nhập 44px, nút "Hiện" 44×44, viền focus đỏ đặc 2px (trước là bóng mờ 14%), ô tích 20px. Đo bằng cách giả lập `QCDATA_ENC`; luồng thật (chưa khoá → chuyển `qc.html`) vẫn chạy, lỗi JS 0.
- Trang ĐÃ áp skill: ban_do_qc, qc, app, doc, kiem_tra_waiting, section_tracker, dangnhap. KHÔNG áp: index.html (chỉ chuyển hướng), 2 file backup.

### 02/11/2026 — `qc.html`: thay emoji làm icon → SVG (skill ui-ux-pro-max, user duyệt)
- Cách làm: `<script id="uxpmico">` (trước `uxpmjs`) đổi emoji / ký hiệu làm icon thành `<span class="uxi"><svg>` NGAY TRÊN DOM hiển thị (TreeWalker + MutationObserver). KHÔNG sửa các chuỗi JS gốc → không đụng dữ liệu, chữ copy Zalo / xuất file, biểu đồ canvas, `<option>`, placeholder, regex đọc dữ liệu (vd `/✓/` nhận “xong”).
- Bảng đổi: ⚠🔍✅🔔📁📊📄📑🗂🔄🚨🗺🧩♻🚚👍🖥📌📝🔗📋👤⏳⏰ + nút ✕ ↻ ☰ ✎ ★ → icon nét; chấm 🔴🟠🟡🟢🔵⚪ → `.uxdot` cùng màu; 🟣 → xanh cổ vịt #0E7490. GIỮ ✓ ✔ ↔ ↗ (dấu chữ trong câu / bảng).
- Kết quả: qua 11 màn, emoji hiển thị 218 → 0 (chỉ còn ✓✔↔↗); 87 icon/chấm SVG; KPI + `QCDATA.check` trước/sau GIỐNG HỆT; lỗi JS 0; tải trang không chậm hơn.
- Kèm theo (Doc Control nhúng trong qc.html, trước chưa đo tới): khai báo `--muted` theo theme; chữ đỏ/xanh/tím ghi cứng → bản sáng ở theme tối; ô ma trận Phase×Zone dùng `--pzok/--pzy/--pzo/--pzr`; menu đang chọn chữ số trắng. **Màu tím `#7c3aed` (Lệch REV) → `#0e7490`** ở qc.html (8 chỗ) và doc.html (1 chỗ) theo quy ước tránh tím. Đo lại 10 module × 2 theme: tương phản 0.
- CHƯA: emoji trong `doc.html` (62) — có thể dùng lại nguyên khối `uxpmico`.

### 02/11/2026 — Áp skill toàn bộ + ghi luật cho mọi phiên
- `uxpmico` (đổi emoji → SVG) đã có ở 6 trang: qc, doc, app, kiem_tra_waiting, section_tracker, dangnhap — bảng icon giống hệt nhau (thêm ⇔ ❓). `doc.html`: emoji hiển thị 285 → 0.
- `kiem_tra/ui_audit.js`: bộ đo dùng lại cho mọi phiên (tương phản, nhãn, bàn phím, emoji, nút <44px, lỗi JS).
- `CLAUDE.md` mục **4B**: BẮT BUỘC dùng skill `ui-ux-pro-max` cho mọi việc giao diện + 3 khối chung cho trang mới + chạy `ui_audit.js` trước khi giao.

### 04/11/2026 — Báo cáo xưởng theo tháng chốt NGAY TRONG panel `ban_do_qc.html` (user yêu cầu + duyệt)
- Bấm 1 xưởng trên sơ đồ → panel phải có mục **"Báo cáo AHx — tháng m/yyyy"** (hàm `bcXuong`): 1. QC đang phụ trách (dự án · khâu · tình trạng), 2. Dự án tại xưởng: Đang chạy / Chuẩn bị chạy (còn ráp, tiến độ %, số cấu kiện, còn hàn, đã ráp trong tháng, QC). User không muốn trang/PDF riêng → đã bỏ `bao_cao_xuong.html`.
- Nguồn: KHSX (`KHR`, `khTuBang` thêm [11] tổng KL t, [12] TSL ráp HT còn lại) · SPM `qcdata.js` · `phan_bo_qc.js` mảng mới **`PHU_TRACH`** (QC × dự án × khâu, `tt` = tình trạng ghi tay, `giu:1` = vẫn hiện khi KHSX chưa xếp xưởng), **`DANG_CHAY`** (user xác nhận đang chạy), **`BO_QUA`** (user bỏ khỏi báo cáo).
- Quy tắc user chốt: KHSX chưa xếp dự án ở xưởng thì CHƯA đưa vào (trừ `giu:1`); không có PB An Hạ (sheet KH gia công khoá nội bộ — user chọn bỏ); tiến độ = % ráp xong tại xưởng theo KHSX; tháng chốt 21→20 theo ngày SPM mới nhất.
- Cập nhật hằng tháng: chỉ sửa `PHU_TRACH` / `DANG_CHAY` / `BO_QUA`. Hiện mới khai báo AH3.
- Trình bày gọn (04/11 sau): QC = thẻ theo người; dự án = 1 dòng tên + % + thanh tiến độ + 1 dòng phụ. Tự đọc lại KHSX mỗi 5 phút khi tab mở (`khLamMoi`), nút "Làm mới"; `spmKiem` đọc 300 byte đầu `qcdata.js` để báo khi PC đẩy SPM mới (bấm tải lại trang).
- Kiểm tra: `ui_audit.js ban_do_qc.html` DAT HET; số AH3 khớp báo cáo PDF tay 04/11.
- (04/11 sau) **Bấm vào tổ** trong xưởng (khối `[data-to]`) → thẻ tổ đầu panel (`theTo`): ráp còn / hàn còn **phân bổ ước** (user chọn), SX tháng, tồn chờ NT, từng dự án, QC NT. Ước = KL còn lại KHSX dự án tại xưởng × % tổ đã làm dự án đó (SPM 90 ngày, Fitup theo tấn Fitup, hàn theo tấn hàn). KHSX không có cột tổ.
  Thẻ tổ hiện Phân bổ (ước) / Đã làm / Còn lại theo KHỐI LƯỢNG (t) và SỐ LƯỢNG (CK) + % hoàn thành (đã làm ÷ phân bổ), cả tổng và từng dự án. Khâu của tổ = ráp hay hàn tuỳ tổ làm nhiều hơn; đã làm = SPM mọi thời điểm (qtyF/qtyW cho CK); còn lại = KHSX TKL/TSL còn lại × % tổ (90 ngày). KHR thêm [13] TSL hàn HT còn lại.

- (04/11 tối) Thẻ tổ chuyển thành khung NỔI TRÊN HÌNH bản đồ (`#toPop`, `veToPop`), trình bày gọn theo skill ui-ux-pro-max: 1 số % lớn + thanh, 3 dòng Đã làm / Còn lại / Tháng; từng dự án = % + thanh + "đã làm x / phân bổ y (t, CK)"; cách tính thu vào `<details>`.
- (04/11 tối) **Báo cáo tổng quan xưởng DƯỚI bản đồ** (`#xuongBC`, `veXuongBC`): KPI (còn ráp, còn hàn KHSX, SX tháng, chờ NT, số tổ) · bảng tổ gia công (bấm → mở thẻ tổ trên hình) · QC phụ trách | dự án (bcXuong). Panel phải chỉ còn nút "Báo cáo tổng quan … ↓". `toData(tk)` = số liệu tổ dùng chung cho thẻ tổ và bảng tổ.
- (04/11 tối) Báo cáo tổng quan có **biểu đồ cột ngang** (theo skill dataviz): tổ đã làm/còn lại (đặc/sọc, màu theo khâu, bấm → thẻ tổ), SX·NT·Tồn theo tổ (chuyển từ panel xuống), Dự án × công đoạn (cột chồng F/H/S + chip QC, chuyển từ panel xuống). Bảng số liệu tổ gập trong `<details>`.
- (04/11 tối) `PHU_TRACH` hỗ trợ giao theo TỔ (`to:[...]`) và mọi dự án (`tatca:1`). AH9 user chốt: Tròn Final tất cả · Dinh RHT1 (=TO1RH) · Trưởng RHT2, RHT3 (=TO2RH, TO3RH) · Huy GCN (=TO2GCN, TO3GCN). Ánh xạ RHTx→TOxRH là suy luận — UNKNOWN — NEED USER CONFIRMATION.
- (04/11 tối) Khối tổ trong xưởng CAO THEO SẢN LƯỢNG: tấn SX của tổ ở khâu đó trong kỳ KY ngày (không theo ngày đang xem), căn bậc hai để khối nhỏ vẫn thấy; mặt khối ghi "x t SX 30n". Thẻ tổ: bấm ra ngoài (trên bản đồ hoặc ngoài trang) / phím Esc → ẩn.
- (04/11 tối) QC phụ trách theo TỔ hiện thêm DỰ ÁN của từng tổ (đã làm / phân bổ t · CK, còn lại, %, chờ NT) — cả bản đồ (bcXuong) và PDF AH9.
- (05/11) Trang rộng hết màn hình (bỏ max-width 1880), panel phải không cuộn riêng, sửa tràn ngang trên điện thoại (grid min-width:0); thêm **NM An Hạ mở rộng** bên phải mặt bằng site (`PB.MO_RONG` trong phan_bo_qc.js: khu phụ trợ + xưởng chính, chỉ vẽ, chưa có SPM; tên khu chờ user xác nhận).
- (05/11) Logo Đại Dũng (logo_daidung_trong.png, nền trong suốt) trên bãi cỏ góc trái dưới mặt bằng (thay mảng che tối). Mái giữ ảnh mặt bằng cũ (user từ chối mái pin).
- (05/11) AH9: RHT2 (TO2RH) chuyển Dinh; TO5RH giao Trưởng.
- (05/11) Tab **Sản lượng PB** cạnh tiêu đề bản đồ (`#tabSeg`, `veSLPB`, `doiTab`): theo xưởng — còn ráp / còn hàn phân bổ KHSX (thanh đặc), SX & NT tháng chốt SPM (thanh sọc), bấm xưởng mở danh sách dự án (ráp, hàn còn, %), nút 'Xem trên bản đồ'. SX = Fitup+Hàn+Sơn.
- (05/11) Tab Sản lượng PB giữ MẶT BẰNG 3D ở trên (nhãn xưởng = PB còn, Ráp, Hàn, SX tháng; mái tô theo PB còn lại), biểu đồ PB ở dưới (#pbView trước .stageFoot).
- (05/11) Tab Sản lượng PB = MẶT BẰNG 2D (class .m2d: khối phẳng, cam nhìn thẳng, ẩn nút 3D, fit vừa khung).
- (05/11) Tab PB dưới mặt bằng 2D: **Bức tranh tổng quan xưởng** (`tongQuanXuong`) theo bảng trắng user — AH1→AH2→AH3…, mỗi xưởng 1 khung, mỗi LINE 1 hàng kèm TỔ GC; cột Năm (12 tháng chốt) + Tháng (từng ngày) KL tấn + SL CK sản xuất. Tổ→line theo TO_LINE (đang trống → xếp TẠM luân phiên; cần user khai báo).
- (05/11) Tab PB = SƠ ĐỒ 2D LỚN (ẩn bản đồ): xưởng xếp ngang AH1→AH9 (.b2d), mỗi xưởng: PB còn ráp/hàn, SX, NT; mỗi line: ô tổ GC (to theo tấn, màu theo khâu, bấm → mở tổ trên bản đồ), biểu đồ tháng; chân: biểu đồ năm. Chi tiết phân bổ theo dự án gập trong <details>.
- (05/11) Sơ đồ 2D: mỗi line thêm Số dự án, Cấu kiện, sản lượng từng dự án (thanh, top 5), QC đảm nhận (vàng = phân công PHU_TRACH theo tổ/tatca; viền = QC đã NT tháng). Theo bản vẽ tay user.
- (05/11) Sơ đồ 2D làm lại theo user ('hàng ngang', 'lộn xộn'): mỗi xưởng 1 HÀNG NGANG rộng hết trang xếp dọc AH1→AH9 (.r2x), bảng mỗi line 1 dòng: tổ (chấm màu khâu), dự án, cấu kiện, SL, dự án chính (top 3), QC (★ = phân công), biểu đồ tháng; đầu hàng: PB ráp/hàn, SX, NT, biểu đồ 12 tháng.
- (05/11) Tab Sản lượng PB = **BẢN ĐỒ LAYOUT 2D (SVG)** theo user: nhà xưởng chữ nhật xếp ngang AH1→AH9, trong nhà chia làn LINE, ô tổ GC cao theo tấn SX tháng (màu theo khâu, rê chuột xem dự án, bấm → mở tổ trên bản đồ), dưới nhà: từng line (dự án · CK · tấn) + QC đảm nhận (phân công, chưa có thì QC NT nhiều nhất).
- (05/11 tối) Tab PB thêm **Biểu đồ theo xưởng** (cuối tongQuanXuong, .chx): mỗi xưởng 5 biểu đồ cột ngang — QC NT từng QC (theo team đang chọn), số dự án / cấu kiện / tấn SX / sản lượng QC NT theo line. o.nt = tấn Đã QC (AH) theo line.
- (05/11 tối) Chart ĐỨNG, GẮN LIỀN dưới mỗi nhà xưởng trong SVG layout (foreignObject .chfo/.chrow, CHH=150): QC NT từng QC (theo team), số dự án / cấu kiện / tấn SX / sản lượng QC NT theo line. Bỏ khối chart rời.
- (05/11 tối) Tác tử thiết kế (skill design-critique + dataviz) đánh giá tab PB → đã áp dụng: mỗi xưởng = 1 khối HTML (.lyx: svg nhà xưởng + dải chart HTML, bỏ foreignObject) → điện thoại đọc được, hết đè chữ QC; chart gộp "Sản lượng theo line" SX vs QC NT (2 chuỗi); chữ chart 12.5–13px; khung/chip L bớt vàng (vàng chỉ cho dữ liệu QC); chú giải lên đầu + "Cách đọc sơ đồ" gập; AH1 (không SPM) 1 dòng mỏng; ô tổ màu theo theme (--tf/--tw/--tp); _FD_AL thêm vuppt→vupt, truongbv→truongba. Chưa làm (thấp): gộp 2 dòng info cho xưởng 1 line.
- (05/11 tối) Tab PB: chỉ 1 TEAM mỗi lần (CDI = cột Fitup/Hàn/Sơn theo TEAM.cd), nền SÁNG mặc định (nhớ riêng bdqcThemePB), chart theo TỪNG QC (.qcg, chartXuong): số dự án · số cấu kiện · khối lượng (tấn SX tổ QC đã NT, chia tỷ lệ) · đã nghiệm thu · còn lại (tấn Chưa QC của tổ). Bỏ chart theo line (user: "k cần SL của line").
- (05/11 tối) AH4: line:2 (user). Tác tử thiết kế vòng 2 → áp dụng: header HTML .lyxh cho mobile (tên xưởng + tóm tắt), cột có nhãn data-l trên mobile (5 cột đều), 2 cột đếm (dự án/CK) = số lớn không vẽ cột, cột SX màu trung tính --klsx, "Chờ NT" = sọc warn (không trùng hue với đã NT), header .qch sticky, tên cột khớp legend, tổ liệt kê tối đa 4 +N, 0 không tô màu.
- (05/11 tối) Tab PB bố cục cuối (user 'QC bên cạnh xưởng'): mỗi xưởng = lưới 2 cột .lyx — TRÁI: tên xưởng + PB/SX/NT, SVG nhà xưởng (chỉ line/tổ, VW=900), dòng L1/L2/L3; PHẢI (.lyR): bảng QC 1 dòng/QC (dự án · CK · SX · đã NT · chờ NT). ≤1000px xếp dọc.
- (05/11 tối) Sắp xếp lại: nhà xưởng cao bằng bảng QC (line 64px, chữ tổ 16px), bảng QC = <table.qct> 1 dòng/QC (dự án · CK · SX · đã NT · chờ NT với thanh ngang mini dưới số), tỷ lệ 45/55.
- (05/11 tối) Tab PB bản chốt (sếp muốn chart đứng): mỗi xưởng = header (tên · PB · SX · NT · L1/L2/L3) + nhà xưởng trái + lưới THẺ QC phải (.qcd: avatar, tên, tổ, 5 CỘT ĐỨNG .qcv: dự án · CK · SX · đã NT · chờ NT, 3 cột tấn chung thang trong xưởng). Khối sát nhau (gap 5–8px).
- (05/11 tối) Tab PB bản chốt theo user+sếp: mỗi QC = 1 DÒNG NGANG (.qrow) với 5 CỘT ĐỨNG (dự án · CK · SX · đã NT · chờ NT, 3 cột tấn chung thang trong xưởng); nhà xưởng SVG được kéo cao = cột QC sau render (preserveAspectRatio none, chỉ khi ≤1.6×). Đã chuẩn bị cột 3 "KH NT khách hàng / nội bộ" (.lyb.co3, đọc PB.KH_NT[xuong]={kh:[{ten,ngay,tan}],nb:[...]}) — chưa có dữ liệu nên chưa hiện.
- (05/11 tối) Sửa trùng class .qrow (đã có ở panel QC, display:flex) → dòng QC tab PB đổi tên .pqr; lưới 40/60; nhà xưởng SVG kéo cao bằng cột QC sau render.
- (05/11 tối) vb(): cột đứng cao theo % trong .vbt (max-height 100%, overflow hidden) → không tràn lên số ở mobile; mobile .pqr = flex 2 dòng (tên / 5 cột), header .qhd ẩn.
- (05/11 tối) Tab PB: cụm QC dồn SÁT nhà xưởng (lyb justify-content:start, nhà xưởng 360–520px, cột chart cố định 56–110px, không giãn theo màn rộng).
- (05/11 tối) Dồn chặt hơn: cột chart 52–78px, khe 2px, hàng QC ~60px.
- (06/11) User: kế hoạch PB chỉ đến cấp XƯỞNG → thẻ tổ bỏ "phân bổ ước", chỉ hiện THÁNG (SX t, CK, chờ NT, dự án theo tháng); header xưởng tab PB ghi rõ "Kế hoạch PB (KHSX) ↔ Thực hiện (SPM)"; thêm chọn tháng chốt `#pbThang` (PB_T, 12 tháng gần nhất, bcKy() đọc theo). Tab NĂM: chưa làm (user yêu cầu, chờ duyệt tháng).
- (06/11) User: "đã NT số lượng rất lớn" → tách: Đã NT = NT Fitup hàng SX TRONG KỲ (WorkDate ≥ 21/10) + ghi nhỏ "tồn cũ X t" (SX trước kỳ); Final DIM (tấn hàn ghi ACC) thành CỘT RIÊNG (team Kích thước, màu teal #0e7490). SX và Đã NT cùng khâu → so được.
- (06/11) Sheet KL tổ hàng ngày user gửi: 1vsNTmoV_4IEm1yHN59LMhnMCz_vpf29QOYZQQB9-nWA — tab DATA_GOC (gid 1344841053) + TỔNG HỢP TỔ / TỔ×THÁNG trả #VALUE!/rỗng qua gviz (IMPORTRANGE/QUERY chưa cấp quyền). Đọc được: KH_THANG (gid 1003: PB theo xưởng, 391 dự án), MD_PRJ_KH_PB (gid 1004: danh mục dự án). Cần link sheet GỐC của DATA_GOC hoặc dán tĩnh.
- (06/11) Nhà xưởng SVG luôn kéo cao = cột QC (bỏ giới hạn 1.6×); nếu QC ngắn hơn thì cột QC giãn đều (flex space-between) cho bằng nhà xưởng.
- (06/11) User: AH3 bỏ Bùi Anh Trưởng, Phạm Hoàng Long (chỉ Final DIM) → bảng QC tab PB chỉ hiện QC có NT Fitup trong tháng; Final DIM thuần không lên dòng riêng.
- (06/11) Tab PB: BẤM CỘT của QC (.vbc[data-pbq="xuong|qc|cot"]) → popup #pbPop (pbqPopup): danh sách dự án theo đúng chỉ số cột (pj/ck/sx/nt/cl/fd), mỗi dự án: tấn/CK + tổ; bấm ngoài / Esc đóng. Dữ liệu chi tiết lưu PBQ[xuong] (Q.pd theo dự án, toPJ theo tổ).
- (06/11) Sheet tổ 1vsNT…: export xlsx bị proxy chặn (403), chỉ gviz; DATA_GOC vẫn rỗng → chưa có AH1/sơ chế. Cần link file gốc của DATA_GOC hoặc dán tĩnh.
- (06/11) User: Đại Phát (Team Hàn) lên bảng Kích thước → bảng QC tab PB chỉ hiện QC THUỘC TEAM đang chọn (roster NGUOI theo mã SPM/tên).
- (06/11) User: AH4 thiếu Xuân Hòa (chỉ Final DIM) → QC có Fitup HOẶC Final DIM đều hiện, nhưng chỉ ở XƯỞNG ĐƯỢC GIAO (roster khu, kể cả kiêm); nhờ vậy Anh Trưởng không lên AH3.
- (06/11) User chốt: 'không kéo Trưởng/Phát/Long lên, chỉ đưa Hòa lên' → QC chỉ hiện ở XƯỞNG ĐƯỢC GIAO (roster khu, kể cả kiêm) và thuộc TEAM đang chọn; có Fitup hoặc Final DIM. (AH3 không có Trưởng; AH4 có Hòa.)
- 06/11/2026: Sản lượng PB — thêm md_to.js (sinh từ MASTERDATA 1 PKHSX, gid 944713689, bằng cong_cu_pc/md_to_trich.py): tháng ≤ T9/2026 sản lượng tổ (tấn SX/NT) lấy từ PKHSX, AH1 vẽ sơ chế (cắt CNC, cánh bụng, khoan/đột, chấn); T10+ dùng SPM. Chạy lại script khi PKHSX cập nhật thêm tháng.
- 06/11/2026: Chống cache — mọi trang (qc, ban_do_qc, kiem_tra_waiting, doc, app) nạp file dữ liệu .js qua bộ nạp inline `?v=` đổi mỗi 5 phút (Math.floor(Date.now()/3e5)); trước đây thẻ `<script src="qcdata.js">` không tham số nên trình duyệt/GitHub Pages giữ bản cũ, qc.html tự reload nhưng vẫn lấy bản cache. Không cần sửa tay `?v=` khi đổi phan_bo_qc.js/md_to.js nữa.
- 06/11/2026: Phân bổ dự án theo TỔ — pb_to.js (sinh bởi cong_cu_pc/pb_to_trich.py từ sheet "PHÂN BỔ DỰ ÁN THÁNG 11/2026 XƯỞNG AH3", id 1cTlLxIoPYKZu8T9gYmFV16pVgKQXm6Mxoq0CF5wOq-A; sheet riêng tư → xuất CSV rồi chạy script). Tab Sản lượng PB (team Kích thước): ô tổ ghi "SX / PB x t" + vạch % hoàn thành, tổ được PB mà chưa SX vẫn hiện (0 t), header "PB tổ T11: tổng · số dự án", thẻ tổ liệt kê dự án được phân bổ (ráp thô, lắp thử). Số trên sheet ghi (kg) nhưng là TẤN. Nhà thầu phụ "Toàn phát" không vẽ (không có mã SPM).
- 06/11/2026: Nguyễn Ngọc Tính thêm dòng kiêm AH4 (Final DIM) theo yêu cầu user → hiện ở AH4 tab PB.
- 06/11/2026 (user: "các dữ liệu phải link với nhau"): nối 3 nguồn theo MÃ DỰ ÁN — thẻ tổ = 1 bảng gộp (PB tổ sheet ↔ SX/CK/chờ NT SPM ↔ KHSX còn), chip "PB tổ T11 ▾" ở tiêu đề xưởng bấm ra popup đối chiếu toàn xưởng theo dự án (% SX/PB, tổ, KHSX). Sheet PB tổ đọc TRỰC TIẾP mỗi 5 phút qua PB.PB_SHEETS (phan_bo_qc.js) nếu sheet chia sẻ "bất kỳ ai có liên kết" (hiện sheet AH3 còn riêng tư → dùng bản tĩnh pb_to.js). Bộ trích JS pbTuBang = quy tắc của cong_cu_pc/pb_to_trich.py (đã đối chiếu khớp).
- 08/11/2026: Đối chiếu KHSX ↔ MASTERDATA 1 PKHSX theo dự án × xưởng: 05.Fitup ≈ "TKL ráp hoàn thiện xong", 06.Welding ≈ "TKL hàn hoàn thiện xong" (khớp 100% với dự án làm trọn trong 10/2025–9/2026, vd 10625-036 AH3 1.639/1.319 t; 10625-106; 11625-063). Lệch khi dự án còn chạy sau T9/2026 (KHSX là lũy kế đến nay) hoặc bắt đầu trước 10/2025. SỬA LỖI: tab PB trước đây cộng 05.Fitup+04.EndPlateFitup+05.Completed+08.TrialFit (cùng tấn đi qua → gấp ~2); nay mỗi khâu 1 stage (05.Fitup / 06.Welding / 10.Painting). AH3 T9: 3.933 → 1.906 t.
- 12/11/2026 (user: áp dụng obsidian-skills): cài 7 skill Obsidian vào .claude/skills/obsidian/ (MIT, NGUON.txt). Thêm cong_cu_pc/obsidian_dump.js (gom qcdata+phan_bo_qc+pb_to+md_to → data.json) và cong_cu_pc/obsidian_xuat.py (data.json + KHSX csv → vault Obsidian: ghi chú Dự án/Xưởng/Tổ/QC có properties + wikilink, 3 file .base, canvas mỗi xưởng). Vault sinh ra KHÔNG commit (có tên nhân sự) — gửi zip cho user. Cùng quy tắc số với ban_do_qc.html (21→20, Final DIM = ACC).
- 12/11/2026 (user duyệt: "thêm chức năng ở tab khác để đánh giá", "mục tiêu phải đẹp", "làm ở tab phụ"): ban_do_qc.html thêm tab phụ **Mô phỏng** (data-tab="mp", #mpView, hàm veMP/mpBuild/mpStep/mpDraw): canvas động toàn nhà máy — khung xưởng theo mặt bằng PB.KHU (khung chật tự kéo cao), bong bóng = tổ (bán kính ~ √tấn SX tháng, khâu của team đang chọn, mô phỏng lực nhẹ), dải QC ở đáy xưởng (chữ cái tên), hạt vàng chảy tổ→QC theo tấn đã NT, viền cam nhấp nháy = chờ NT; chọn tháng (#mpThang, dùng PB_T), nút Tạm dừng / Sắp lại, tôn trọng prefers-reduced-motion (vẽ tĩnh), hover tooltip, bấm tổ → thẻ tổ (theTo), bấm QC → thẻ QC. Không đụng tab 3D / Sản lượng PB. Test t_all: 20/21 — FAIL "AH9 Cao tốc VIN khớp KHSX" có từ trước (SPM 12/11 mới vs khsx.csv chụp cũ), không do thay đổi này.
- 12/11/2026 (user: "thêm chart nữa"): tab Mô phỏng thêm 4 biểu đồ SVG nội tuyến dưới canvas (hàm mpCharts): cột nhóm SX/NT/chờ NT theo xưởng; đường lũy kế theo ngày SX (nét liền) vs NT (nét đứt, theo ngày QC); Top 8 tổ theo SX (bấm mở thẻ tổ, data-mpto); Top 8 QC nghiệm thu. Nhãn giá trị trực tiếp, chuỗi phân biệt bằng kiểu nét, không chỉ dựa màu.
- 12/11/2026 (user: "k thấy chuyển động"): máy user bật Windows "giảm chuyển động" → tab Mô phỏng trước đây vẽ tĩnh và ẩn nút. Nay: vẫn tôn trọng cài đặt (mở ở trạng thái Tạm dừng, có dòng cảnh báo cam) nhưng bấm "Chạy" là chạy. Thêm trôi liên tục cho bong bóng (lên xuống ±10px chu kỳ ~5s, ngang ±12% khung chu kỳ ~8s, pha ngẫu nhiên từng tổ) để có cảm giác không gian; lò xo kéo về line mạnh hơn.
- 12/11/2026 (user: "giống bộ não chuyển động"): tab Mô phỏng thêm chế độ **Mạng lưới** (mặc định; nút chuyển "Mạng lưới / Mặt bằng", lưu ls bdqcMpMode) — đồ thị lực kiểu Graph view Obsidian: nút xưởng (đỏ thương hiệu), tổ (màu khâu, to theo tấn), QC (xanh FD), dự án (vàng, top 3 mỗi tổ ≥ 2 t); cạnh tổ–xưởng, tổ–QC (tấn NT, có hạt chảy), tổ–dự án. Lực đẩy Coulomb O(n²) (~90 nút), lò xo theo cạnh, hút tâm, rung Brown để luôn chuyển động; kéo thả nút (mousedown/move/up), rê sáng hàng xóm, bấm: tổ → thẻ tổ, QC → thẻ QC, dự án → thẻ dự án (mpPjCard), xưởng → về tab 3D chọn xưởng. QC chỉ có Final DIM (không nối tổ) được neo vào xưởng. Hàm: mpNetBuild/mpNetStep/mpNetDraw.
- 12/11/2026 (user: "thêm chức năng, thông số nhảy liên tục ở bảng dưới, phát triển để đạt kết quả", "k thấy chuyển động", "dự án đang hoạt động trạng thái QC đang kiểm tra", "kiểu dòng chạy"): tab Mô phỏng —
  (1) Bảng điện tử (#mpLive, mpLiveInit/mpLiveTick/mpCount): 6 thẻ số đếm lên (SX, NT, chờ NT, NT/SX, tổ có việc, QC đang NT), tự chiếu Toàn nhà máy → từng xưởng 5 s/lượt (nút Dừng chiếu), băng chữ chạy (ticker) tổ/QC; (2) khối Về đích (mpGoal): KHSX còn (ráp/hàn theo team) ÷ ngày LV còn lại (bỏ CN) = tốc độ CẦN so với tốc độ ĐANG (SX ÷ ngày đã qua) → Đang đạt nhịp / Cần tăng x% / Nguy cơ trễ; (3) mô phỏng KHÔNG tự tạm dừng khi máy bật giảm chuyển động nữa (chỉ cảnh báo); mạng lưới trôi liên tục (pha riêng từng nút, xưởng xoay chậm quanh tâm); (4) dự án đang hoạt động: SX ≥ 2 t (top 4/tổ) hoặc chờ QC ≥ 5 t; trạng thái "QC đang kiểm tra" = tồn Chưa QC: viền cam nhấp nháy, cạnh đứt cam từ tổ, tooltip/thẻ ghi tấn & CK chờ; (5) nét đứt TRÔI dọc cạnh tổ→QC/dự án (lineDashOffset theo thời gian, tốc độ theo tấn) ở cả 2 chế độ.
- 12/11/2026 (user gửi ảnh tham khảo "trung tâm điều hành": "chuyển động và rất nhiều tính năng"): tab Mô phỏng dựng lại bố cục command center (.mpcc, hàm mpPanels): dải KPI đầu (SX/NT/chờ/tổ/QC/rủi ro), cột trái 01 Phát hiện (8 mục đếm: tổ chờ QC, tổ chờ >20 t, xưởng nguy cơ trễ, cần tăng nhịp, dự án chờ >30 t, QC >1.000 t, tổ không SX còn chờ, dự án ngoài sheet PB), giữa = mạng lưới (nhãn góc 01, ô gọi "n tổ · x t đang chờ QC"), cột phải = đồng hồ chạy từng giây + trạng thái nguồn (SPM/KHSX/PB tổ/dòng/kỳ) + đồng hồ đo Rủi ro (0–100 = 40% tỷ lệ chờ NT/SX + 40% thiếu nhịp + 20% số xưởng trễ), dòng lệnh gõ chữ (typing), bảng điện tử (giữ), lưới 02–09: QC đang kiểm tra (dự án chờ), Lưới tổ (ô vuông xanh/cam/đỏ, bấm mở tổ), Lịch SX (heatmap ngày trong kỳ), Nhịp 14 ngày (cột SX/NT), Việc cần làm (checklist tự sinh, tick lưu localStorage bdqcMpTodo), Báo cáo tự sinh (monospace), QC dẫn đầu, Về đích; 4 biểu đồ cũ giữ dưới cùng. Màu trạng thái qua biến --ccok/--ccw/--ccbad theo theme (đạt tương phản sáng/tối). Dọn interval đồng hồ/typing khi rời tab.
- 12/11/2026 (user gửi ảnh "dải ngân hà" obsidian-skills): chế độ Mạng lưới thêm: SAO = cấu kiện (mỗi dòng SPM trong kỳ → q sao, tối đa 12/dòng, tổng ≤ 6.000; trắng-xanh = đã NT, xanh mờ = SX chưa NT, cam = chờ NT) tụ quanh tổ, lấp lánh; lưới toạ độ + vòng đồng tâm mờ; BẤM một nút = đang chọn (MP.sel): tia kéo dài qua hàng xóm, vòng ngắm nét đứt, chữ thập, hộp thông tin monospace "ĐANG CHỌN", bấm nền để bỏ chọn; dòng trạng thái góc dưới trái (tổ :: … · đang chạy/tạm dừng) và đếm NÚT · LIÊN KẾT · CẤU KIỆN góc dưới phải. Thêm ô 10 Radar chờ NT (xưởng theo góc, bán kính = chờ NT, kim quét CSS conic-gradient) và 11 Phủ nghiệm thu (ma trận xưởng × Ráp/Hàn/Sơn/Final, tấn đã NT trong kỳ).
- 12/11/2026 (user gửi ảnh "pha lê / SECOND BRAIN", "nghiên cứu thiết kế giúp tôi"): tab Mô phỏng thêm chế độ **Tinh thể** (data-mpmode="gem"; GEM/mpGemInit/mpGemStep/mpGemDraw/mpGemPick/mpGemPanels): khối đa diện 3D (đỉnh + 3 vòng 6 đỉnh + đáy) quay chậm, nghiêng nhẹ, mặt trước bán trong suốt; mạng tổ–QC–dự án đặt trong khối (tọa độ 3D, cụm theo xưởng), hạt vàng chảy trên cạnh NT; 5 xưởng = vệ tinh đa giác nhỏ quay trên quỹ đạo elip, đánh số 01–05, bấm vệ tinh hoặc danh sách để chọn (cụm xưởng khác mờ đi), tự đổi xưởng 6 s; chữ to "NHÀ MÁY AN HẠ // 5 XƯỞNG, CHỌN MỘT" + 6 số lớn + dòng lệnh "> chọn xưởng AHx"; chú thích "01 / 05 AHx · SX · NT · chờ · tổ · QC" + chữ lớn trạng thái (ĐẠT NHỊP / TĂNG NHỊP / NGUY CƠ TRỄ / HẾT HÀNG); dưới: // Các xưởng + Tổ dẫn đầu (xếp hạng có thanh), // Nhật ký nghiệm thu (8 ngày gần nhất), // Hoạt động sản xuất (cột theo ngày), 5 thẻ bước làm; sau đó vẫn là bảng điện tử + lưới 02–11 + biểu đồ. Màu nhấn đỏ thương hiệu (không tím).
- 13/11/2026 (user: "ghi nhận hoàn thành / còn tồn so với phân bổ", "muốn cả từng tổ vì QC phụ trách theo tổ", "xưởng chưa có sẽ bổ sung link sau nhưng phải có format"): tab Sản lượng PB (team Kích thước) — hàm pbSoSanh(xw,K): so từng dòng PB (tổ × dự án, sheet PB tổ) với tấn ráp tháng của CHÍNH tổ đó/dự án đó (SPM r[7], ngày SX trong kỳ): Hoàn thành = min(SX,PB), Còn lại = PB−SX, Vượt PB, Ngoài PB (SX không có trong sheet), Thầu phụ (tổ không có mã SPM, không theo dõi). Hiển thị: bảng tổng mọi xưởng đầu tab (pbBangTong; xưởng chưa có sheet ghi "chưa có sheet"), dải tiến độ dưới tiêu đề mỗi xưởng (pbDai), bảng THEO TỔ kèm QC phụ trách (pbBangTo; QC lấy PHU_TRACH nếu khai, không thì QC ký NT nhiều nhất của tổ trong kỳ; bấm dòng mở thẻ tổ). AH3 T11: PB 1.353 t (không kể thầu phụ 142 t), hoàn thành 656 t = 48%, còn 697, vượt 285, ngoài PB 410. Mẫu cho xưởng khác: mau/PB_TO_MAU.csv + mau/HUONG_DAN_PB_TO.md (đã chạy thử qua pb_to_trich.py).
- 13/11/2026 (user: "thiết kế trên cái bảng này để nhìn tổng quan nhất"): bảng QC (cột đứng) của xưởng có sheet PB tổ thêm 3 cột xanh ngay sau Dự án/Cấu kiện: Phân bổ T (ô rỗng viền xanh) · Hoàn thành PB (xanh đặc, ghi % PB) · Còn lại PB (sọc cam) — = PB/hoàn thành/còn lại của các TỔ QC đó nghiệm thu, chia theo tỷ lệ tấn QC đã NT trên từng tổ (cùng cách chia cột SX); bấm 3 cột này mở popup đối chiếu PB ↔ SPM ↔ KHSX. Bảng "Theo tổ" chuyển thành thu gọn mặc định (bấm để mở). Xưởng chưa có sheet: bảng QC giữ 6 cột cũ.
- 13/11/2026 (user: "click vào xưởng AH3 → drill down ra kế hoạch phân bổ của xưởng, các dự án, kết quả hoàn thành"): tab Sản lượng PB — tên xưởng có sheet PB tổ thành nút (gạch chân vàng, ▸/▾, data-pbdd, trạng thái PBDD[xw]); bấm mở bảng pbBangDA: mỗi dự án 1 dòng (Tổ được giao · Phân bổ · Hoàn thành · Còn lại · Vượt PB · KHSX còn · Kết quả % + Xong/Đang làm/Chưa làm; ghi chú lắp thử, "sheet ghi còn lại", thầu phụ, "Đã xong"), bấm dòng dự án mở dòng con từng tổ (bấm tổ mở thẻ tổ), dòng Cộng. Xưởng chưa có sheet: tên xưởng không bấm được.
- 13/11/2026 (user: "xây dựng sẵn để import link vào là được"): tab Sản lượng PB — bảng tổng đầu tab có Ô DÁN LINK cho từng xưởng (pbONoi/pbNoi): xưởng chưa có sheet hiện ô nhập + nút "Nối link"; xưởng đã có có "đổi link" / "Gỡ". Trang tách id + gid từ link, đọc thử qua gviz, báo lỗi rõ (link sai dạng / sheet chưa chia sẻ công khai / thiếu "THÁNG mm/yyyy" / không có dòng dự án), thành công thì nạp ngay (tên xưởng thành nút drill-down, hiện Hoàn thành/Còn lại), lưu localStorage 'bdqcPbSheets' (CHỈ MÁY ĐÓ) và in dòng cấu hình để thêm vào phan_bo_qc.js → PB_SHEETS cho mọi máy. Khi mở trang, link trong localStorage được gộp vào PB.PB_SHEETS và đọc lại mỗi 5 phút. Đã test bằng sheet giả lập (công khai / riêng tư / link sai).
- 13/11/2026 (user gửi link AH4; "hãy đưa về LINK CHUNG của mình để kiểm soát"):
  (1) AH4 = sheet "AH4 - BAN HÀNH GIA CÔNG" (1D35_CAD57…, gid 2103915313, ~9.000 cấu kiện, công khai) — KHÁC mẫu PB tháng. Thêm bộ đọc pbBHDoc/pbBHThang: việc của tháng = cấu kiện đã ban hành (ngày cạnh cột "Tên Gọi" ≤ cuối kỳ) mà ráp xong trong kỳ (ngày cạnh "Fitup Workshop") hoặc chưa ráp; tổ = Fitup Workshop (TOnRHAH4 → TOnRH) nếu đã ráp, không thì Plan Workshop (RHTn → TOnRH; "RHT1+5" chia theo tỷ lệ 2 tổ đã ráp trong kỳ); kg → tấn. Hoàn thành vẫn tính từ SPM. AH4 T11: PB 1.180 t, hoàn thành 482 t (41%), còn 698 t — khớp SX SPM AH4 482 t. Ý NGHĨA CÁC CỘT NGÀY KHÔNG CÓ TIÊU ĐỀ là suy đoán → UNKNOWN — NEED USER CONFIRMATION.
  (2) Sửa lỗi: sheet PB chỉ được đọc ở chu kỳ 5 phút, không đọc lúc mở trang → thêm đọc ngay (setTimeout 400 ms).
  (3) LINK CHUNG: tạo Google Sheet trong Drive user "QC An Hạ — LINK CHUNG PHÂN BỔ XƯỞNG (danh mục)" id 1mD6Y3kalSDp7uXLHmRQ8ybkOGIEN_ruE7atPm1920BQ (cột A xưởng, B link). phan_bo_qc.js: PB_DANHMUC; trang đọc danh mục trước (pbDanhMuc) mỗi 5 phút rồi gộp vào PB_SHEETS (link dán tay trên máy ưu tiên hơn; PB_SHEETS trong file là dự phòng). Bảng tổng hiện trạng thái "Link chung: đã đọc n xưởng lúc hh:mm / chưa chia sẻ". File danh mục HIỆN RIÊNG TƯ — user cần chia sẻ "Bất kỳ ai có liên kết: Người xem" thì mới có hiệu lực; chưa thì trang dùng PB_SHEETS (AH3, AH4).
- 14/11/2026 (user: "thêm tính năng harness"): dựng HARNESS cho Claude Code trên repo — kiem_tra/harness.sh (cú pháp + dữ liệu + bảo vệ + ui_audit mọi trang và 2 tab của ban_do_qc; --nhanh / --trang), kiem_tra/kiem_cu_phap.js, kiem_tra/kiem_du_lieu.js; ui_audit.js thêm UA_BASE/UA_PRE/UA_WAIT + mã thoát; hook .claude/hooks (SessionStart mo_phien.sh, PreToolUse chan_qcdata.py, PostToolUse kiem_sau_sua.py) đăng ký trong .claude/settings.json; lệnh /kiem-tra. Đã thử 12 ca hook (chặn đúng / cho đúng) và harness đầy đủ: DAT HET. Hook đã chặn thật 2 lần trong phiên (1 lần chặn nhầm vì chữ tài liệu trong heredoc → đã siết theo từng dòng lệnh). Chi tiết: CLAUDE.md mục 4D.
- 14/11/2026 (user: "gom tất cả link luôn để kiểm soát"): file link chung đổi tên "QC An Hạ — LINK CHUNG (tất cả nguồn dữ liệu & trang web)", thêm tab TAT CA LINK (33 dòng: KHSX, MASTERDATA, SPM, PB AH3/AH4, NCR, Quản lý dự án, registry Doc Control + 9 file DATA dự án, 3 web app, nhân sự, sheet khối lượng tổ, 8 trang GitHub Pages; chủ sở hữu + quyền chia sẻ thật đọc từ Drive 14/11; tô đỏ RỦI RO / vàng CẦN). Tab cũ đổi tên PHAN BO XUONG (gid 73111327) → phan_bo_qc.js PB_DANHMUC.gid sửa từ 0 sang 73111327. PHÁT HIỆN: sheet AH4 xoá tab gid 2103915313, dữ liệu chuyển sang tab "DỮ LIỆU CHI TIẾT" gid 2143844597 → đã sửa phan_bo_qc.js + link chung; trang nay hiện lỗi đỏ trong bảng tổng khi một link không đọc được / sai mẫu (PB_ERR). Harness thêm 3b kiem_link.js (link trong mã ⊆ kiem_tra/link_chung.csv) và 3c kiem_nguon.js (mở thật sheet nguồn, bắt sai tab). Rủi ro bảo mật còn mở: 3 file DATA Doc Control "ai có link cũng SỬA được" (10725-008, CHECKLIST_BISON, VIOLA-STRUCTURAL) — chưa đổi, chờ user; WOLF SUMMIT riêng tư nên Doc Control không đọc được.
- 14/11/2026 (user: "dữ liệu cập nhật báo cáo liên tục"): LỖI TÌM THẤY — qc.html chỉ tự tải lại 1 LẦN mỗi phiên trình duyệt (sessionStorage qc_rl='1'), từ bản SPM thứ hai trở đi không cập nhật; ban_do_qc.html chỉ hiện dòng nhắc "có SPM mới", không tự tải, và nhịp đọc sheet có lúc 10 phút. SỬA: qc.html tải lại MỖI lần có phiên bản mới (chặn lặp bằng chữ ký đã tải, thử bằng đồng hồ giả: đổi 2 lần → tải 2 lần, không lặp); ban_do_qc.html nhịp 1 phút (sheet 5 phút, SPM 2 phút), có SPM mới → tự tải lại khi không đang gõ/mở hộp thoại, giữ tab + tháng + vị trí cuộn (sessionStorage bdqcSau); ô trạng thái góc dưới phải "Tự cập nhật · SPM · sheet đọc lúc · lần sau m:ss · [Làm mới]". Harness đầy đủ DAT HET.
- 14/11/2026 (user gửi file "XƯỞNG AH3 - BẢNG LƯƠNG XƯỞNG"; "lấy sheet ghi nhận sản lượng báo cáo"): thêm `pb_gn.js` = bản chụp tab GhiNhan_SL_BaoCao CHỈ cột A–E + I (tổ, công đoạn, KL xưởng giao, KL đã làm, tháng) 10/2025→11/2026; KHÔNG lấy cột F–H (lương), file gốc riêng tư giữ nguyên. ban_do_qc tab Sản lượng PB: bảng "Xưởng tự ghi nhận sản lượng" (pbGhiNhan) theo tháng chọn — giao / đã làm / còn lại / % + cột SX theo SPM cùng kỳ. Tổ hàn 1 = TO1HA (user xác nhận 14/11); SPM ghi tổ này dưới mã HH từ 02/2026 nên cột SPM cộng TO1HA + HH. Tháng xưởng ghi nhận = tháng DƯƠNG LỊCH (đối chiếu T11 khớp từng tổ) → cột SPM của bảng này tính tháng dương lịch, không theo kỳ 21→20. Thành phẩm AH3/AH2 (xưởng AH7) T11 khớp chéo (997≈AH2.TO1TP 998, 1.244≈AH3.TO1TP 1.246) nhưng T10 khớp thẳng → chưa đổi, hỏi user. Đơn vị KL: UNKNOWN — NEED USER CONFIRMATION. Cập nhật số mới: chép lại cột A–E,I vào pb_gn.js (chưa có đọc trực tiếp). Link chung TAT CA LINK thêm dòng 34. harness kiem_du_lieu kiểm pb_gn.js. DAT HET.
- 14/11/2026 (user: "tiếp tục"): tạo sheet TRUNG GIAN trong Drive user "QC An Hạ — SL XƯỞNG AH3 GHI NHẬN (chỉ khối lượng, không lương)" id 13yYS6Rk9Me8VHxlKXTzOc7pBqwSvDdtrXImsEeK7bMI: A1:F1 tiêu đề, A2 =ARRAYFORMULA(TO_TEXT(IMPORTRANGE(file lương,"GhiNhan_SL_BaoCao!A3:E3000"))), F2 tương tự cột I. Hiện #REF! — CHỜ user bấm "Cho phép truy cập" + chia sẻ "Bất kỳ ai có link: Xem". phan_bo_qc.js PB_GN_SHEET; ban_do_qc pbGnTai() đọc mỗi 5 phút (cùng pbLamMoi), parse số kiểu VN, tổ lạ tự thêm dòng; lỗi/chưa chia sẻ → giữ bản chụp pb_gn.js. kiem_nguon kiểm sheet này (riêng tư = CẢNH BÁO). link_chung.csv + TAT CA LINK dòng 35.
- 14/11/2026 (user: "k hiện dự án" — sheet ghi nhận không có dự án): user ĐÃ bấm Cho phép truy cập (tab gid 0 có số). Thêm tab "DU AN" (gid 11) vào sheet trung gian: A2 tháng này / A101 tháng trước, B = IMPORTRANGE cột M:R tab "MM.YYYY QUẢN TRỊ SẢN XUẤT" (có thử thêm tên có dấu cách đầu như " 01.2026 …"); KHÔNG lấy cột chi phí / lương khoán (T trở đi). pb_gn.js thêm DA (bản chụp T10, T11: khối Ráp hoàn thiện + Ráp thô theo dự án). ban_do_qc: bảng "Theo dự án — xưởng AH3 tự ghi nhận" (pbGnDuAn) + cột SPM Fitup AH3 cùng tháng dương lịch — T11 khớp đúng ráp hoàn thiện từng dự án (576, 45, 99, 105, 25, 24, 22). SỬA LỖI pbGnSo: sheet trung gian (locale en) trả "1,364" = nghìn (bản trước đọc thành 1,364); nay nhận cả 2 kiểu + số âm "(72)". Sheet trung gian CHƯA chia sẻ công khai → trang vẫn dùng bản chụp.
- 14/11/2026 (user gửi link xưởng AH6 "họ làm từng sheet, giải pháp gì lấy dữ liệu tự động"): file AH6 là .xlsx up lên Drive (KẾ HOẠCH GIA CÔNG XƯỞNG AH6-KCC, chủ vuongpm, user chỉ xem) — gviz/IMPORTRANGE KHÔNG đọc được .xlsx. Giải pháp: Apps Script `cong_cu_pc/ah6_xlsx_sang_pb.gs` (chạy trong tài khoản user, trigger 30 phút, chỉ chạy khi file xưởng đổi) chuyển .xlsx → Google Sheet tạm → lấy tab THÁNG HIỆN TẠI → ghi theo MẪU PB (tổ RÁP HT1–3, kg→tấn, chữ số kiểu VN) vào sheet ĐÍCH "QC An Hạ — PB AH6" id 16HLvP_jiTy7cH33NgYFW8B_7mvxJ0yNsyKZ__eu1rI4 gid 0 → xoá file tạm. CHƯA cài (user phải dán script + bật Drive API + chạy caiDat). Đã ghi tay T11 vào sheet đích; pb_to.js thêm AH6 T10 + T11 (pb_to_trich.py từ CSV tự dựng): T11 381 t / 8 dự án. Bỏ: tổ HÀN HT1, VISUAL (không phải khâu ráp), dòng không có mã 5-3 (DỰ ÁN NỘI BỘ 20 t, NHÀ TẠM ANH DŨNG 1,5 t, TCTN.DNS.26.004 T10 27 t). File xưởng: dòng TOTAL RÁP HT3 T11 = 130.813 kg thiếu dòng Viola ducting 15.249 kg (cộng tay = 146.062). Link chung: PHAN BO XUONG dòng AH6 + TAT CA LINK dòng 36, 37; phan_bo_qc.js PB_SHEETS.AH6.
- 14/11/2026 (user: "gom về 1 link chung"; giao Claude chọn cách): GOM VỀ LINK CHUNG 1mD6Y3kalSDp7uXLHmRQ8ybkOGIEN_ruE7atPm1920BQ — thêm tab WEB AH3 THEO TO (gid 2001), WEB AH3 THEO DU AN (2002) (IMPORTRANGE như sheet trung gian cũ → CẦN user bấm Cho phép truy cập 1 lần trong link chung), WEB AH6 PHAN BO (2003, đã điền T11; Apps Script ah6_xlsx_sang_pb.gs nay ghi vào đây, PHIEN_BAN 14/11 ah6-linkchung). PHAN BO XUONG dòng AH6 → gid 2003. phan_bo_qc.js PB_GN_SHEET + PB_SHEETS.AH6 → link chung. CHE trong TAT CA LINK để chia sẻ công khai: 20 email → "nội bộ daidung.vn", 1 gmail, tên người; link 3 file DATA mở quyền SỬA (dòng 12, 13, 18) + link file lương AH3 → "(ẨN …)". Sự cố trong lúc làm: ghi A28:J41 có dòng null bị bỏ → đè dòng 26–29 (trang web), ĐÃ khôi phục từ bản đọc trước đó, đối chiếu lại đủ 37 dòng. kiem_tra/link_chung.csv (repo công khai) trước đó chứa 3 link file mở quyền SỬA → đã thay bằng "(ẩn …)". 2 file trung gian cũ (13yYS…, 16HLv…) không còn dùng — để lại, user tự xoá nếu muốn. CHỜ user: bấm Cho phép truy cập ở tab WEB AH3 THEO TO + chia sẻ link chung "Bất kỳ ai có link: Xem" + cài Apps Script AH6.
- 14/11/2026 (user: "đã khớp chưa, đã trực quan chưa" → "cần thể hiện số liệu trực quan"): ĐỐI CHIẾU AH4 kỳ 21/10–20/11 — sheet ban hành ghi đã ráp 521,8 t vs SPM 545,9 t (lệch 4,4%); theo tổ: TO1RH khớp, TO2RH +16, TO3RH +7, TO4RH −12, TO5RH +12. SỬA ban_do_qc tab Sản lượng PB: bảng "Theo tổ" MỞ SẴN, thêm thanh bullet (độ dài = PB của tổ, xanh = hoàn thành, xám = còn lại, vàng = vượt, vạch đứng = xưởng ghi đã ráp) + "% · Xong/Đang làm/Chậm"; xưởng dạng ban hành gia công (AH4) có 3 cột SX theo SPM / Xưởng ghi đã ráp / Lệch (quá 5 t → đỏ "cần soát") — pbBHThang trả thêm doneT, pbSoSanh thêm t.sxT, t.xg. Ô tổ trên mặt bằng: "TOxRH · NN%" + "làm / PB t · còn x" + thanh 7px đỏ/vàng/xanh theo mức đạt. CHƯA làm: ẩn số 0 ở dòng QC không thuộc khâu ráp; cột Hoàn thành PB = SX T11 với AH4 (trùng do cách tính PB từ sheet ban hành).
- 14/11/2026 (user: "chưa hiểu số liệu này… nên lấy dự án phân bổ, cấu kiện phân bổ, số tấn phân bổ"): dòng QC ở xưởng CÓ sheet PB — 3 cột đầu đổi thành "Dự án phân bổ / Cấu kiện phân bổ / Tấn phân bổ T.." (trước là dự án, cấu kiện QC đã NT). Dự án PB = hợp các dự án phân bổ cho các tổ QC có ký NT; Cấu kiện PB, Tấn PB = của các tổ đó chia theo tỷ lệ QC ký. Cấu kiện PB chỉ có ở sheet dạng ban hành gia công (AH4 — pbBHThang đếm thêm ck theo tổ); AH3, AH6 (mẫu PB tháng) hiện "—". Xưởng chưa có sheet PB giữ nguyên cột cũ.
- 14/11/2026 (user: 2 số 560 / 267 gây rối → "làm"): dòng QC xưởng có sheet PB — gộp "Hoàn thành PB" + "Tấn phân bổ" thành 1 ô "Đã làm / Phân bổ T.. (t)" (vd 267 / 560 · 48% phân bổ, cột khung = phân bổ, tô xanh = đã làm); BỎ cột "SX T.." khi mọi QC của xưởng có SX = Hoàn thành PB (AH4 — biến SXK), xưởng khác (AH3, AH6) vẫn giữ; QC không có tổ ráp được phân bổ (tổ hàn) hiện "—" thay số 0.
- 14/11/2026 (user: "muốn chức năng chọn tổ gia công cho QC — trực tiếp trên web"): ban_do_qc tab Sản lượng PB — mỗi dòng QC có nút "Chọn tổ" → hộp tích các tổ của xưởng → Lưu. KHO: dùng chung kho "Phân công QC" sẵn có của qc.html tab 08 (Web App `QC_ASSIGN_API` trong apiurl.js — nay ban_do_qc cũng nạp apiurl.js; trường `to` = ["AH4.TO2RH",…] theo mã QC; lưu cần MÃ BẢO VỆ, nhớ trong sessionStorage asgKey như qc.html). Chỉ sửa trường `to` của 1 QC (phần tổ của xưởng đang mở), đọc lại kho ngay trước khi ghi, giữ nguyên người khác; QC chưa có trong kho → thêm với email RỖNG. Không nối được / sai mã / không nhập mã → giữ trên máy (localStorage bdqcQcTo), báo rõ. Hàm: QCTO, qctoCua, qctoMap, qctoTai, qctoMo, qctoLuu, qctoDong. DÙNG: tổ đã giao → PB / đã làm / còn lại / chờ NT của tổ tính cho QC được giao (nhiều QC thì chia đều); QC đã được giao tổ chỉ tính tổ được giao; tổ chưa giao ai → chia theo chữ ký NT cho QC chưa được giao; QC được giao mà chưa ký NT vẫn lên dòng; bảng Theo tổ cột "QC phụ trách" lấy theo giao. Thử bằng kho giả lập: lưu đúng mã → kho nhận, người khác giữ nguyên; sai mã → báo lỗi, giữ trên máy. CHƯA thử với Web App thật (từ đây không gọi được script.google.com). RỦI RO: trường `to` cũng là phạm vi mail nhắc tồn waiting hằng ngày của hệ phân công → chọn tổ ở đây đổi luôn phạm vi mail của QC đó (UNKNOWN: script mail xử lý người có email rỗng thế nào — mã Web App không nằm trong repo).
- 14/11/2026 (user: "không thấy số lượng cấu kiện"): xưởng mà sheet PB không ghi số cấu kiện (AH3, AH6) — cột dòng QC đổi tên "Cấu kiện đã làm (SPM)" và hiện số cấu kiện các tổ đã ráp trong kỳ theo SPM (qcdata r[10], chia theo cùng tỷ lệ) thay cho "—"; AH4 giữ "Cấu kiện phân bổ". Bảng Theo tổ thêm cột cấu kiện (AH4: phân bổ + dòng nhỏ "đã làm n"; xưởng khác: đã làm theo SPM). Mã bảo vệ phân công: mã cũ từng ghi cứng trong qc.html trước 11/10 vẫn nằm trong lịch sử git công khai — đã báo user nên đổi.
- 14/11/2026 (user: "khi mở lên chức năng ẩn trước, muốn bấm vào xưởng mới drill down"): tab Sản lượng PB — bảng "Hoàn thành so với phân bổ": tên xưởng là nút mở / đóng (PBDD["T|"+xưởng], dùng lại handler data-pbdd); mở ra ngay dưới dòng: Kế hoạch theo dự án (pbBangDA) + Theo tổ (pbBangTo) + riêng AH3 thêm 2 bảng xưởng tự ghi nhận (pbGhiNhan — KHÔNG còn hiện sẵn ở đầu tab). Khối từng xưởng phía dưới: bảng Theo tổ chỉ hiện khi bấm tên xưởng (cùng lúc với bảng dự án). Sheet chưa chia sẻ (Failed to fetch / trang đăng nhập) → dòng ghi chú xám "Sheet AHx chưa chia sẻ công khai — đang dùng số đã lưu" thay cho báo lỗi đỏ; lỗi thật (sai tab / sai mẫu) vẫn đỏ.
- 14/11/2026 (user nhắc lại "không thấy số lượng cấu kiện" + "nên hiển thị drill down để người xem biết"): bảng tổng "Hoàn thành so với phân bổ" thêm cột Cấu kiện (AH4: số phân bổ + "đã làm n"; xưởng khác: đã làm theo SPM) và dòng Cộng; mỗi xưởng có NÚT "▸ Xem chi tiết / ▾ Thu gọn" (class pbxc, cùng data-pbdd) + dòng gợi ý dưới tiêu đề; bảng Kế hoạch theo dự án thêm cột cấu kiện (dòng dự án, dòng tổ, dòng Cộng). pbSoSanh thêm ckL theo (tổ|dự án), o.ckPB, o.ckL.
- 17/11/2026 (user gửi link "NHẬP BÁO CÁO - AH1" id 1iUFmRZTK5EjAXhYlRrdp0MrLkGnKC5HMkvUj1ulkvmo, chủ hainv4, chia sẻ trong miền daidung.vn): AH1 = xưởng SƠ CHẾ (cắt CNC, khoan), KHÔNG có trong SPM. Cấu trúc: "1-CHI TIẾT AH1" (162k dòng ban hành chi tiết: DA, DVGC = xưởng nhận, SL, DATE cột R — dòng cũ là CHỮ "9/27/2025", dòng mới là ngày thật, TOTAL WEIGH cột Y kg); "3.Bảng Tổng Hợp" (nhập tay CODE V, SL M, ngày N, người Y; còn lại XLOOKUP từ 1-CHI TIẾT; KL P = Q×M kg); "5-Past Sắn Lượng" = công thức soi "3.Bảng Tổng Hợp" (có ~120 dòng #REF! trong file gốc tháng 10–11). LINK CHUNG thêm tab WEB AH1 DA CAT (gid 2006 = QUERY(IMPORTRANGE BTH A4:P30000) theo năm, tháng0, xưởng nhận, công trình, máy → kg, số tấm, số dòng, từ 01/2026) và WEB AH1 KE HOACH (gid 2007 = QUERY(IMPORTRANGE 1-CHI TIẾT D2:Y) theo năm, tháng0, xưởng nhận, dự án, từ 06/2026). CHỜ user bấm Cho phép truy cập (đang #REF!). ban_do_qc tab Sản lượng PB: khối "AH1 — Sơ chế" (ah1Tai/ah1Doc/ah1Khoi; 3 KPI + nút Xem chi tiết → theo xưởng nhận (kèm ban hành), công trình top 10, máy). Thử bằng số giả lập: đúng. CHƯA đối chiếu số thật (chép tab sang file tạm hỏng vì công thức chéo tab, file 1-CHI TIẾT quá lớn để chép — đã xoá file tạm). Không lấy tên người thực hiện (tab công khai).
- 17/11/2026 harness 3c BẮT ĐƯỢC: xưởng AH4 lại tạo lại tab "DỮ LIỆU CHI TIẾT" → gid cũ 2143844597 mất (gviz trả tab _LSX_EMAIL), trang mất số AH4. Đã trỏ phan_bo_qc.js PB_SHEETS.AH4 + link chung PHAN BO XUONG + link_chung.csv sang gid 1821129928 (đúng mẫu Member No / Plan Workshop). Đếm lại: sheet AH4 ghi đã ráp kỳ 21/10–20/11 = 553,8 t (TO1RH 126,3 · TO2RH 142,2 · TO3RH 67,6 · TO4RH 104,4 · TO5RH 113,3). LƯU Ý quy trình: commit AH1 trước đó đã lỡ đẩy lên main khi 3c đang LỖI (chuỗi lệnh dùng grep && nên không dừng) — từ nay kiểm "DAT HET" trước khi commit.
- 17/11/2026 (user bấm Cho phép truy cập trên máy tính): WEB AH1 DA CAT CHẠY. WEB AH1 KE HOACH lỗi "Result too large" (IMPORTRANGE D2:Y 162k dòng) → viết lại bằng LET + 4 IMPORTRANGE cột D:E, L, R, Y từ dòng 60000 (≈ 21/05/2026) + HSTACK/ARRAY_CONSTRAIN → CHẠY. Số thật (cộng bằng QUERY trong tab tạm, đã xoá tab): ĐÃ CẮT/KHOAN AH1 T8 317,5 t · T9 305,1 t · T10 417,4 t · T11 (đến 17/11) 108,7 t; T11 theo xưởng nhận: AH9 25,9 · AH7 SƠN 24,8 · AH2 13,0 · GCN 12,1 · AH3 11,4 · AH1 7,7 · AH6 7,1 · AH4 3,1 t. Danh sách 1-CHI TIẾT ban hành/tháng 1.750–7.055 t (T6 3.579 · T7 7.055 · T8 5.507 · T9 3.328 · T10 3.344 · T11 1.750) — GẤP ~10 LẦN số AH1 cắt → đây là danh sách chi tiết của mọi xưởng, KHÔNG phải kế hoạch riêng AH1 (đã đổi nhãn trên trang; phần nào bắt buộc qua AH1: UNKNOWN — NEED USER CONFIRMATION). Có 1 dòng tháng 4/2026 (286 kg) nghi nhập sai ngày (8/4 thay vì 4/8). WEB AH3 THEO TO vẫn #REF! "Please use a desktop web browser" — user phải bấm cho phép trên máy tính.
- 17/11/2026 (tiếp): chưa tới 1 giờ sau, xưởng AH4 LẠI xoá / tạo lại tab "DỮ LIỆU CHI TIẾT" (gid 1821129928 mất) → đổi sang đọc THEO TÊN tab: phan_bo_qc.js PB_SHEETS.AH4 = {id, sheet:"DỮ LIỆU CHI TIẾT"}; ban_do_qc pbLamMoi2 dùng gviz &sheet= khi có c.sheet; pbDanhMuc giữ cấu hình có sheet khi link chung trỏ cùng file; kiem_nguon.js cũng đọc theo tên. Link chung PHAN BO XUONG dòng AH4 ghi chú "đừng đổi tên tab". Nếu xưởng ĐỔI TÊN tab thì harness 3c sẽ báo.
- 17/11/2026 (user: "cho tôi biết AH1 phải cắt những chi tiết nào"): PHÁT HIỆN "3.Bảng Tổng Hợp" (và "5-Past Sắn Lượng" soi lại nó) là SỔ KHOAN (cột SL Khoan / NGÀY khoan / KL KHOAN; máy: CNC FIN 2 MỎ 369 t, để trống 635 t, ghi "MỜI NGHIỆM THU" 174 t) — KHÔNG phải sổ cắt; tiêu đề "SL đã cắt" ở 5-Past là sai tên. Đã đổi nhãn khối AH1 trên trang thành "sản lượng KHOAN". "1-CHI TIẾT AH1" có cột O MÁY CẮT (mẫu dòng 120000–150000 ≈ 09–10/2026: 3000 931 t · 80KW 673 t · 30KW 581 t · SSC 389 t · 400A 386 t · CƯA 369 t · 20KW 264 t · MÁY CƯA 240 t · D350 174 t · 6000-PLA 153 t · 6KW 139 t …), P CHẤN, Q KHOAN ("X" = cần khoan). Đối chiếu CODE sổ khoan ↔ 1-CHI TIẾT bằng VLOOKUP 162k dòng làm Google Sheets quá tải ("service unavailable") → đã xoá công thức; tab TMP_AH1 trong link chung còn RỖNG, chưa xoá được — XOÁ khi Sheets ổn. CHƯA biết: sổ cắt laser/plasma của AH1 nằm đâu; kế hoạch khoan có phải = dòng có "X" ở cột KHOAN (UNKNOWN — NEED USER CONFIRMATION).
- 17/11/2026 (user: "thuộc AH1" — mọi máy trong cột MÁY CẮT là của AH1): WEB AH1 KE HOACH thêm cột may (O) + khoan (Q) (LET; tên biến "o3" bị hiểu là ô O3 → #NAME?, đổi "mq"). Trang: khối AH1 = KH cắt (mọi chi tiết ban hành) · KH khoan (Q có X/XX) · Đã khoan (sổ 3.Bảng Tổng Hợp) + %; chi tiết theo xưởng nhận, dự án (top 12), máy; ghi rõ "chưa có sổ cắt". SỐ THẬT (QUERY tab tạm, đã xoá): KH khoan (cột Q = X hoặc XX; thang0 = tháng − 1) T6 1.249,7 · T7 2.239,1 · T8 1.636,0 · T9 1.315,1 · T10 1.029,1 · T11 (tới 17/11) 365,8 t. Đã khoan T8 317,5 · T9 305,1 · T10 417,4 · T11 108,7 t → T8 19% · T9 23% · T10 41% · T11 30% KH khoan ⇒ sổ khoan có thể chỉ ghi máy CNC FIN 2 mỏ (UNKNOWN). KH cắt T11 (tới 17/11) 1.749,8 t; theo máy T11: UỐN 588,6 · 30KW 338,6 · 80KW 205,6 · SSC 158,4 · 12M 103,9 · 3000 94,1 · CƯA 62,8 · D350 41,2 · 400A 39,1 · 20KW 38,8 · 3M 36,8 · 6KW 32,2 t — cột "MÁY CẮT" có cả UỐN.
- 17/11/2026 (user chụp ô AH1 ở phần từng xưởng vẫn ghi "chưa có SPM"): ô xưởng AH1 nay ghi "số từ sổ AH1" + dòng tóm tắt (ah1Tom: KH cắt · KH khoan · Đã khoan % · số tấm · "đã cắt: chưa có sổ cắt") + nút "Xem chi tiết AH1" (data-ah1len → mở khối AH1 phía trên và cuộn tới).
- 17/11/2026 (user: "không thấy cập nhật"): GitHub Pages ĐÃ đăng bản mới (run 518 success 04:10Z). User đã chia sẻ LINK CHUNG công khai (gviz đọc được). LỖI TÌM THẤY khi chạy trang với số thật: AH1 đã khoan T11 hiện 1.004 t thay vì 108,7 t — pbGnSo đoán kiểu VN nên "13.411" (kg, file link chung locale en_US) thành 13411. SỬA: thêm soEn() (chấm = thập phân, phẩy = nghìn) dùng cho ah1Doc + pbGnTai (mọi số đọc từ LINK CHUNG). Sau sửa khớp QUERY: KH cắt 1.750 · KH khoan 366 · đã khoan 108,7 t · 11.664 tấm. Báo user tải lại trang Ctrl+F5.
- 17/11/2026 (user gửi file "KẾ HOẠCH CẮT THÉP AH1" id 17yFpN1X73_3j92P9L5gGpvlfmScvwCCTUgV9yioiUJA, chủ hieungo, chia sẻ ai có link xem + tin nhắn phân công QC AH1): tab "1. Kế hoạch cắt theo lệnh" (gid 2014866369, tiêu đề dòng 3 → gviz &range=A3:Y; 766 lệnh; số kiểu VN "29,8" → đọc bằng pbGnSo): LSX, ĐVGC, MÃ DA, DA, Tổng KL (T), Đã cắt (T), NGÀY BAN HÀNH, Kết thúc, Cảnh báo trễ, Ngày Trễ. ĐỐI CHIẾU độc lập (python): tổng 5.552,6 t / đã cắt 5.479,3 t ≈ dòng tổng của file 5.554,3 / 5.480,6 (lệch làm tròn). phan_bo_qc.js AH1_LENH + AH1_QC (Lê Minh Trí: CP2X 10726-171, Cà phê Trung Nguyên 10626-110, Cầu điểm nhấn 10626-181, Núi Tuyết 10626-155 — khớp cả theo tên; Vũ Đại Phong: còn lại). ban_do_qc: khối AH1 thêm "Cắt thép theo lệnh" (ah1LTai/ah1LKhoi/ah1LTom): T11 ban hành 36,6 t · đã cắt 7,8 t (21%) · 40 lệnh còn mở · còn 73,3 t (= Tổng − Đã cắt, khớp dòng tổng 73,71) · 21 lệnh trễ; bảng theo QC (Phong 36 lệnh / 47,5 t / 17 trễ · Trí 4 lệnh / 25,8 t / 4 trễ) + danh sách lệnh mở xếp theo số ngày trễ. Ô xưởng AH1 thêm dòng "Cắt theo lệnh". kiem_nguon kiểm tab này; link_chung.csv + TAT CA LINK dòng 40.
- 17/11/2026 (user chụp: khối AH1 "Đang đọc số AH1…", ô AH1 "chưa đọc được"): 2 tab WEB AH1 tải <1 giây, có số → ảnh chụp lúc trang còn đang đọc; ô AH1 báo "chưa đọc được" cả khi đang chờ (gây hiểu lầm). SỬA: ah1Tai có hạn 25 giây (AbortController) + tự đọc lại tối đa 2 lần (4 s, 8 s); ah1TrangThai() báo rõ đang đọc / đang thử lại (kèm lý do) / lỗi + nút "Đọc lại" (data-ah1doc). Khi chưa đọc được số AH1 tổng hợp, phần "cắt theo lệnh" (file riêng) vẫn hiện. Thử: bình thường 1,5 s có số; chặn 2 lần gọi đầu → thử lại → có số.
- 19/11/2026 (user: "dùng Apps Script quá lag" → "chuyển qua GitHub"; user chọn: CHỈ đưa giao diện, dữ liệu truy xuất KHÔNG lên repo công khai; đẩy NHÁNH LÀM VIỆC trước): thêm `soche.html` + `soche_core.js` + `soche_core.css` + `soche_api.js` = app QC Sơ chế & Truy xuất chạy tĩnh trên GitHub Pages, gọi Web App Apps Script riêng bằng fetch POST (thân chữ thuần, không preflight), đăng nhập email + PIN ở máy chủ, có bộ nhớ đệm phía trình duyệt cho màn danh sách (hiện ngay số lần trước, làm mới phía sau; KHÔNG đệm truy xuất / hồ sơ). 3 file soche.html / soche_core.* SINH TỰ ĐỘNG từ mã app ngoài repo — không sửa tay. Link /exec đã thêm vào `kiem_tra/link_chung.csv`. CHƯA chạy được trên Google thật cho tới khi user: (1) dán BỘ NẠP bản 2 (có doPost) vào Code.gs của project Apps Script app; (2) Deploy → Manage deployments → New version, Who has access = Anyone. Kiểm: harness --nhanh DAT HET; ui_audit soche.html DAT HET; bộ kiểm riêng của app (ngoài repo) bản GitHub 19 DAT / 0 LOI. Chưa gộp main.
- 19/11/2026 (user: "thứ nhất thấy được kế hoạch gia công của xưởng, từ đó mới nghiệm thu"; "chưa hiểu cách sử dụng"): app QC Sơ chế bản `19/11 kh-xuong` — màn MỞ ĐẦU mới "Kế hoạch gia công xưởng" (lệnh SX của tháng từ sổ AH1: giao xưởng, kế hoạch / đã cắt / tồn, bắt đầu → kết thúc, trễ) → bấm 1 lệnh thấy danh mục chi tiết + lượt đã ra bài → nút Nghiệm thu; có hướng dẫn 4 bước ngay đầu màn; báo cáo kỳ chưa có phiếu có lời chỉ dẫn. Repo: `soche.html` đổi thành VỎ (mở `soche_app.html`, hoặc bản giao diện mới hơn tải từ máy chủ app theo `BAN_SO`) → từ nay đổi giao diện app KHÔNG cần gộp lại repo. Kiểm: harness đầy đủ + ui_audit soche.html / soche_app.html; bộ kiểm riêng của app (ngoài repo) đạt hết. User đang muốn THIẾT KẾ LẠI tổng thể cho dễ hiểu — chờ user duyệt đề xuất.
- 19/11/2026 BẢN 2 app QC Sơ chế (`19/11 ban-2`, user: "đập ra xây lại… QC theo kế hoạch SX theo lệnh, xác nhận khối lượng theo lệnh cắt, yêu cầu dự án (mã màu, khoan laser hay khoan), xem kế hoạch cắt trực quan theo dự án trên điện thoại, nạp vào = đã nghiệm thu"): menu còn 4 việc hằng ngày (Kế hoạch cắt · Hiện trường hôm nay · Lỗi · Tra nguồn gốc) + "Chức năng khác"; Kế hoạch cắt = thẻ theo dự án có thanh tiến độ (QC xác nhận / xưởng đã cắt / tồn) → Xem lệnh → Mở lệnh cắt gồm 1. Yêu cầu của dự án, 2. Chi tiết + Nghiệm thu, 3. QC xác nhận khối lượng (chặn vượt kế hoạch, cảnh báo vượt số xưởng báo, huỷ có lý do); màn Hiện trường (ra bài · QC đã kiểm · tồn 7 ngày · punch · KL xác nhận); phiếu lưu số lệnh; nạp vật tư mặc định ĐẠT, nhận mẫu MRIR / MTR (Description = quy cách), bỏ qua dòng tổng cộng. Tab mới trong DATA của app: YEU_CAU_DU_AN, XAC_NHAN_KL; PHIEU_SO_CHE thêm cột `lsx` ở cuối. Repo: cập nhật soche.html (vỏ) / soche_app.html / soche_core.js trên nhánh làm việc, CHƯA gộp main. Kiểm: harness --nhanh + ui_audit 2 trang DAT HET; bộ kiểm app ngoài repo đạt hết. VIỆC USER NÊU TIẾP: chụp ảnh punch list trong app ("code giống vậy" — CHƯA RÕ mã nào, cần user chỉ), cơ sở dữ liệu khối lượng QC nghiệm thu, file hướng dẫn sử dụng, phát hành ở qcanha.com (cần cấu hình tên miền).
- 19/11/2026 BẢN 3 app QC Sơ chế (`19/11 ban-3`, `BAN_SO 2026111904`; user: "lấy tính năng chụp punch list gắn vào app, sinh punch list kiểm soát trên app, app tạo database xem được khối lượng QC nghiệm thu, phải link được dữ liệu"; "làm tự động, mục tiêu hoàn hảo"): (1) GHI LỖI NHANH CÓ ẢNH — nút "Ghi lỗi" ở từng chi tiết trong lệnh cắt + nút "Ghi lỗi mới (có ảnh)" ở màn Lỗi; bắt buộc ≥1 ảnh, mô tả, mức độ, tổ, hạn; lỗi KHÔNG cần phiếu, gắn lệnh cắt / chi tiết / dự án (tab PUNCH thêm 3 cột CUỐI `lsx, ma_chi_tiet, cong_trinh`); màn Lỗi hiện nút "Mở lệnh cắt" thay cho "Xem phiếu" khi lỗi không gắn phiếu. (2) SỔ KHỐI LƯỢNG QC XÁC NHẬN — mục menu mới "Khối lượng QC xác nhận" (API `soKhoiLuong(tu,den)` đọc tab `XAC_NHAN_KL`): KPI + cộng theo dự án / theo QC / theo ngày + từng lần xác nhận, chép sang Excel; lần đã huỷ không tính. (3) NỐI DỮ LIỆU — trong phiếu nghiệm thu, gõ part → app gợi ý các tấm thép theo báo cáo truy xuất (API `goiYTX`), bấm tấm → app tự tạo / dùng lại vật tư "Đạt" từ MRIR (API `dungVatTuTX`, chặn tấm không có trong MRIR hoặc kết quả không Acc). Kiểm: máy chủ giả lập 77 + 75 + 23 + 47 + 20 DAT, giao diện 19 + 28 + 24 + 16 + 10 DAT, `ui_audit` 2 màn mới DAT HET; máy chủ thật `?nap=1` = "đang chạy 19/11 ban-3 · không có lỗi", kế hoạch cắt tháng 11 vẫn 189 lệnh / 1.191,25 t / đã cắt 766,98 t / tồn 424,27 t / 29 dự án (lệch 0 so bản trước), `goiYTX('PH1')` trả tấm WST-011 heat SB53297. Repo: chỉ đổi `soche.html`, `soche_app.html`, `soche_core.js` (sinh tự động) trên NHÁNH LÀM VIỆC; `main` vẫn là bản cũ cho tới khi user gộp. Giao diện mới tới người dùng qua máy chủ (vỏ `soche.html` tự tải bản số lớn hơn). CHƯA làm: qcanha.com (cần user cấu hình DNS), 2 file truy xuất lớn (Viola total, Bison total) chờ user kéo vào thư mục Drive nguồn.
- 19/11/2026 BẢN 4 app QC Sơ chế (`19/11 ban-4b`, `BAN_SO 2026111906`; user: "xây dựng tính năng database: import dữ liệu nghiệm thu vật tư đầu vào cho dự án, dữ liệu truy xuất… phải lưu trữ nhanh, lưu lại nhanh, truy xuất nhanh"). ĐO THẬT trước khi sửa (thêm số đo từng bước `ms` vào mọi câu trả lời của doPost): mọi lệnh ≥ 5 giây vì (a) bộ nhớ đọc chỉ sống 45 giây, hết là đọc lại cả kho 5,4 giây; (b) tra truy xuất quét Sheet mỗi lần 2,5–5 giây, không nhớ; (c) mỗi lệnh đọc lại tab NGUOI_DUNG. SỬA: (1) NẠP HỒ SƠ DỰ ÁN NGAY TRÊN APP — màn "Nạp hồ sơ dự án": chọn dự án + file Excel nhiều tab, app tự nhận từng tab là MRIR hay báo cáo truy xuất (cùng bảng khai cột với phần chép từ NGUON_TX; `NT.TX_COT` phải GIỐNG `COT_TX`, có bài kiểm so), bỏ tab ẩn / tab lạ, gửi từng lượt ≤ 3.000 dòng, mỗi lượt 1 lần setValues; nạp lại cùng dự án + file + tab = THAY bản cũ. Lưu ở 2 tab RIÊNG `TX_NAP_VT` / `TX_NAP_CT` trong file "DATA TRUY XUAT - QC SO CHE" (để lượt chép lại từ NGUON_TX không xoá), sổ lần nạp = tab mới `LAN_NAP_TX` trong DATA; API `napTX`, `dsLanNapTX`, `xoaLanNapTX` (chỉ Quản lý), quyền nạp = QC vật tư + Quản lý. (2) KIỂM SOÁT HỒ SƠ THEO DỰ ÁN — API `kiemTX`, `duAnTX`: số tấm MRIR, tấn, dòng part, part / cấu kiện / bản vẽ, tấm dùng mà không có MRIR, lệch heat, tấm không đạt đang dùng. (3) TỐC ĐỘ — kết quả tra truy xuất nhớ 6 giờ theo phiên bản kho `TX_REV` (đổi khi chép nguồn / nạp / xoá); các mã tấm thiếu MRIR quét 1 lần bằng biểu thức thay vì mỗi mã 1 lần; đường nhanh `apiNhanhTX` không nạp cả kho và chỉ mở file DATA khi phải đọc; đăng nhập đúng được nhớ 60 giây (đổi quyền / PIN trên Sheet có hiệu lực sau ≤ 60 giây); bộ nhớ đọc bảng 10 phút, bảng lớn chia khúc, mỗi bảng 1 số phiên bản riêng `BR_<bảng>` (ghi bảng nào chỉ bảng đó đọc lại); `caiDat` KHÔNG định dạng lại tab đã đúng tiêu đề (lần đầu đưa bản 4 lên bị "Service Spreadsheets timed out" vì định dạng lại tab 162.000 dòng → bộ nạp tự quay về bản cũ, đã sửa). KẾT QUẢ ĐO THẬT: tra truy xuất lặp lại 7–9 giây → 1,1–2,2 giây (trong máy chủ 0,06–0,2 giây); tra lần đầu 7,5–8,9 → 3,8–4,4 giây; lệnh thường khi bộ nhớ ấm 3,7 → 2,2–2,9 giây; còn ~1–1,5 giây là đường truyền Google + bộ nạp, không giảm được từ mã app. Kiểm: máy chủ 81 + 75 + 23 + 77 + 20 DAT, giao diện 19 + 28 + 24 + 20 + 16 + 10 DAT (file Excel thật 4 tab), ui_audit DAT HET; máy chủ thật `?nap=1` = "đang chạy 19/11 ban-4b · không có lỗi", kế hoạch cắt tháng 11 lệch 0. CHƯA kiểm: nạp file thật vào kho thật (không ghi thử dữ liệu vào kho của user). Repo: chỉ đổi `soche.html`, `soche_app.html`, `soche_core.js` trên nhánh làm việc.
- 19/11/2026 BẢN 5 app QC Sơ chế (`19/11 ban-5`, `BAN_SO 2026111907`; user: "thiết kế xây app tinh gọn hơn, hơi khó hiểu"): MENU GỌN THEO VAI TRÒ — bảng `VM` + hàm `apDungVaiMenu()` trong `_app_body.html` (patch_v5_ui.py): QC sơ chế thấy 4 việc (Kế hoạch cắt · Hiện trường · Lỗi · Nguồn gốc) + 6 mục phụ (lập phiếu, phiếu, khối lượng, báo cáo, vật tư, sơ đồ cắt), KHÔNG thấy màn quản lý; Quản lý: 5 việc (thêm Khối lượng + Nạp hồ sơ) + 12 mục trong "Chức năng khác"; QC vật tư: Nạp hồ sơ · Vật tư · Nguồn gốc · Kiểm soát; Tổ trưởng: 4 việc, phụ chỉ Phiếu. Thanh dưới điện thoại cũng theo vai (nút thiếu tự sinh kèm icon + nhãn ngắn `BN_NHAN`); ngăn "Tất cả chức năng" còn 2 nhóm + dòng giải thích; màn bị ẩn với vai thì nút vẫn trong DOM (hidden) để không hỏng liên kết, đang đứng ở màn bị ẩn thì tự về màn đầu; đổi vai ở ô chọn (bản mẫu) đổi menu ngay không cần tải lại. KHÔNG xoá chức năng nào. Kiểm: bài mới `_v5_ui.js` 13 DAT; chạy lại toàn bộ: máy chủ 81+75+23+77+20 DAT, giao diện 19+28+24+20+13+16+10 DAT, ui_audit DAT HET (`_v2_ui`/`_v3_ui` cập nhật theo menu vai QC mới). Máy chủ thật: "đang chạy 19/11 ban-5 · không có lỗi", `?ui=1` trả đúng 2026111907 có mã menu vai. Bài học từ user: KHÔNG bỏ file nào vào thùng rác khi chưa hỏi — từ bản 5 giữ file bản cũ (ban-4b) trong thư mục mã làm dự phòng, bộ nạp tự chạy file mới nhất.
- 25/11/2026 (user chụp tab PB kỳ tháng 12): (1) xưởng chưa có số tháng đang xem → trước mở sẵn ô dán link + chữ đỏ (do user bấm "Nối link" ô trống / sheet AH3 riêng tư) — nay 1 dòng gọn pbChuaCo(): "Chưa có phân bổ tháng 12/2026 — <lý do: chưa nối link / sheet chưa chia sẻ / sheet đang nối mới có tháng 11>" + link "nối/đổi link" (mở ô dán link khi bấm); (2) dấu "~" của PB_ERR bị lọt trong pbONoi → xử lý; (3) AH1 và AH3 tự ghi nhận tính theo THÁNG DƯƠNG LỊCH: ymLich(K) = tháng của hôm nay nếu kỳ đang chạy, ngược lại tháng ngày kết thúc kỳ (kỳ 12 xem ngày 25/11 → tháng 11) — áp cho ah1Tom/ah1Khoi/ah1LKhoi/ah1LTom/pbGhiNhan/pbGnDuAn. AH6 tháng 12: sheet WEB AH6 PHAN BO vẫn tháng 11 vì Apps Script AH6 CHƯA cài.
- 26/11/2026 (user: "kiểm tra lại, AH3 đã lấy link khác"): file PB AH3 cũ 1cTlLx… (của hailv, riêng tư) không sửa từ 06/11 → AH3 nay ghi phân bổ TỔ × DỰ ÁN trong file xưởng "XƯỞNG AH3 - BẢNG LƯƠNG XƯỞNG", tab "THÔNG KÊ KHỐI LƯỢNG CÁC DỰ ÁN PHÂN BỔ " (cột B tháng "Tháng 11/2026", G dự án có mã SPM đầu, I tổ "TO5RHAH3", L tấn; chưa có tháng 12/2026). T11 cộng tay 1.242 t. Trang: pbToDuAnDoc() đọc tab LINK CHUNG "WEB AH3 PHAN BO TO" (cột thang|to|du_an|tan|dong — 1 lần ra nhiều tháng) THEO TÊN tab; phan_bo_qc.js PB_SHEETS.AH3 = {id link chung, sheet, uutien:1} (danh mục PHAN BO XUONG không đè cấu hình uutien). Chưa có tab → gviz trả tab đầu → nhận ra và báo xám "Chưa có tab …" (trang + kiem_nguon CẢNH BÁO). Thử giả lập: T11 PB 1.242 t, hoàn thành 797 t (64%), 14 dự án. KHÔNG TẠO ĐƯỢC TAB: kết nối Google Sheets của Claude bị "Permission denied" khi ghi LINK CHUNG (đọc vẫn được; Drive báo canEdit=true) → USER tự tạo tab + dán công thức (xem tin nhắn 26/11). Link chung dòng AH3 tab PHAN BO XUONG + TAT CA LINK dòng 4 vẫn ghi link cũ — user sửa tay.
- 28/11/2026 (user chụp khung đỏ "Loi JS (1): Script error. @0" ở `qc.html`): lỗi từ script tên miền khác / tiện ích trình duyệt — trình duyệt giấu chi tiết, không mất dữ liệu. Sửa `qc.html`: bộ ghi lỗi bỏ "Script error." không số dòng; 4 thư viện cdnjs thêm `crossorigin="anonymous"` để lỗi thật hiện đủ. Thử: lỗi giả "Script error." không ghi, lỗi thật vẫn ghi; harness DAT HET.
- 19/11/2026 BẢN 6 app QC Sơ chế (`19/11 ban-6`, `BAN_SO 2026111908`; user gửi ảnh: ô "Dự án" chỉ 4 mục trong khi kế hoạch có 29 công trình): màn Kế hoạch cắt thêm ô chọn "Dự án (theo sổ xưởng AH1)" LUÔN HIỆN, lấy thẳng danh sách công trình từ `keHoachXuong` (kèm số lệnh + tấn), chọn 1 dự án thì thẻ tự mở danh sách lệnh; ô "Dự án" DANH MỤC đầu trang ẨN khi ở màn này (2 ô đá nhau), sang màn khác hiện lại (patch_v6_ui.py). Kiểm `_v6_ui.js` 8 DAT; toàn bộ suite như bản 5 vẫn 0 lỗi; máy chủ thật "đang chạy 19/11 ban-6". UML artifact (SAK4gw8LJFDowCSJtWZ6bf) cập nhật Version 4: thêm mục 00 "Hệ thống bản 6" (kiến trúc, 2 kho dữ liệu, mối nối bảng, trạng thái công cụ kiểm soát). PR #4 (nhánh → main) đang chờ user bấm Merge.
- 19/11/2026 BẢN 7 app QC Sơ chế (`19/11 ban-7b`, `BAN_SO 2026111910`; user: "thao tác QC hiện trường lúc kiểm thực tế thì chưa có lệnh; rồi Acc như nào; ghi nhận sai hỏng sao; thêm tính năng chuyên sâu"): KIỂM TẠI HIỆN TRƯỜNG — màn Hiện trường mở đầu bằng ô tìm (số lệnh / part, dùng `timAH1`) → thẻ kết quả 2 nút to ĐẠT / GHI LỖI. Sổ mới tab `KIEM_NHANH` [ma_kn, lsx, ma_chi_tiet, cong_trinh, kq DAT/KHONG_DAT/HUY, sl, ma_punch, ngoai_lenh, ghi_chu, nguoi, ngay, luc] + ảnh qua HINH_ANH loại KIEM_NHANH: (1) ĐẠT = API `accNhanh` (vai QC; chặn ghi ĐẠT trùng, nói rõ ai ghi lúc nào; ảnh/SL không bắt buộc); (2) CHƯA CÓ LỆNH vẫn ghi được — bắt chọn dự án (datalist từ keHoachXuong), gắn cờ `ngoai_lenh=CO`, sổ 7 ngày đếm "N NGOÀI LỆNH cần đối chiếu"; (3) mỗi `taoPunch` hiện trường tự ghi 1 dòng KHÔNG ĐẠT gắn mã punch; PUNCH thêm cột CUỐI `loai_loi` (8 loại `LOAI_LOI`) — form ghi lỗi có ô Loại lỗi, màn Lỗi có dòng "Lỗi chưa đóng theo loại"; (4) `huyKiemNhanh` (chính người ghi hoặc Quản lý, bắt lý do, giữ vết); (5) kiểm ĐẠT tính là "đã kiểm": tồn ở Hiện trường giảm, `chiTietLSX` chi tiết mang pill "Đã kiểm ĐẠT · lúc · người" + hết nút Đạt, xếp xuống nhóm xong; `dsKiemNhanh(tu,den)` + chép Excel. Kiểm: máy chủ 81+91+23+77+20 DAT (16 bài mới), giao diện 17 bài mới + hồi quy 28+24+20+13+8+16+10 DAT, ui_audit DAT HET. Đưa lên lần 1 (ban-7) bị "Service Spreadsheets timed out" lúc caiDat → bộ nạp tự về bản 6; sửa: caiDat thử lại 5 lần nghỉ tăng dần (có bài kiểm), đưa lại ban-7b → "đang chạy 19/11 ban-7b · không có lỗi"; dsKiemNhanh/hienTruong/chiTietLSX thật chạy đúng. File bản cũ GIỮ NGUYÊN trong thư mục mã (không bỏ thùng rác — user đã nhắc).
- 19/11/2026 (user: "thêm tác tử kiểm soát thiết kế phát triển phần mềm"): tạo skill `.claude/skills/soche-kiem-soat/SKILL.md` = tác tử kiểm soát app QC Sơ chế cho MỌI phiên chat (kiến trúc ban-7b, luật cứng, chuỗi dựng xay.sh, 7 cổng kiểm, bẫy đã gặp) + mục 4E CLAUDE.md bắt buộc gọi. Đóng gói mã nguồn + bộ kiểm lên Drive: `GOI NGUON - QC SO CHE - 19-11 ban-7b.tar.gz` (id 1gTGIn3J6dztK_-hKdQlyFf8kHIaKquyp, trong thư mục mã nguồn) — scratchpad bị xoá vẫn khôi phục được; mỗi bản phát hành đóng gói lại.
- 20/11/2026 BẢN 8 app QC Sơ chế (`20/11 ban-8`, `BAN_SO 2026112001`; user: "giao diện dùng web thì phải đầy đủ chuyên nghiệp"): BẢNG ĐIỀU HÀNH — vai Quản lý mở app (PC lẫn ĐT) vào thẳng màn `dh`: 6 ô KPI dạng NÚT điều hướng (kế hoạch / đã cắt / QC xác nhận / tồn + lệnh trễ / lỗi mở + quá hạn / QC kiểm hôm nay), biểu đồ SVG 2 đường "Nhịp 14 ngày" (xưởng ra bài ↔ QC đã kiểm; chú giải chữ + nhãn trực tiếp + hover tooltip từng ngày + aria-label), dãy thanh ngang "Tồn theo dự án" (1 màu, bấm thanh → mở Kế hoạch cắt tự lọc đúng dự án), bảng Lệnh trễ (bấm mở lệnh), Lỗi mở theo loại, thẻ "Cần chú ý" (ngoài lệnh 7 ngày, lỗi quá hạn, lệnh trễ); PC ≥1100px bố cục 2–3 cột dashboard, ĐT xếp 1 cột. API mới `bangDieuHanh(thang)` (1 lần gọi, DEM_API; hook nạp AH1_LSX tháng + AH1_CAT 14 ngày). Màu biểu đồ qua validator dataviz CẢ 2 theme: sáng `--ch1 #2563EB --ch2 #0D9488`, tối `#3B82F6/#0D9488` (ALL PASS). `apDungVaiMenu` tự sinh nút sidebar/thanh dưới còn thiếu; QUAN_LY: ngay=dh,khx,ht,kl,punch,nap · bn=dh,khx,kl,punch; vai khác không thấy `dh`, landing giữ nguyên. Kiểm: máy chủ 81+97+23+77+20 DAT (6 bài điều hành mới, KPI đối chiếu đường tính keHoachXuong), giao diện 13 bài mới + hồi quy 28+24+20+13+8+17+16+10+19 DAT, ui_audit DAT HET; máy chủ thật "đang chạy 20/11 ban-8 · không có lỗi", bangDieuHanh thật: 189 lệnh · 1.191,25 · 766,98 · 424,27 · 29 dự án · 105 trễ (lệch 0), lần 2 còn 2,3 giây.
- 20/11/2026 BẢN 9 app QC Sơ chế (`20/11 ban-9`, `BAN_SO 2026112002`; user chụp ảnh: ô "Dự án" đầu trang vẫn chỉ 4 dự án danh mục): DANH MỤC DỰ ÁN TỰ ĐẦY ĐỦ — `dongBoDuAnTuAH1(ss)` trong Code_AH1.gs chạy cuối mỗi lượt `dongBoAH1`: công trình nào trong tab AH1_LSX chưa khớp danh mục (so cột ten + ten_ah1, không dấu) thì tự thêm dòng DU_AN mã `AH1-xxx`, ten = ten_ah1 = tên sổ xưởng, DANG_CHAY, ghi chú "Tự thêm từ sổ xưởng AH1" → ô "Dự án" và bộ lọc daChon hoạt động mọi màn (duAnTheoTenAH1 khớp ten_ah1). GỘP công trình AH1 vào dự án khai tay: Quản lý điền tên AH1 vào cột ten_ah1 (nhiều tên cách nhau `;`) rồi xoá dòng AH1-xxx — đồng bộ sau KHÔNG thêm lại (có bài kiểm). 20/11 đã ghi tay đợt đầu 29 dự án (AH1-001…AH1-029) vào tab DU_AN qua Sheets API cho user thấy ngay (đúng định dạng lượt đồng bộ sẽ giữ); các tháng khác lượt đồng bộ mỗi giờ tự bổ sung. Kiểm: kiem_ah1 103 DAT (4 bài mới: thêm đủ, không nhân đôi, lọc daChon ra đúng lệnh, gộp tay), các suite khác 0 lỗi; máy chủ thật "đang chạy 20/11 ban-9 · không có lỗi".
- 20/11/2026 BẢN 10 app QC Sơ chế (`20/11 ban-10`, `BAN_SO 2026112003`; user chụp màn Nạp hồ sơ: "chức năng thêm dự án để nạp"): nút "Thêm dự án mới" ngay dưới ô "1. Dự án" của màn Nạp hồ sơ dự án (vai Quản lý; mở form moFormDA sẵn có) — lưu xong ô Dự án TỰ CHỌN dự án vừa thêm (hook window.sauLuuDA trong then của moFormDA), nạp được ngay không phải đi vòng qua màn Dự án. Kiểm: _v4_ui 22 DAT (2 bài mới), toàn bộ suite 304 máy chủ + 170 giao diện 0 lỗi; máy chủ thật "đang chạy 20/11 ban-10". XÁC NHẬN THỰC TẾ bản 9: danh mục 33 dự án đã sống trên app (đệm 10 phút), lọc daChon `AH1-007` → đúng 3 lệnh · 47,47 t · chỉ VIOLA-STRUCTURAL STEEL-200.
- 20/11/2026 BẢN 11 app QC Sơ chế (`20/11 ban-11`, `BAN_SO 2026112004`; user: "file zip của tôi đưa lên hãy nạp dữ liệu vào giúp, chức năng cảnh báo nạp trùng nữa"): (1) CẢNH BÁO NẠP TRÙNG — TRƯỚC lưu: file+tab đã nạp → "sẽ THAY bản cũ" (cùng dự án) / cảnh báo đỏ "ĐÃ NẠP cho dự án X (TXN-xxx)" (khác dự án); SAU lưu: máy chủ đếm dòng có khoá (MRIR: mã tấm · truy xuất: part+mã tấm) đã có trong kho CÙNG DỰ ÁN từ nguồn khác (`txBoKhoaTrung`, nhớ 30' theo lần nạp; thay-bản-cũ không tự bắn vì bản cũ xoá trước khi đếm) → trả `so_trung`+`vd_trung`, ghi cột CUỐI `LAN_NAP_TX.so_trung`, sổ hiện đỏ "trùng N dòng với nguồn khác". (2) NHẬN CỘT 2 NGÔN NGỮ — tiêu đề kiểu DDC "Số heat\nHeat no." (tiếng Việt TRƯỚC) trước đây KHÔNG nhận (chỉ so đầu chuỗi) → thêm phép so "chứa trọn cụm" vào cả `nhanBangTX` (Code_TX) lẫn `NT.txNhan`; đây là lý do Total_viola/Bison rev2/bedplate bị "không thấy cột Heat no". (3) NẠP GIÚP DỮ LIỆU user gửi (gói rar) qua API `napTX` bằng script `_nap_zip.js` (thân POST qua file tạm — curl arg quá 2MB gây E2BIG; cắt phần đầu file để tiêu đề nằm trong 15 dòng máy chủ đọc): đã vào kho thật KONE CRANES 182 tấm MRIR (dự án mới `KONE_CRANES` tạo qua luuDuAn(d,true)); 5 file còn lại (Total_viola, Bison MRIR rev2, TRACE BISON, bedplate MTR+MRIR .xls) đang nạp với bản 11; 5 file trùng nguồn NGUON_TX (Wolf×2, Viola MRIR, Gabon×2) KHÔNG nạp lại; `report-traceability.xlsx` (có tên nhân sự) không nạp. NGUON_TX!C4 đổi du_an "VIOLA"→"VIOLA-STRUCTURAL STEEL-200" để MRIR nguồn khớp bộ hồ sơ Viola (lượt chép giờ sau tự áp). Kiểm: kiem_tx 82 DAT (5 bài mới: header Việt-trước MRIR+MTR, trùng tên-khác=1, khác-dự-án=0, thay-bản-cũ không tự bắn), _v4_ui 26 DAT (5 bài mới), toàn bộ suite 0 lỗi, ui_audit DAT HET; máy chủ thật "đang chạy 20/11 ban-11 · không có lỗi".
- 20/11/2026 BẢN 12 app QC Sơ chế (`20/11 ban-12b`, `BAN_SO 2026112006`; user chụp màn Tra nguồn gốc: "k có thông tin gì" — chip "Thử:" là mã DỮ LIỆU MẪU nên bấm trên kho thật ra rỗng, màn trống không nói kho có gì): API `viDuTX()` (DEM_API + đường nhanh TX_NHANH, nhớ theo TX_REV): danh sách dự án trong kho (duAnTXDoc) + ≤8 VÍ DỤ MÃ THẬT (part/heat/mã tấm đọc rải rác 4 tab; lọc mã <3 ký tự, có dấu cách, >20 ký tự — tránh dính dòng ghi chú "Partial traceability"). UI: bản thật chip "Thử mã thật trong kho" = viDuTX (bản mẫu giữ chip mẫu); màn Tra TRỐNG hiện "Kho hồ sơ truy xuất hiện có" (bảng dự án · tấm MRIR · dòng truy xuất + lúc chép, data-rong đánh dấu để vẽ lại); KHÔNG TÌM THẤY → kèm "Kho đang có hồ sơ của: …". NẠP XONG TOÀN BỘ GÓI USER: BISON 760 tấm + 101.319 dòng · VIOLA 70.601 dòng (+425 tấm MRIR từ nguồn sau khi lượt chép áp tên mới) · BEDPLATE 51 tấm + 11.697 dòng · KONE 182 tấm; cảnh báo trùng bắt thật: 4 tab con bedplate trùng 562–3.049 dòng với tab Total (DOT 1 có 75 dòng KHÔNG nằm trong Total → Total thiếu; chờ user quyết giữ bảng nào). Kiểm: kiem_tx 83 DAT, _tx_ui 12 DAT, toàn bộ suite 0 lỗi, ui_audit màn tra DAT HET; thật: chip PH1 → 72 dòng (WOLF + BISON).
- 20/11/2026 (user: "bấm vào dự án nhưng k thấy dữ liệu gì" — chọn dự án KHAI TAY trong khi dữ liệu treo dưới tên sổ xưởng): GỘP DANH MỤC bằng cơ chế bản 9 (sửa tay tab DU_AN qua Sheets API): VIOLA_KCT.ten_ah1='VIOLA-STRUCTURAL STEEL-200'; BISON_U2.ten_ah1='EVAPCO BISON STRUCTURE;EVAPCO BISON DUCTING' (TẠM gộp cả 2 — user chưa xác nhận U2 gồm những gì); GREGORY_DUCT.ten_ah1='EVAPCO-GREGORY-DUCTING'; xoá 4 dòng tự sinh trùng AH1-007/022/024/025 (hoàn tác = xoá ten_ah1, đồng bộ tự thêm lại). VIOLA_TED CHƯA gộp (sổ xưởng không có tên 'TED' — chờ user). ĐÃ XÁC NHẬN THẬT sau đệm: lọc VIOLA_KCT → 3 lệnh · 47,47 t; BISON_U2 → 3 lệnh (STRUCTURE+DUCTING); GREGORY_DUCT → 2 lệnh; danh mục hiện 113 dự án (đồng bộ hằng giờ đã quét sổ lệnh MỌI tháng, không chỉ tháng 11) — select dài, cân nhắc sắp xếp/thu gọn sau.
- 20/11/2026 BẢN 13 app QC Sơ chế (`20/11 ban-13`, `BAN_SO 2026112007`; user chụp màn "Tra vật tư" trắng trơn, dễ nhầm với "Tra nguồn gốc"): màn Tra vật tư (tab tv) có NGỮ CẢNH — dòng giải thích "tra vật tư ĐÃ KHAI TRONG APP" + nút chuyển sang Tra nguồn gốc; mở màn hiện ngay khối "Vật tư đang có trong app" (dsVatTu, 15 dòng mới nhất, bấm dòng = truy xuất); tra KHÔNG thấy → nút "Tìm '<mã>' trong hồ sơ nhà máy" (moTab tx + txTim mang theo mã) + 1 câu giải thích vì sao có trong hồ sơ nhà máy mà chưa có trong app (patch_v13_ui.py). Kiểm: `_v13_ui.js` 5 DAT; toàn bộ suite 310 máy chủ + 182 giao diện 0 lỗi; ui_audit màn tv DAT HET; máy chủ thật "đang chạy 20/11 ban-13 · không có lỗi".
- 20/11/2026 (user trả lời "riêng" / "ducting và structure khác nhau"): TÁCH LẠI 2 dự án BISON — xoá gộp ở `BISON_U2.ten_ah1` (DU_AN!G4 = rỗng), chèn 2 dòng mới `AH1-056 EVAPCO BISON STRUCTURE` và `AH1-057 EVAPCO BISON DUCTING` (đúng định dạng dongBoDuAnTuAH1, ten_ah1 = chính tên sổ xưởng → đồng bộ hằng giờ thấy đã có, KHÔNG thêm trùng). Append API chèn vào dòng 12–13 (dòng 12 vốn trống), AH1-008 không bị đè — đã kiểm lại ô. `BISON_U2` giờ là dòng khai tay TRỐNG (không lệnh nào) — chờ user cho biết U2 thực chất là gì hoặc cho xoá. Còn chờ user: VIOLA_TED gộp với công trình nào; bedplate giữ tab Total hay 4 tab con (DOT 1 có 75 dòng không nằm trong Total).
- 20/11/2026 BẢN 14 app QC Sơ chế (`20/11 ban-14`, `BAN_SO 2026112008`; user: "hiện tại chưa cần đăng nhập — đang chạy demo và cải tiến, sau đó mới cần"): CHẾ ĐỘ DEMO — công tắc `DEMO_MO` (nt_core.js) + `DEMO_KHONG_DANG_NHAP` (Code.gs, build_gas KIỂM 2 cờ khớp nhau). Máy chủ: yêu cầu KHÔNG kèm đăng nhập → chạy là "Khách demo" (`qua='demo'`), vai lấy từ `dn.demo_vai` client gửi kèm mỗi lệnh (vai bịa → về QUAN_LY); đăng nhập email+PIN nếu có VẪN ưu tiên, sai PIN vẫn chặn, khoá 5 lần giữ nguyên; `canVai` vẫn kiểm theo vai demo (demo_vai=QC gọi API Quản lý bị từ chối — đã thử trên máy chủ thật). Trình duyệt: vào thẳng không hiện khung đăng nhập; trang thật HIỆN lại ô chọn vai (nhãn "Vai trò (demo)") để thử từng vai, thanh trên ghi "DEMO — chưa bật đăng nhập · vai …"; khung đăng nhập (chỉ hiện khi dn lưu bị sai) có nút "Vào thẳng — demo". BẬT LẠI đăng NHẬP: đổi 2 cờ về false → `bash xay.sh` → tải Code.gs mới lên Drive + đẩy soche_* (selVai tự ẩn lại, các bài kiểm demo cần đổi theo). Kiểm: kiem_gas 82 · kiem_web 23 · kiem_giao_dien 19+19 (các bài đăng nhập viết lại theo demo) · toàn bộ suite 0 lỗi · ui_audit DAT HET; máy chủ thật "đang chạy 20/11 ban-14 · không có lỗi", khoiDong không dn → Khách demo/QUAN_LY, kế hoạch tháng 11 demo ↔ đăng nhập thật LỆCH 0 (194 lệnh · 1.355,02 t cùng thời điểm; mốc 189 lệnh cũ đã lớn lên theo sổ xưởng sống).
- 20/11/2026 BẢN 15 app QC Sơ chế (`20/11 ban-15`, `BAN_SO 2026112009`; user: "dùng vẫn chưa hiểu… cách bố trí chưa hợp lý"): DỄ HIỂU CHO NGƯỜI MỚI — (1) màn "Bắt đầu" (tab `bd`, đứng đầu menu MỌI vai): thẻ việc to bằng ngôn ngữ công việc ("Đi kiểm hiện trường", "Tra một tấm thép từ đâu ra"…), lọc theo vai, bấm thẻ mở đúng màn; LẦN ĐẦU mở app vào thẳng màn này (cờ `nt_bd_xem`), các lần sau vào màn làm việc như cũ; (2) MỌI màn có 1 dòng "màn này để làm gì" dưới tiêu đề (bảng `MOTA`, 19 màn); (3) nút "?" trên thanh tiêu đề mở hướng dẫn 3–5 bước của màn đang xem (bảng `HDAN`, 10 màn chính + dự phòng) kèm nút "Về màn Bắt đầu"; đổi vai → màn ngoài vai rơi về Bắt đầu (trước là khx). Patch: `patch_v15_nguon.py` (1 lần) + `patch_v15_ui.py` (nối sau v13 trong xay.sh). BẪY: khối MOTA/veBD phải chèn TRƯỚC `apDungVaiMenu()` (moTab chạy ngay lúc đó). Kiểm: `_v15_ui.js` 9 DAT; cập nhật kỳ vọng ở _v2(28)/_v5(13)/kiem_giao_dien(21+21) theo menu thêm `bd` + landing mới; toàn suite máy chủ 82+103+23+83 và giao diện 0 lỗi; ui_audit (cả màn bd) DAT HET; máy chủ thật "đang chạy 20/11 ban-15 · không có lỗi". Ảnh: kiem_tra/v15_batdau_dt.png, v15_huongdan_dt.png.
- 20/11/2026 BẢN 16 app QC Sơ chế (`20/11 ban-16`, `BAN_SO 2026112010`; user: màn Hiện trường "chẳng có gì" + "gắn link database lên app để ai vào check"): (1) `hienTruong` trả thêm `gan_nhat` {ngay, luot} khi ngày xem 0 lượt — bảng "Xưởng ra bài trong ngày" nói rõ "sổ xưởng CHƯA GHI cho ngày này (app chép mỗi giờ — gần nhất có ra bài: dd/mm · N lượt)" + nút nhảy sang ngày đó (kiểm thật 20/11: ra bài 0, gan_nhat 19/11 · 71 lượt — số đúng thực tế, xưởng chưa ghi sổ, KHÔNG phải app sót). (2) Màn Bắt đầu thêm khối "Kho dữ liệu gốc (Google Sheet)": 2 link mở thẳng KHO CHÍNH + KHO TRUY XUẤT (target _blank; mở được hay không tuỳ quyền chia sẻ chủ file — tab NGUOI_DUNG có PIN, chỉ nên chia sẻ Người xem trong daidung.vn). Harness 3b bắt đúng 2 link mới chưa vào danh mục → đã thêm vào CẢ `kiem_tra/link_chung.csv` (dòng 41-42) lẫn file LINK CHUNG tab TAT CA LINK (STT 41-42; lần append đầu rơi nhầm vào dòng trống 2-3 trên tiêu đề — đã xoá, ghi lại đúng cuối bảng A47:H48). Kiểm: `_v16_ui.js` 4 DAT; toàn suite 314 máy chủ + giao diện 0 lỗi; ui_audit DAT HET; harness DAT HET; máy chủ thật "đang chạy 20/11 ban-16 · không có lỗi".
- 20/11/2026 BẢN 17 app QC Sơ chế (`20/11 ban-17`, `BAN_SO 2026112011`; user: "tương tác rất chậm"): ĐO THẬT bằng đồng hồ `ms` của doPost — máy chủ xử lý chỉ 0,3–0,7s nhưng MỖI vòng gọi Apps Script mất 2–5s (khởi động nguội + chuyển hướng Google, không giảm được từ phía mình) → sửa bằng NẠP TRƯỚC NỀN (nt_core, sau sanSang): mở app 2,5s thì tự mồi đệm các màn chính của vai (keHoachXuong tháng này · hienTruong hôm nay · dsPunch · +1 theo vai: QUAN_LY=bangDieuHanh, QC_VT=dsVatTu, còn lại=dsKeHoach), mỗi lệnh cách 250ms, lỗi im lặng; tham số TRÙNG tham số màn thật nên khoá đệm `nt_dem_v1|ten|daChon|email|args` khớp → chuyển tab hiện TỨC THÌ từ đệm (đệm <8s không gọi lại nên không gọi đôi với màn đang mở). Kiểm: kiem_web 24 DAT (bài mới: sau ~4s đệm có sẵn 3 khoá dù chưa bấm tab); hồi quy 291 máy chủ + UI chính + ui_audit DAT HET; máy chủ thật "đang chạy 20/11 ban-17". Chưa làm (nói rõ với user): độ trễ 2–3s của chính Apps Script với THAO TÁC GHI (Acc, lưu phiếu) vẫn còn — muốn nhanh hơn nữa phải làm UI lạc quan (hiện trước, gửi sau), để bản sau nếu user cần.
- 20/11/2026 BẢN 18 app QC Sơ chế (`20/11 ban-18`, `BAN_SO 2026112012`; user chụp màn Tra nguồn gốc: "click vào lk ra" — dòng dự án trong bảng "Kho hồ sơ truy xuất hiện có" không bấm được): mỗi dòng dự án thành NÚT (`data-ks-da`, cột đầu ghi "(bấm để kiểm hồ sơ)") → bấm là `hsKChon=tên; moTab('nap')` sang khối "Kiểm soát hồ sơ" với dự án CHỌN SẴN, `veLan→veHsKiem` tự chạy đối chiếu (thiếu MRIR / lệch heat / tấm không đạt) + cuộn tới `#hsKiem`; uỷ nhiệm click gắn trên document (an toàn với innerHTML vẽ lại). BẪY: chuỗi anchor trong _app_body là nháy kép THƯỜNG (patch_v12 dùng chuỗi JS nháy đơn), không phải `\\"`. Kiểm: `_v18_ui.js` 3 DAT; hồi quy 315 máy chủ + UI + ui_audit DAT HET; máy chủ thật "đang chạy 20/11 ban-18 · không có lỗi". Lưu ý: kiemTX lần đầu của dự án lớn ~30-40s (có chữ "Đang đối chiếu…", sau đó nhớ 6 giờ).
- 20/11/2026 BẢN 19+20 app QC Sơ chế (`20/11 ban-20`, `BAN_SO 2026112014`; user 3 tin liên tiếp: "k xem đc dữ liệu vật tư đầu vào" · "k xem được dữ liệu truy xuất" · bấm dự án "ra tùm lum"): XEM ĐƯỢC DỮ LIỆU TẠI CHỖ. (BẢN 19) màn Tra vật tư trống + dự án đang chọn CÓ hồ sơ nhà máy → khối "kho hồ sơ nhà máy của dự án này đang có X tấm MRIR · Y dòng" + nút Tra nguồn gốc / Kiểm hồ sơ (khớp dự án app ↔ tên kho TX bằng 3 đường: tên=mã · duAnTheoTenAH1(tên)=mã · tên=tên). (BẢN 20) API `trangTX(du_an, 'vt'|'ct', trang)` duyệt hồ sơ theo TRANG 50 dòng: máy chủ quét 1 lần cột du_an 4 tab lập CHỈ MỤC dòng của dự án (nhớ 6h khoá `TXTR_`+TX_REV), mỗi trang chỉ đọc đúng 50 dòng; UI: bấm dự án trong bảng kho → "Hồ sơ dự án <tên>" NGAY TRONG màn Tra: 2 nút chuyển bảng Vật tư đầu vào (MRIR) / Dòng truy xuất + ‹Trang trước/sau› + "Đối chiếu hồ sơ" (hành vi bản 18 cũ) thành NÚT PHỤ + "Về danh sách kho"; cột đầu đổi "(bấm để xem hồ sơ)". ĐO THẬT: Viola vt 425/9 trang (lần đầu 9s); Bison ct 101.319 dòng/2.027 trang — lần đầu lập chỉ mục 38s, trang sau máy chủ 1,1s. Kiểm: kiem_tx 86 (3 bài trangTX trên dữ liệu Wolf), `_v19_ui` 4 + `_v20_ui` 6 DAT, `_v18_ui` VIẾT LẠI theo đường mới (nút Đối chiếu) 3 DAT; toàn suite + ui_audit + harness DAT HET; máy chủ thật "đang chạy 20/11 ban-20 · không có lỗi".
- 21/11/2026 BẢN 21 app QC Sơ chế (`21/11 ban-21`, `BAN_SO 2026112101`; user chụp "SỔ TAY QC_LỖI CHẤT LƯỢNG THƯỜNG GẶP" của thaonm@daidung.vn: "mã lỗi sơ chế"): BỘ MÃ LỖI CHUẨN — chép tab `DM MÃ LỖI` (file CHỈ ĐỌC của phòng, id 1iKIPwvODhjCMjF0UVkgqbiGlgJJxnA_nboJp25BEgl4, xuất xlsx vì MCP Sheets không parse được range tên tab có dấu) thành bảng `MA_LOI` trong nt_core: 119 mã · 13 nhóm (MAT Vật liệu 10 · PRE Sơ chế 8 · DRW · FIT · DIM · WEL Hàn 20 · GRI · BLA · PAI · PAC · CHK · DOC · SAF; đổi bộ mã = cập nhật lại mảng rồi ra bản mới). Form Ghi lỗi hiện trường: 2 cấp "Nhóm lỗi" (mặc định Sơ chế) → "Mã lỗi" ("PRE-02 — Sai kích thước…"), có nhóm "Khác (bộ cũ)" giữ 8 loại cũ; lưu nguyên chuỗi vào PUNCH.loai_loi (KHÔNG đổi cột); `taoPunch` bỏ ép-về-"Khác" (nhận chuỗi ≤160 ký tự). Kiểm: `_v21_ui.js` 6 DAT (119 mã/13 nhóm, 2 cấp đổi theo nhóm, bộ cũ còn, lưu giữ nguyên mã); hồi quy toàn suite + ui_audit + harness DAT HET; máy chủ thật "đang chạy 21/11 ban-21 · không có lỗi".
- 21/11/2026 BẢN 22 app QC Sơ chế (`21/11 ban-22`, `BAN_SO 2026112102`; user: "xây dựng phát triển hết. Toàn bộ" — bắt đầu lộ trình 5 bản từ khảo sát HOC_HOI.md): QUÉT QR / MÃ VẠCH — nút QR ở 3 chỗ (thanh tìm đầu trang `#gQR`, màn Hiện trường `#knQR`, màn Tra `#txQR`); lớp phủ `moQuet` toàn màn hình dùng camera sau; ƯU TIÊN `BarcodeDetector` có sẵn (Android/Chrome, quét QR + code128/39/EAN13); máy không có → tự tải html5-qrcode 2.3.8 từ cdnjs LÚC BẤM (không phình trang), tải hỏng/không camera → toast "nhập tay" và tự đóng; `qrTachMa` bóc `#mã` từ link (QR in trên tấm nên ghi `…/soche.html#<heat|part>` — quét bằng app camera THƯỜNG cũng mở được hồ sơ nhờ cơ chế #mã có sẵn), link lạ không # thì bỏ; quét xong: Hiện trường đổ vào `#knQ`+bấm Tìm, nơi khác `quetRoiTra`→txTim. Lộ 3 hàm lên window cho bộ kiểm. Kiểm: `_v22_ui.js` 7 DAT (bóc mã, 3 nút, fallback mất mạng, quét giả lập BarcodeDetector trọn luồng); hồi quy + ui_audit + harness DAT HET; máy chủ thật "đang chạy 21/11 ban-22 · không có lỗi". CHƯA làm: trang in nhãn QR hàng loạt (chờ user cần).
- 21/11/2026 BẢN 23 app QC Sơ chế (`21/11 ban-23`, `BAN_SO 2026112103`; lộ trình "toàn bộ" mục ② — ③ XÁC NHẬN ĐÃ CÓ SẴN: phiếu/kiểm không đạt tự mở punch từ thiết kế gốc): PUNCH = NCR ĐẦY ĐỦ — bảng `NN_GOC` 8 nhóm nguyên nhân gốc chép từ SỔ TAY QC tab DM NGUYÊN NHÂN GỐC RỄ (DES/MAN/MAC/MET/MAT/ENV/INS/MGT); ĐÓNG punch bắt buộc chọn nhóm + ghi hành động khắc phục/phòng ngừa (máy chủ chặn, capNhatPunch DONG); lưu 2 CỘT CUỐI mới `PUNCH.nguyen_nhan_goc` ("MAC — Máy móc…") + `hanh_dong_kp` (caiDat tự thêm cột cuối, KHÔNG đổi cột cũ, punch cũ không bị đòi bổ sung); htmlPunch hiển thị 2 trường. Kiểm: kiem_gas 85 (3 bài mới: chặn thiếu NN, chặn thiếu HĐ, đóng đủ lưu đúng), kiem_ah1 cập nhật kỳ vọng 3 cột cuối, `_v23_ui.js` 4 DAT (khung đóng có 9 option + textarea, chặn tại chỗ, hồ sơ hiện NCR); hồi quy + ui_audit + harness DAT HET; máy chủ thật "đang chạy 21/11 ban-23 · không có lỗi".
- 21/11/2026 BẢN 24 app QC Sơ chế (`21/11 ban-24`, `BAN_SO 2026112104`; lộ trình "toàn bộ" mục ⑥ theo mẫu HOC_HOI.md): QUẢN CÔNG CỤ ĐO — 2 tab mới kho chính `CONG_CU` + `CC_GIAO_DICH` (chỉ-thêm, caiDat tự tạo); API dsCongCu (cờ qua_han) / luuCongCu / ccGiaoDich (MUON·TRA mọi vai QC; HIEU_CHUAN hạn mới·HONG·SUA_XONG: QUAN_LY/QC_VT); màn "Công cụ đo" (tab cc, menu mọi vai): 3 thẻ đếm, bảng tô đỏ quá hạn HC, mượn/trả 1 chạm, form HC xong + thêm/sửa công cụ; quét QR nội dung `CC-xxxx` nhảy thẳng vào màn lọc đúng dòng; CHẶN THIẾT BỊ QUÁ HẠN: phiếu thêm CỘT CUỐI `thiet_bi` + ô chọn trong mục Ghi chú của form phiếu — chọn công cụ quá hạn/hỏng → máy chủ không cho lưu (học quality-ms). BẪY MỚI GHI NHẬN: tiền tố id/data cũ `data-cc`/`fCC`/`ccLoai`/`ccLoi` đã thuộc khối CHỨNG CHỈ → khối công cụ phải dùng `data-cc-ma`/`fCCu`/`cu*` (3 lỗi so_heat do uỷ nhiệm data-cc cũ bắt nhầm nút Mượn). Kiểm: `_v24_ui.js` 7 DAT; kiem_ah1 cập nhật cột cuối phiếu lsx+thiet_bi; toàn suite + ui_audit (cả màn cc) + harness DAT HET; máy chủ thật ban-24 chạy, dsCongCu trả 0 (kho thật chưa khai công cụ — user vào màn Công cụ đo bấm "Thêm công cụ").
- 21/11/2026 BẢN 25 app QC Sơ chế (`21/11 ban-25`, `BAN_SO 2026112105`; lộ trình "toàn bộ" mục ④, học OpenMES/FieldOS): GHI-OFFLINE CÓ HÀNG ĐỢI — mất mạng mà bấm Acc nhanh / Ghi lỗi → thao tác XẾP HÀNG `nt_doi_v1` trong máy (goiMayChu bắt lỗi MAT_MANG cho DOI_DUOC={accNhanh,taoPunch}, trả {xep_hang,cho}); toast "ĐÃ XẾP HÀNG (N chờ gửi), có mạng app tự gửi"; nút chỉ báo `#choGui` "N chờ gửi" trên thanh tiêu đề (bấm = gửi ngay), sự kiện nt-doi/nt-doi-loi; gửi lại TUẦN TỰ khi online + nhịp 30s + lúc mở app; máy chủ TỪ CHỐI 1 thao tác (lỗi nghiệp vụ) → bỏ khỏi hàng + toast đỏ nêu rõ, mất mạng giữa chừng giữ hàng; localStorage đầy (ảnh to) → không xếp được, rơi về báo lỗi cũ. Kiểm: kiem_web 26 DAT (2 bài mới chạy TRỌN VÒNG trên trang GitHub thật + máy chủ giả lập: sập → xếp hàng + chỉ báo, mở lại → Sheet có dòng OFF-01, chỉ báo ẩn); hồi quy toàn suite + ui_audit + harness DAT HET; máy chủ thật ban-25 "không có lỗi".
- 21/11/2026 BẢN 26 app QC Sơ chế (`21/11 ban-26`, `BAN_SO 2026112106`; lộ trình "toàn bộ" mục ⑤ THU GỌN — app chưa có kho bản vẽ PDF nên chấm trên ẢNH CHỤP): CHẤM VỊ TRÍ LỖI LÊN ẢNH — form Ghi lỗi có ảnh → nút "Chấm vị trí lỗi lên ảnh" (`#glCham`, kiểm ẩn/hiện mỗi 0,5s theo bộ ảnh) → màn chấm toàn màn hình `moChamAnh` (canvas đúng kích thước ảnh gốc → toạ độ không lệch khi màn nhỏ; chạm = chấm đỏ + số tự tăng; Hoàn tác / Huỷ / Lưu; Lưu chưa chấm bị chặn) → ảnh đã chấm THÊM vào bộ (tên `cham-<gốc>`, GIỮ ảnh gốc kiểu snagflow, trần 6 ảnh giữ cái mới). Kiểm: `_v26_ui.js` 5 DAT (nút ẩn/hiện, chấm 2 điểm ra ảnh mới khác gốc, chặn lưu rỗng, Huỷ); hồi quy toàn suite 323 máy chủ + UI + ui_audit + harness DAT HET; máy chủ thật ban-26 "không có lỗi". === LỘ TRÌNH "TOÀN BỘ" HOÀN TẤT: ①QR(22) ②NCR(23) ③tự-sinh(có sẵn) ⑥công cụ đo(24) ④offline(25) ⑤chấm ảnh(26). Còn treo cho user: khai công cụ đo thật vào màn mới; in nhãn QR hàng loạt nếu cần; BISON_U2/VIOLA_TED/bedplate; GOI NGUON đóng gói lại (đang ban-8, đã tới ban-26 — NỢ cổng 7 skill, làm khi user rảnh duyệt).
- 21/11/2026 BẢN 27 app QC Sơ chế (`21/11 ban-27`, `BAN_SO 2026112107` + BỘ NẠP `21/11 bo-nap-3`; user: "truy xuất + hiện trường load rất chậm — kiểm tra sâu"): TỐI ƯU THEO SỐ ĐO (đo trước: mã MỚI 15,8s vì TextFinder cả dải 6 cột × 170k dòng; cứ hết đệm 10' có 1 người chịu 9s). (1) QUÉT THEO ĐỢT CỘT ƯU TIÊN trong `timKhoaTXCap` (TX_CHI_TIET, mã thường): k_part → k_heat+k_tam (dải liền) → đủ 6 cột; mỗi đợt THAY THẾ nên không sinh trùng; `timKhoaTX` nhận chiCot MẢNG CỘT LIỀN KỀ. ĐO SAU: part mới 9,8s (tx-quet 7,4s) · heat mới 6,4s (tx-quet 4,6s). (2) TRIGGER GIỮ ẤM 10 phút: `giuAmKho` (gọi hienTruong + keHoachXuong như 1 người dùng → chịu lượt nguội thay mọi người); tự cài qua `camGiuAm` trong doPost NHƯNG CHỈ KHI bộ nạp ≥ bản 3 (property BONAP_SO — trigger gọi hàm CẤP DỰ ÁN BoNap, app nạp động không có → BoNap bo-nap-3 thêm shim `giuAmKho()` + tự ghi BONAP_SO=3; BẪY KIẾN TRÚC ghi nhận: MỌI hàm trigger mới đều cần shim trong BoNap). File dán: Drive "BO NAP ban 3 - dan de bat giu am (21-11).txt" — USER PHẢI DÁN đè BoNap trong trình soạn Apps Script (1 lần); chưa dán thì app chạy như cũ, không lỗi. (3) UI: màn Tra hiện NGAY khung chờ nhấp nháy + đếm giây + câu "lần đầu với mã mới app quét ~195.000 dòng"; tôn trọng prefers-reduced-motion. Kiểm: kiem_tx 89 (3 bài đợt-cột: MTC/cấu kiện/heat vẫn ra), kiem_web 27 (bài trigger: shim + property + everyMinutes(10) + giuAmKho chạy), `_v27_ui.js` 4 DAT (bài kiểm phát hiện txMo gọi truyXuatTX lần 2 → chờ 2×); toàn suite + ui_audit + harness DAT HET; máy chủ thật ban-27 "không có lỗi".
- 22/11/2026 BẢN 28 app QC Sơ chế (`22/11 ban-28`, `BAN_SO 2026112201`; user chụp màn "Vật tư đã nghiệm thu" trống trơn + MÁY CÒN BAN-21 dù máy chủ ban-27 — kiểm thật: ?ui=1 vẫn phát ban-27/447KB chuẩn, chỉ là cơ chế "tải nền, lần mở sau mới dùng" khiến user kẹt): (1) GỘP khối gợi ý "kho hồ sơ nhà máy của dự án này có X tấm · Y dòng" thành HÀM CHUNG `goiYKhoTX(elId, soCo)` (khối inline bản 19 rút về gọi hàm — hết bản sao); màn Vật tư đã nghiệm thu trống phân biệt rõ "app chưa khai tấm nào" ↔ "lọc không khớp" + khối gợi ý `#vtKhoTX`. (2) NÚT NỔI "Có bản mới (ban-xx) — bấm để dùng ngay" (location.reload) khi sự kiện `nt-ban-moi` bắn, thay toast 4 giây dễ lỡ — hết cảnh phải dặn "đóng mở 2 lần". Kiểm: `_v28_ui.js` 5 DAT (trống chỉ đường, hàm gộp vẫn chạy ở màn tv, nút nổi); hồi quy toàn suite + ui_audit + harness DAT HET; máy chủ thật ban-28 "không có lỗi".
- 29/11/2026 BẢN 29 app QC Sơ chế (`29/11 ban-29`, `BAN_SO 2026112901`; user: "XƯỞNG K CẬP NHẬT HAY SAO"): ĐIỀU TRA — app đứng ở 19/11 vì 2 lớp: (1) sổ xưởng KHÔNG có ngày ra bài 20–25/11 (xưởng điền DỒN "26/11/26" cho cả loạt + nhiều dòng cuối chưa điền ngày); (2) TRIGGER dongBoAH1 hằng giờ CHẾT IM LẶNG sau 25/11 14:36 (_DEM dong_bo_ah1.luc đứng) nên đợt điền 26/11 không bao giờ về kho (AH1_CAT dòng mới cột ngay_ra_bai rỗng theo đúng trạng thái nguồn LÚC 25/11). Sửa: `tuVaDongBo()` trong doPost (kiểm ≤1 giờ/lần, cache TUVA_AH1): mốc dong_bo_ah1 CŨ QUÁ 2 GIỜ → xoá trigger dongBoAH1 cũ, cài lại everyHours(1) + 1 trigger after(60s) CHẠY BÙ ngay — mở app là hệ tự lành, không cần dán lại BoNap (shim dongBoAH1 có sẵn từ đầu). Ghi chú thêm: tu_cap_nhat báo LOI "chưa bật Apps Script API" từ 19/11 (cơ chế tự-cập-nhật-mã riêng, không ảnh hưởng dữ liệu — muốn dùng thì user bật API theo thông báo). Kiểm: kiem_web 28 DAT (bài mới: gieo mốc cũ 3h + xoá trigger → doPost tạo lại everyHours+after60s); hồi quy + ui_audit + harness DAT HET; đã kích thật trên máy chủ, đang chờ lượt chạy bù xác nhận dữ liệu 26/11 về.
- 29/11/2026 BẢN 29b+30+30b app QC Sơ chế (`29/11 ban-30b`, `BAN_SO 2026112904`; tiếp sự cố "XƯỞNG K CẬP NHẬT"): TRUY RA LỖI THẬT bằng đường gọi tay mới `dongBoAH1Tay` (chỉ QUAN_LY; 29b — phải NỚI chốt "Không có chức năng" ở apiGoi như dongBoTX): "File nguồn … không còn tab '1. Kế hoạch cắt theo lệnh'" — XƯỞNG TÁCH TAB THEO NĂM ("… 2026" + "… 2027" khung copy) hôm 25/11 → dongBoAH1 throw → trigger chết lặp. (BẢN 30) docNguonChiDoc gộp mọi tab cùng tiền tố → SAI: tab 2027 là KHUNG COPY nên lệnh NHÂN ĐÔI (471 lệnh ảo) → (BẢN 30b) CHỌN ĐÚNG 1 TAB: đúng tên → như cũ; không có → tab "<tên> <năm hiện tại>", rồi năm lớn nhất < năm nay, rồi tab tiền tố đầu; lỗi liệt kê DANH SÁCH tab hiện có. Lưu ý vận hành: lượt chép bị resume (AH1_TIEP) có thể bỏ qua bảng đầu trong 1 lượt — chạy thêm 1 lượt là đủ. KẾT QUẢ THẬT sau chép bù: AH1_CAT 3.586 dòng (CÓ đợt điền dồn 26/11: 204 lượt · 27,21 t), AH1_LSX 4.520 (hết nhân đôi, 238 lệnh · 1.224,6 t). ⚠ UNKNOWN — NEED USER CONFIRMATION: tab 2026 MỚI của xưởng báo "đã cắt" chỉ 13,7 t (trước sự cố 847 t) — có vẻ xưởng reset/đổi cột khi tách tab, cần user hỏi xưởng, app chỉ phản chiếu nguồn. Kiểm: kiem_ah1 105 (2 bài tách-tab-năm), toàn suite + harness DAT HET; máy chủ thật ban-30b, trigger hằng giờ đã được tuVaDongBo cài lại.
- 30/11/2026 BẢN 31 app QC Sơ chế (`30/11 ban-31`, `BAN_SO 2026113001`; user chụp màn Tra nguồn gốc: chọn dự án WOLF SUMMIT nhưng tra SS469 ra hồ sơ VIOLA + BISON — "tìm 1 dự án ra 2 dự án", "k biết cái nào đúng sai", "k có heat no làm sao truy xuất đc khi nhiều part mark trùng tên"): TRUY XUẤT TÔN TRỌNG DỰ ÁN ĐANG CHỌN — lọc trong `NT.API_GOC.truyXuatTX` SAU cache TXQ_ (cache giữ dòng quét thô dùng chung, lọc theo daChon từng yêu cầu), matcher 3 đường như goiYKhoTX bản 28; một phần kết quả thuộc dự án đang chọn → chỉ hiện phần đó + trường `loc` (đếm dòng ẩn + tên dự án bị ẩn) → UI in "Đang lọc theo dự án X — đã ẩn N dòng (…)" + nút `data-tx-tatca` "Xem tất cả dự án" (về Tất cả dự án rồi tra lại); mã HOÀN TOÀN thuộc dự án khác → GIỮ NGUYÊN kết quả + cờ `khac_da` → banner "⚠ Mã này KHÔNG thuộc dự án đang chọn" (phát hiện dùng chéo, không im lặng). SỬA KÈM: đường nhanh `apiNhanhTX` trước đây KHÔNG nạp DU_AN nên datNguCanh tự xoá daChon → nạp DU_AN cho `truyXuatTX` (Code_TX.gs). PART TRÙNG TÊN: dòng kết quả tìm part AH1 nói rõ "N LSX khác nhau — trùng tên part, định danh bằng CODE"; màn part thêm chú dẫn CODE (duy nhất từng lượt cắt) khi danh mục trải >1 LSX. Patch: `patch_v31_nguon.py` (áp 1 lần) + `patch_v31_ui.py` (nối chuỗi xay.sh sau patch_v28_ui). Test: kiem_tx 94 (3 bài server fast-path + 2 bài NT core trộn 2 dự án), `_v31_ui.js` 5; hồi quy kiem_gas 85 · kiem_ah1 105 · kiem_nap 23 · kiem_web 28 · kiem_giao_dien 21 · _tx_ui 12 · _v18/19/20/27/28 — tất cả 0 LOI; ui_audit _w_app.html DAT HET. Drive: `Code.gs - QC SO CHE - 30-11 ban-31.txt`. CHỜ USER: dán BoNap-3 (bật giữ ấm), hỏi xưởng cột "đã cắt" tab 2026 (13,7t vs ~847t).
- 24/12/2026 BẢN 32 + 32b app QC Sơ chế (`24/12 ban-32`, máy chủ `24/12 ban-32b`, `BAN_SO 2026122401`; user: màn Kế hoạch cắt tháng 12 toàn 0 + chọn một dự án mà tra part ra dòng của dự án khác): (1) ĐO THẬT — sổ lệnh của xưởng không có lệnh nào kết thúc sau 27/11 nên tháng 12 trống là do nguồn, app không hỏng; sửa: tháng ĐANG CHẠY hiện thêm lệnh TRỄ chưa cắt xong của tháng liền trước (cờ `tu_truoc`, dòng đếm ghi "gồm N lệnh TRỄ chuyển từ tháng trước"); tháng đã qua giữ nguyên (T11 trước = sau). 32b: đường nạp nhanh máy chủ `napAH1KeHoachXuong` lọc theo tháng trước khi vào lõi → nới sang tháng liền trước, khoá đệm đổi `KHX32_`. (2) `timAH1` tôn trọng dự án đang chọn khi tra theo TÊN part / CODE (tra theo SỐ LỆNH không lọc); trả `an:{so,du_an[]}`; giao diện báo "đã ẩn N dòng sổ xưởng AH1…" + nút Xem tất cả dự án. (3) `docNguonChiDoc`: nối thêm tab cùng tiền tố nếu KHÔNG phải khung copy (số lệnh trùng ≤ 10%). LƯU Ý: nội dung tab năm 2027 của xưởng đổi liên tục giữa các lần đọc → hiện không được nối; UNKNOWN — cần hỏi xưởng tab đó dùng làm gì. (4) User đưa thêm nguồn mới của xưởng (file dữ liệu cắt có thêm số sơ đồ cắt, ngày cắt, máy cắt, ca) — CHƯA nối, là việc bản 33; chỉ được đọc file sheet, không gọi web app của xưởng. MẤT NGUỒN: container đổi, thư mục mã nguồn + bộ test cũ không còn; bản 32 vá trực tiếp trên file bản 31 tải từ Drive (tách → vá → ghép, kiểm đảo ngược giống hệt). Kiểm đã chạy: bài mới t_v32 17 DAT (trình duyệt thật, 0 lỗi console) · t_tab 14 DAT · node --check · ui_audit soche_app.html DAT HET · harness --nhanh DAT HET. KHÔNG chạy được các bộ kiem_gas / kiem_ah1 / kiem_tx / kiem_web (đã mất) → NỢ dựng lại bộ nguồn + bộ kiểm và đóng gói nguồn mới.
- 24/12/2026 BẢN 33 app QC Sơ chế (`24/12 ban-33`, `BAN_SO 2026122402`; user: "Nối DATA-AH1"): danh mục chi tiết AH1 nay chép từ file dữ liệu cắt của xưởng (tab `Data`, tiêu đề dòng 3, dữ liệu từ dòng 4) — CHỈ ĐỌC nguồn, ghi vào kho mình; nguồn cũ giữ làm dự phòng (`duPhong`, tự dùng khi không mở được nguồn mới). Thêm 4 cột ở CUỐI tab `AH1_CHI_TIET` của kho mình (26 cột cũ giữ nguyên vị trí): `so_no` (số sơ đồ cắt), `ngay_cat`, `may_cat_tt` (máy cắt thực tế, khác `may_cat` kế hoạch), `ca_may`. Bộ đồng bộ tự nới cột + ghi lại tiêu đề tab của mình; đổi nguồn thì chép lại ngay (thuộc tính `AH1_CT_NGUON`), sau đó vẫn 20 giờ 1 lần. `timTrongTab` đọc tối đa số cột tab đang có. Giao diện: bảng "Danh mục chi tiết AH1" thêm cột "Sơ đồ cắt" + "Thực tế cắt" (Đã cắt ngày · máy · ca / "Chưa ghi ngày cắt"); kho chưa có dữ liệu cắt thì không hiện 2 cột. Kiểm: t_cot 6 DAT (tiêu đề thật) · t_v33 7 DAT · t_v32 17 DAT · t_tab 14 DAT · ui_audit soche_app.html DAT HET · harness --nhanh. CHƯA làm: tra theo số sơ đồ cắt, đưa ngày cắt vào màn Hiện trường / Kế hoạch (cần user chốt nghiệp vụ "ra bài" ≠ "đã cắt"). 33b (máy chủ): `henChayTiep` hết chỗ lịch hẹn (tối đa 20) → tự dọn lịch `dongBoAH1` cũ, đặt lại lịch mỗi giờ rồi hẹn tiếp.
- 24/12/2026 BẢN 34 app QC Sơ chế (`24/12 ban-34`, `BAN_SO 2026122403`; user chốt "ĐƯA HẾT"): NGÀY CẮT THẬT (cột `ngay_cat` trong tab `AH1_CHI_TIET` của kho mình) đưa vào 2 màn. (1) Kế hoạch cắt: lệnh nào xưởng có ghi số sơ đồ / ngày cắt thì đã cắt = kế hoạch × (kg chi tiết đã có ngày cắt / kg tổng), còn tồn = phần còn lại, tình trạng tính lại (cắt đủ → XONG dù sổ kế hoạch ghi Trễ); lệnh không có theo dõi giữ số sổ kế hoạch; mỗi lệnh trả `nguon_cat`, `so_ct`, `so_cat`, `cat_cuoi`; KPI ghi "N/M lệnh theo ngày cắt thật"; bảng chép Excel thêm 3 cột. (2) Hiện trường: kho có ngày cắt → lượt cắt trong ngày + danh sách "đã cắt, chưa nghiệm thu" lấy theo ngày cắt (tấn = SL × KL 1 tấm), nhãn đổi "Xưởng đã cắt"; kho chưa có → theo ngày ra bài như cũ; màn ghi rõ đang dùng nguồn nào. Máy chủ: `tongCatThatAH1` (tổng theo lệnh, đệm 15 phút), `napCatThatNgay` (dòng theo khoảng ngày, đệm 5 phút) — chỉ đọc tab của mình; ngày cắt chuẩn hoá yyyy-mm-dd lúc chép. Kiểm: t_mc 6 DAT · t_v34 15 DAT · t_v32 17 · t_cot 6 · t_tab 14 · ui_audit DAT HET. Số thật 24/12: T11 đã cắt 902,9t / 1.651,0t (trước: 13,7t), 144 lệnh xong; T12 còn 170 lệnh trễ · tồn 748,1t; Hiện trường 22/12 = 300 chi tiết · 77,43t, 23/12 = 160 chi tiết · 13,65t. HẠN CHẾ: lần mở đầu (chưa có đệm) Kế hoạch ~40 giây, Hiện trường ~15–20 giây → việc tiếp: tính sẵn lúc đồng bộ.
- 24/12/2026 MÁY CHỦ `24/12 ban-35` app QC Sơ chế (chỉ máy chủ, giao diện giữ `BAN_SO 2026122403`; user: "Tăng tốc hai màn"): TÍNH SẴN số ngày cắt lúc đồng bộ vào 2 tab phụ của kho mình — `AH1_TONG_CAT` (mỗi lệnh 1 dòng: số chi tiết, số đã cắt, kg tổng, kg đã cắt, có theo dõi, ngày cắt cuối) và `AH1_CAT_NGAY` (các chi tiết có ngày cắt trong 45 ngày gần nhất; mốc lưu ở thuộc tính `AH1_CN_TU`). `tinhSanCatAH1` chạy cuối `dongBoAH1That` khi danh mục vừa chép lại (cờ `AH1_TH_CAN`) hoặc chưa có tab; lượt nào đã chạy quá 150 giây thì để lượt sau. `tongCatThatAH1` / `napCatThatNgay` đọc tab tính sẵn trước, khoảng ngày cũ hơn 45 ngày hoặc chưa có tab thì quét cả bảng như bản 34. Ghi đè tại chỗ, không xoá / tạo lại tab. Kiểm: t_ts 7 DAT (đọc tab tính sẵn GIỐNG HỆT cách quét, số ô đọc giảm > 10 lần) · t_mc 6 · t_cot 6 · t_tab 14. Số thật trước = sau (T11 902,9t / tồn 748,1t / 144 xong; T12 170 lệnh trễ; 22/12 = 300 chi tiết · 77,43t; 23/12 = 160 · 13,65t). Tốc độ đo thật: Kế hoạch cắt lần đầu ~12 giây (trước ~40), có đệm 2,5–5 giây; Hiện trường lần đầu 4–10 giây (trước 15–20), có đệm ~2 giây. GẶP 1 LẦN: lượt tính sẵn đầu tiên trả lỗi "Service Spreadsheets timed out" ngay sau khi chép 180 nghìn dòng; chạy lại thì xong (5.211 lệnh) — nếu lặp lại cần chia nhỏ lô ghi.
- 29/12/2026 NẠP SKILL (user duyệt): `.claude/skills/diagnosing-bugs/` từ mattpocock/skills (MIT, commit 558baad, giữ nguyên nội dung). Skill `soche-kiem-soat` cập nhật kiến trúc tới bản 35, ghi rõ mã nguồn + bộ kiểm cũ đang thiếu, bỏ số chuẩn cố định tháng 11 (thay bằng đo trước/sau trên máy chủ thật), thêm mục 4B quy tắc bài kiểm. CLAUDE.md mục 4E thêm chỉ dẫn. Không đổi mã app, không đổi trang web.
- 20/12/2026 (user: "lưu repo này lúc cần" — `petergpt/cpp-3d-styles`): thêm skill ghi nhớ `.claude/skills/code-to-video-cpp/` (SKILL.md + NGUON.txt, KHÔNG chép 55 MB nội dung) + mục 4F CLAUDE.md. Lúc cần làm video 3D bằng C++ thì tải repo vào thư mục tạm. Không đụng mã ứng dụng.
- 20/12/2026 (user: "nạp luôn để dùng" — `KKKKhazix/khazix-skills`): chép 7 skill (leader, neat-freak, hv-analysis, agent-cast, storage-analyzer, aihot, khazix-writer; ~0,5 MB, MIT, bản 1.4.3) vào `.claude/skills/`, thêm câu `[VI]` đầu mô tả, `NGUON.txt` từng thư mục, mục 4G CLAUDE.md (luật dự án đứng trên skill ngoài). Đã đọc mã kèm theo: không gọi mạng lạ; bỏ bộ tự cài của aihot. Không đụng mã ứng dụng.
- 20/12/2026 (user gửi link `JuneYaooo/rea-video`, không ghi chú — làm như 2 lần trước): chép thư mục skill `rea-video` (124 KB, Apache-2.0) vào `.claude/skills/rea-video/` + câu `[VI]` + `NGUON.txt` + mục 4H CLAUDE.md. Lệnh `rea-video` CHƯA cài (cài lúc cần, ngoài repo). Không đụng mã ứng dụng.
- 20/12/2026 (user gửi link `tt-a1i/archify`, không ghi chú): skill vẽ sơ đồ HTML nặng 29 MB nên CHỈ lưu bản ghi nhớ `.claude/skills/archify/` (SKILL.md + NGUON.txt) + mục 4I CLAUDE.md; lúc cần tải vào thư mục tạm. Không đụng mã ứng dụng.
- 20/12/2026 (user: "Gộp và lưu autoclip" — `zhouxiaoka/autoclip`): ứng dụng máy tính cắt clip, 187 MB → CHỈ lưu bản ghi nhớ `.claude/skills/autoclip/` (SKILL.md + NGUON.txt) + mục 4J CLAUDE.md. Gộp cả bản ghi nhớ archify vào main. Không đụng mã ứng dụng.
- 20/12/2026 (user: "Nạp teardown" — `elvarofficial/teardown`): chép skill mô phỏng máy 3D (1,3 MB, MIT, bỏ 14 MB ảnh minh hoạ) vào `.claude/skills/teardown/` + câu `[VI]` + `NGUON.txt` + mục 4K CLAUDE.md. Lần đầu dùng cần `npm install` trong thư mục skill (không commit `node_modules/`). Không đụng mã ứng dụng.
- 20/12/2026 (user: "Nạp cả 11 skill" — `iOfficeAI/OfficeCLI`): chép 11 skill làm file Word / Excel / PowerPoint (2,2 MB, Apache-2.0) vào `.claude/skills/` + câu `[VI]` + `NGUON.txt` + mục 4L CLAUDE.md. Lệnh `officecli` CHƯA cài (cài lúc cần, hỏi user trước, ngoài repo); chưa có lệnh thì dùng skill xlsx / docx / pptx có sẵn. Không đụng mã ứng dụng.
- 29/12/2026 (user gửi link `mattpocock/skills`, không ghi chú): repo có 40 skill, đa số cho lập trình TypeScript / cần hệ thống ticket nên CHỈ chép 4 skill (`grilling`, `to-questionnaire`, `diagnosing-bugs`, `prototype`; MIT) — khi gộp main 30/12 thì 3 skill đầu đã được chat khác nạp nên giữ bản trên main, chỉ thêm `prototype` — vào `.claude/skills/` + câu `[VI]` + `NGUON.txt` + mục 4M CLAUDE.md. Không đụng mã ứng dụng.
- 30/12/2026 `ban_do_qc.html` (user: "Sửa trang Bản đồ QC"): (1) lịch sản xuất tab Mô phỏng: ô chữ trắng nay nền đậm 0,82–1 (trước 0,55–1, theme sáng tương phản thấp nhất 2,69 → 4,67), càng nhiều vẫn càng đậm; (2) nút "Quay về Dashboard" cao 44px trên điện thoại (chỉ trang này; `mot_link.js` dùng chung không đổi). Không đổi số liệu.
- 30/12/2026 `phan_bo_nhan_su.html` (user: "Sửa Phân bổ nhân sự"): ui_audit 570 lỗi → 0 ở cả 4 chế độ team, phụ lục mở, hộp giao QC mở. Chữ xám nhạt đậm lên (`--mut`, `.zero`, `.src`, `.lnut.ch`, `.qcn.np`, chữ xám trên thanh xanh), mũi tên ➜ → "→", nút đóng ✕ → × có nhãn, 3 ô định mức có aria-label, nút / ô nhập cao 44px trên điện thoại (`@media screen`, không vào bản in). Chữ + số trên trang và chữ trong PDF trước = sau, số trang in giữ nguyên (8/7/6/6). Thêm trang vào danh sách mặc định của `ui_audit.js`. CHƯA sửa (lỗi bố cục có sẵn): trên điện thoại bảng mục 1 chồng chữ ở cột Xưởng, tên QC bị tràn ô ở sơ đồ.
- 30/12/2026 `phan_bo_nhan_su.html` (user: "Sửa chồng chữ"): sửa bố cục điện thoại, chỉ trong `@media screen and (max-width:700px)`: bảng mục 1 + phụ lục A + bảng hệ số độ khó vuốt ngang (cột Xưởng đứng yên), sơ đồ mỗi khâu QC / tổ một dòng, mục 3 mỗi người một dòng, lề trang hẹp lại. Bọc `#tDA` trong `#cuonDA.cuon`, `#tCD` thêm lớp `cuon`. Bài kiểm mới `kiem_tra/kiem_tran_chu.js` (320/375/414 px × 4 chế độ team; trước 12/12 lỗi, sau 0), là bước 7 của harness. Ảnh máy tính 1400px và bản in PDF (Toàn phòng, Kích thước) trùng từng điểm ảnh với bản cũ.
