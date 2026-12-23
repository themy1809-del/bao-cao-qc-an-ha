# PROJECT_STATUS.md
# Cập nhật: 02/11/2026 — soát giao diện ui-ux-pro-max (doc.html theme tối, qc.html 11 tab, Doc Control) + PDF tháng 10

## STATUS

### DONE
**Hệ 3 — 23/12/2026: `chup_qc.html` V24 — GIAO DIỆN MỚI ĐÃ ÁP (user: "Duyệt áp vào app").** Lớp `<style id="v24">` + `veHero` + khối `.hmHero` chép từ bản mẫu; đã xoá `chup_qc_mau.html`. Chức năng không đổi. Đã kiểm s20–s24, ui_audit, harness --nhanh.

**Hệ 3 — 22/12/2026: `chup_qc_mau.html` — BẢN MẪU giao diện cao cấp V24, CHỜ DUYỆT (user: "Xem phát triển cao cấp đi", "Nâng cấp cao hơn đi").** Trang riêng để user thử trên điện thoại; `chup_qc.html` KHÔNG đổi. Khác bản thật: đầu trang xanh đậm, lời chào + trạng thái gửi + vòng tiến độ dự án, thẻ nổi, ô mã cấu kiện có khung, nút chụp đỏ Đại Dũng, hiệu ứng chạm / chuyển màn. Là app chạy thật (ảnh chụp vẫn gửi máy chủ), không tự cập nhật, không cài ra màn hình chính. User duyệt thì chép lớp `<style id="v24mau">` + `veHero` + khối `.hmHero` sang `chup_qc.html` rồi xoá trang mẫu. ui_audit trang chủ / chọn dự án / cài đặt DAT HET; màn Tiến độ còn 1 nút < 44 px có sẵn ở bản thật.

**Hệ 3 — 22/12/2026: `chup_qc.html` V23 — ẢNH NGANG (user: "tôi muốn nhận ảnh xoay ngang").** Hướng ảnh theo cảm biến trọng lực (chúc máy xuống thì giữ hướng gần nhất), nút Dọc / Ngang báo hướng đang lưu và đổi tay khi máy nằm ngửa hoặc không có cảm biến; màn camera có bố cục riêng khi trình duyệt tự xoay ngang. Đã kiểm s24 (Android + iPhone giả lập, soi điểm ảnh đúng chiều), s21–s23, ui_audit, harness --nhanh. Chưa thử trên điện thoại thật.

**Hệ 3 — 22/12/2026: `chup_qc.html` V22 — ĐÈN PIN + ZOOM (user: "app chụp không có đèn pin, chức năng zoom").** Nút đèn pin (tuỳ trình duyệt có hỗ trợ `torch`; đóng camera là tắt). Zoom 1× / 2× / 3× / 5× (0,5× nếu máy có ống góc rộng) + chụm 2 ngón; bản cũ mỗi lần bấm + chỉ tăng 1 `step` của máy nên gần như không thấy. Mọi chế độ camera đặt ở một hàm `apCam()`. Đã kiểm giả lập 3 loại camera (s23), s21 / s22, ui_audit màn camera, harness --nhanh DAT HET. Chưa thử trên điện thoại thật.
**Tên ảnh trên Drive theo cấu kiện:** user chạy mã riêng trong tài khoản chứa ảnh (không commit vì có khoá), tên `Mã_DựÁn_HạngMục_NgàyGiờ_STT.jpg`, tự đổi 10 phút/lần.

**Hệ 3 — 22/12/2026: `chup_qc.html` V21 — MỞ NHANH (user: "mở app lên chụp đợi phải 5s, quá lâu").** `sw_chup.js` mở ngay bản lưu trong máy, tải bản mới ngầm (dữ liệu SPM mới hiện ở lần mở kế tiếp); riêng yêu cầu `?ban=` vẫn mạng trước nên app vẫn tự lên bản mới. Camera được mở sẵn khi sắp chụp (chỉ khi đã cấp quyền) và giữ 25 giây sau khi đóng, ẩn app thì tắt ngay. Đo giả lập mạng chậm + CPU chậm 4x: sẵn sàng ~2,4 giây → ~0,45 giây. Đã kiểm: s21 / s22 (lên bản mới, mất mạng, tắt camera) 0 lỗi JS, harness --nhanh DAT HET. Chưa đo trên điện thoại thật.

**Hệ 3 — 22/12/2026: `chup_qc.html` V20 — BỚT THAO TÁC (user: "Duyệt, phát V20").** Giữ nút chụp = chụp liên tục (~0,9 giây/ảnh, tối đa 20 ảnh/lần giữ, thả tay là dừng); tối đa 3 mã kế tiếp cùng bản vẽ / nhóm chưa chụp trên máy đó, 1 chạm là đổi; nhớ cấu kiện đang chụp trong ngày theo dự án (`cqCK`). Đã kiểm: s20 / s21 (chặn mạng tới máy chủ) 0 lỗi JS, ui_audit màn camera + harness --nhanh DAT HET. Chưa thử trên điện thoại thật.

**Hệ 3 — 22/12/2026: `chup_qc.html` V19 — 3 ĐIỂM BẮT BUỘC (user: "Sửa 3 điểm", "chọn tên QC làm 1 lần ghi nhớ").** (1) Tên người chụp chọn từ danh sách người dùng của máy chủ, 1 lần, máy nhớ; không có thì nhập tay. (2) Bỏ hạng mục "Tự động", phải chọn Fit-up / Hàn / Sơn / Final (ảnh cũ không hạng mục vẫn đọc được). (3) Phải có mã cấu kiện; ảnh chung bấm nút riêng "Chụp chung dự án"; nút chụp trong camera cũng chặn. Đã kiểm: s19 / s20 (chặn mạng tới máy chủ) 0 lỗi JS, ui_audit 3 trạng thái mới + harness --nhanh DAT HET. Chưa thử trên điện thoại thật.

**Hệ 3 — 22/12/2026: `chup_qc.html` V18.1.** Màn admin hiện mã cấu kiện: app gửi mã ở trường `unit` nhưng `listReports` trả về ở `gate`. Đã xác minh ảnh gửi từ app nằm trên Drive `themy1809@gmail.com` (ảnh gốc, tên `IMG_<ngày>_<giờ>_1.jpg`).

**Hệ 3 — 22/12/2026: `chup_qc.html` V18 — MÀN ADMIN "THEO DÕI QC CHỤP ẢNH".** User: "Tôi là admin có quyền xem hết được và theo dõi QC có chụp hình không" + "lấy theo máy chủ FieldSnap cũ". Cài đặt → Quản trị: đọc `listReports` + `projectsFull` của máy chủ FieldSnap (CHỈ ĐỌC): người đã chụp / chưa chụp theo Hôm nay, Hôm qua, 7, 30 ngày, tất cả; lọc người / dự án; chi tiết có link ảnh Drive; In PDF; chép tóm tắt. (Đính chính V14: máy chủ CÓ lệnh tra cứu là `listReports`.) HẠN CHẾ BẢO MẬT: khoá API nằm trong trang công khai, máy chủ chưa đặt PIN quản lý (`verifyPin` trả open) → ai có link cũng xem được. LƯU Ý: các bài thử V16–V17 không chặn mạng nên đã đăng ký tên thử ("Nguyễn Văn Test", "A") vào danh sách người dùng của máy chủ; bài thử sau phải chặn `script.google.com`.

**Hệ 3 — 22/12/2026: `chup_qc.html` V17 — NÚT TRANG CHỦ.** User: "k có chức năng quay trang chủ". Tab "Chụp" đổi nhãn thành "Trang chủ"; thanh dưới hiện cả ở màn Chọn dự án. Đã kiểm: s17 0 lỗi JS, ui_audit DAT HET, harness --nhanh DAT HET.

**Hệ 3 — 21/12/2026: `chup_qc.html` V16 — CHỌN DỰ ÁN KHI MỞ APP, TÌM DỰ ÁN, NHỚ TÊN.** User: "Mở lên là phải để ng biết chọn dự án", "Thể hiện dự án thôi, k thể hiện tấn", "Nhập tên ng chụp 1 lần là tự nhớ", "Gõ tìm dự án". Mở app vào thẳng màn Chọn dự án (không tự lấy dự án cũ; chỉ giữ khi trang vừa tự tải lại do cập nhật bản mới), có khung "Bạn sắp chụp cho dự án nào?"; màn chính chưa có dự án thì ô dự án viền nổi "Bước 1", hạng mục + cấu kiện mờ, ô mã khoá. Danh sách dự án bỏ số tấn. Ô tìm dự án tìm trong TẤT CẢ dự án có trong SPM (132 thay vì 36 tháng này), bỏ dấu, bỏ gạch (gõ 10726096 ra 10726-096), nhiều từ. Tên người chụp lưu thêm cookie 400 ngày + IndexedDB `chupqc_ten`; localStorage bị xoá thì tự khôi phục, chỉ hỏi tên khi cả 3 nơi đều trống. Giới hạn: Safari có thể xoá dữ liệu trang web sau 7 ngày không mở — thêm app ra Màn hình chính thì không bị. Đã kiểm: s16 / s16b / s15 0 lỗi JS, ui_audit màn chọn dự án + màn chính chưa có dự án + kết quả tìm DAT HET, harness --nhanh DAT HET.

**Hệ 3 — 21/12/2026: `chup_qc.html` V15 — BÁO CÁO THEO CẤU KIỆN / DỰ ÁN / HẠNG MỤC KIỂM TRA.** User: "cần thiết xuất báo cáo theo tên cấu kiện dự án kiểm tra luôn". Thêm nút "Báo cáo cấu kiện <mã>" ở màn ảnh của 1 cấu kiện và "Báo cáo theo mã …" khi tìm (chỉ khi kết quả thuộc 1 dự án); trong báo cáo có hàng nút chọn hạng mục kiểm tra (Tất cả / Fit-up / Hàn / Sơn / Final); đầu báo cáo ghi Dự án / Cấu kiện / Hạng mục kiểm tra; bảng cấu kiện thêm cột "Trạng thái hồ sơ QC" (lấy từ danh sách cấu kiện đang nạp của dự án đang chọn, ẩn nếu không có); ảnh xếp theo từng cấu kiện. Đã kiểm: bài thử `s15` sáng + tối 0 lỗi JS, ui_audit màn báo cáo DAT HET, harness --nhanh DAT HET. Chưa thử trên điện thoại thật.

**Hệ 3 — 20/12/2026: `chup_qc.html` V14 — KHO ẢNH + BÁO CÁO.** User: "Chức năng xem đc ảnh. Ảnh phải lưu theo dự án phân loại theo dự án. Tự tạo ngày. Truy xuất đc." + "Phải báo cáo đc". Tab Ảnh thành kho: Dự án → Ngày (tự sinh theo ngày chụp) → Cấu kiện → ảnh; ô tìm theo mã cấu kiện; chạm ảnh xem lớn (vuốt trái / phải, nút Back đóng); nút "Báo cáo ngày" / "Báo cáo cả dự án" (bảng theo hạng mục, theo cấu kiện, lưới ảnh; In / Lưu PDF bằng `window.print()`, Chép tóm tắt gửi Zalo). Ảnh nhỏ lưu máy 720px giữ 90 ngày / 3000 ảnh (trước 360px / 7 ngày / 600). Nếu máy chủ trả link Drive trong phản hồi nhận ảnh thì app nhớ để mở ảnh gốc (`linkGoc`). GIỚI HẠN: kho + báo cáo chỉ gồm ảnh chụp TRÊN MÁY ĐÓ; máy chủ FieldSnap chưa có lệnh tra cứu (đã dò chỉ-đọc 13 tên lệnh, đều "chưa hỗ trợ"), mã nguồn Apps Script của nó không có trong repo / Drive → tra cứu chung mọi máy cần user đưa mã nguồn + tự Deploy New version. Máy chủ có tạo thư mục con theo ngày trên Drive hay không: UNKNOWN — NEED USER CONFIRMATION. Đã kiểm: bài thử Playwright `s14` sáng + tối 0 lỗi JS (kể cả dữ liệu có ký tự HTML → không chèn thẻ), ui_audit 6 màn mới DAT HET, harness --nhanh DAT HET. Chưa thử trên điện thoại thật.

**Hệ 3 — 20/12/2026: `chup_qc.html` V13 — ĐÃ LÊN MAIN.** User xem 3 bố cục mẫu và chốt "Làm cả 3 cái. Mở app ra như này quá thô" → dựng lại khung app, gộp cả 3: (B) mở app là MÀN CHÍNH một trang `#vHM`: Dự án (chạm mở màn chọn) → Hạng mục (5 nút) → gõ Cấu kiện (gợi ý 5 mã, mã nhập tay) → nút "Mở camera / Chụp <mã> / Chụp tiếp <mã>" → dải ảnh hôm nay → số đã chụp / ảnh hôm nay / chờ gửi; (A) thanh dưới: Chụp · Tiến độ · nút chụp tròn `#fab` · Ảnh · Cài đặt; tab Ảnh là THẺ theo cấu kiện (mã + hạng mục + giờ + 4 ảnh nhỏ), chạm thẻ xem hết ảnh của mã đó; (C) camera có 2 ô trên khung ngắm: Dự án và Cấu kiện; chạm Cấu kiện hoặc "Cấu kiện tiếp" mở bảng chọn `#ckSheet` NGAY TRONG camera (không thoát camera). Danh sách dự án `#vDA` thành màn chọn (`moPicker()`), không còn là tab. Sửa lỗi có từ V9: nút tab Ảnh có onclick riêng làm nhật ký che mất thanh tab. Hàm mới: `veHM`, `timCK`, `goiY`, `chupHM`, `moSheet`/`datCK`, `theLog`; `veCK`/`veUp`/`closeCam` được bọc để làm mới màn chính. Logic gửi ảnh, đo nét, Wi-Fi, tải danh sách KHÔNG đổi. Kiểm: luồng đầy đủ (chọn dự án → gõ mã → chụp → đổi cấu kiện trong camera → về màn chính → Tiến độ → Ảnh → nút tròn → đổi dự án từ camera → mã nhập tay → nút Back) 0 lỗi JS ở nền sáng + tối; E2E mờ / Wi-Fi / 4G / tải lại đạt; ui_audit 7 trạng thái DAT HET; harness --nhanh DAT HET. Chưa thử trên điện thoại thật.

**Hệ 3 — 20/12/2026: `chup_qc.html` V11–V12 — ĐÃ LÊN MAIN.** V11 TỰ CẬP NHẬT: thẻ `<meta name="chup-ban">` = số bản; mỗi lần quay lại app (và 20 phút/lần) app đọc số bản trên mạng, khác thì tự tải lại khi RẢNH (không mở camera, không đang hỏi ảnh mờ, không đang gõ) — sửa lỗi app ghim màn hình chính iPhone giữ mãi bản cũ. **Mỗi bản mới PHẢI đổi `chup-ban` + tên cache trong `sw_chup.js`.** V12: đầu trang nền sáng; màn cấu kiện có 2 ô chọn Dự án + Hạng mục (kiểu FieldSnap, hạng mục đồng bộ với camera); chữ / dòng nhỏ lại; camera nhãn & nút nhỏ, nền mờ. User vẫn chưa ưng bố cục ("thô", "phải làm như app, tham khảo web hoặc mua") → đã gửi 3 bố cục mẫu A (nhật ký ảnh + nút chụp tròn) / B (một màn như FieldSnap) / C (mở là camera), CHỜ USER CHỌN rồi mới dựng lại. Kiểm: E2E đạt 0 lỗi JS, tự cập nhật thử giả lập đạt, ui_audit 6 trạng thái DAT HET, harness --nhanh DAT HET.

**Hệ 3 — 02/12 → 20/12/2026: các thay đổi làm trong phiên chat — ĐÃ COMMIT, user đẩy bằng `DAY_LEN_GITHUB.bat`.**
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
- 20/12 `qc.html` thanh bên gọn (user duyệt bảng đề xuất): bỏ đồng hồ, thẻ "Nghiệm thu mới nhất", dòng nguồn (ngày cập nhật đưa vào nhãn nguồn);
  gom 8 nút + Doc Control + Dữ liệu vào một nút xổ "Báo cáo & công cụ" (`<details id="sbGop">`, CSS `<style id="sbGon">` cuối file). `ui_audit qc.html` = DAT HET.
- Kiểm: mỗi lần giao chạy `kiem_cu_phap.js` + `kiem_link.js` = DAT và thử Puppeteer cho tính năng mới. 20/12 chạy thêm `kiem_du_lieu.js` = DAT;
  `ui_audit`: `qc.html` DAT HET, 4 trang khác còn lỗi (xem `CLAUDE.md` mục 8). `kiem_nguon.js`: bỏ qua, môi trường chạy không có mạng tới Google.

**Hệ 3 — 20/12/2026: `chup_qc.html` V8→V10 — ĐÃ LÊN MAIN.** Làm lại giao diện theo phản hồi "thô, to, không giống app điện thoại, khó kiểm soát". V8: thẻ tiến độ (đã chụp / tổng, hôm nay, chờ gửi), lọc Chưa chụp / Đã chụp + ô chọn trạng thái hồ sơ, nhóm theo bản vẽ có x/y. V9: khung app điện thoại — thanh tiêu đề có ô tìm, thanh tab dưới (Dự án / Cấu kiện / Ảnh / Cài đặt), danh sách dạng ô bo nhóm; màn cấu kiện KHÔNG bày cả danh sách, gõ đến đâu hiện kết quả đến đó (khớp đúng > đầu mã > chứa > bản vẽ, tô đậm phần khớp); "Vừa chụp" + mục "Tiến độ theo bản vẽ / nhóm"; tên người chụp / chế độ tối / chỉ gửi Wi-Fi / cài app chuyển vào tab Cài đặt. V10: lấy mã nguồn mở trên GitHub — số đo & kiểu Material 3 của Framework7 v9.4 (MIT; chỉ lấy số đo, không nhúng thư viện): thanh dưới 64px có viền thuốc chỉ mục đang chọn, ô tìm bo tròn 44px, thẻ bo góc 16px, nút phân đoạn ≥44px; toàn bộ icon đổi sang Lucide 1.94 (ISC). Bảng icon `uxpmico` KHÔNG đổi. sw_chup.js cache `chup-qc-v10`. Kiểm: E2E (chụp → nghi mờ Xoá / Giữ / tự giữ 8s, chỉ Wi-Fi chờ, gửi bằng 4G, nhật ký còn sau tải lại) đạt, 0 lỗi JS; ui_audit 6 trạng thái DAT HET; harness --nhanh DAT HET.

**Hệ 3 — 20/12/2026: `chup_qc.html` V7 — ĐÃ LÊN MAIN.** Học ý tưởng Immich (tự viết, KHÔNG chép mã — Immich là AGPL-3.0): (1) Nhật ký ảnh — kho IndexedDB `log` (DB `chupqc` v4): mỗi ảnh lưu ảnh nhỏ 360px + mã + giờ + trạng thái Đã gửi / Chờ gửi / Lỗi, giữ 7 ngày (ảnh CHƯA gửi không bao giờ xoá); mở bằng nút ảnh trên đầu (có số ảnh chờ), nút "Xem ảnh" ở thanh báo, hoặc chạm ảnh nhỏ trong camera (lọc theo cấu kiện). (2) Dòng cấu kiện hiện ảnh gần nhất + "Đã chụp dd/mm · N ảnh"; camera mở ra hiện ảnh + số ảnh đã có của cấu kiện. (3) Đo nét (phương sai Laplace, vùng 512×512 giữa ảnh, độ phân giải gốc, đo trước khi in nhãn): ảnh nghi mờ GIỮ LẠI chưa gửi, hộp đỏ "Xoá, chụp lại" / "Giữ ảnh", tự giữ sau 8 giây; ngưỡng ban đầu 40, sau 5 ảnh rõ tự chỉnh = 35% trung vị (sàn 20). Đo ảnh tổng hợp: rõ 220–1.645, mờ ≥1,5px ≤ 40. Ngưỡng với ảnh điện thoại thật: UNKNOWN — NEED USER CONFIRMATION. (4) Tuỳ chọn "Chỉ gửi qua Wi-Fi" (chỉ hiện trên máy báo được loại mạng — Chrome Android; iPhone không có) + nút "Gửi ngay bằng 4G".
**Hệ 3 — 08/12/2026: `chup_qc.html` V6 — ĐÃ LÊN MAIN.** Bố trí lại cho hiện trường (một tay, ngón cái): thanh dưới cố định = ô gõ mã (dùng chung tìm + nhập tay; mã không có trong DS → dòng "chụp làm mã nhập tay"; Enter/Đi trên bàn phím mở camera), nút Quét tem, nút Chụp chung — bỏ thẻ nhập tay ở cuối trang. Phía trên: hàng "Đổi nhanh" dự án (chỉ khi có), báo DS cũ 1 dòng + nút Tải lại, bộ lọc 1 hàng (ẩn nút = 0). Dòng cấu kiện 1 hàng (mã + trạng thái) → thấy ~10 cấu kiện/màn (V5 ~4). Camera: 5 hạng mục vừa 1 hàng (Tự động / Fit-up / Hàn / Sơn / Final — chỉ đổi NHÃN, giá trị gửi máy chủ giữ nguyên), nút đang chọn tô màu theo khâu. Nút sáng/tối thành biểu tượng.
**Hệ 3 — 08/12/2026: `chup_qc.html` V5 — ĐÃ LÊN MAIN.** (1) Tải tên cấu kiện nhanh: nhớ tab gốc + bản đồ cột từng file (`cqMeta`, bỏ bước dò cột 3–5 s; file đổi cấu trúc → tự dò lại 1 lần); tải 2 nhịp song song — chỉ cột MÃ + BẢN VẼ (~1 MB thay 7–13 MB) hiện trước, cột trạng thái ghép sau; file chưa đổi ngày cập nhật → KHÔNG tải lại (bỏ hạn 20'), có nút "Tải lại"; tải sẵn nền tối đa 4 dự án (gần đây + có DS, bỏ qua khi tiết kiệm dữ liệu / 2G). Đo thật: BISON 90.968 mã hiện sau ~4 s (V4 ~13 s), mở lại 0,1 s, 0 lượt gọi Google; số mã + trạng thái + kg khớp V4 lệch 0 (BISON, GREGORY). (2) Chọn dự án: mở thẳng dự án dùng lần trước; hàng "Gần đây"; lưới 2 cột chia nhóm "Có danh sách cấu kiện" / "Dự án khác — nhập mã tay"; trên màn cấu kiện có hàng đổi nhanh dự án + nút "Tất cả dự án".
**Hệ 3 — 08/12/2026: `chup_qc.html` V4 — ĐÃ LÊN MAIN.** Học theo Fieldwire / SafetyCulture / ODK Collect: (1) cài ra màn hình chính + mở khi mất mạng — `app/chup.webmanifest` + `sw_chup.js` (scope RIÊNG `chup_qc.html`, không đụng `sw_qc.js` của ban_do_qc); (2) quét tem QR / mã vạch bằng `BarcodeDetector` của trình duyệt (Chrome Android; máy không hỗ trợ thì ẩn nút) — quét ngay trong camera, khớp mã DS (trùng hẳn hoặc mã nằm trong nội dung tem), không có thì thành mã nhập tay. Tem QR thật trên cấu kiện DDC: UNKNOWN — NEED USER CONFIRMATION.
**Hệ 3 — 08/12/2026: `chup_qc.html` V3 — ĐÃ LÊN MAIN.** V3: ghi ngày cập nhật DS cấu kiện (cột "Cap nhat cuoi" của danh mục); DS cũ > 7 ngày → băng vàng "Danh sách cũ N ngày", nhãn trạng thái để xám + "(theo DS)"; danh mục đọc lại mỗi ngày (trước 3 ngày) và DS cấu kiện tải lại ngay khi file có bản mới; mã QC nhập tay được nhớ theo dự án trên máy (nhóm "Mã đã nhập tay"). Ngày 08/12: mọi file DS dừng cập nhật từ 21–22/11 (VIOLA DUCTING/CONDENSATE 01/10, SVĐVINFATS 21/09) — nghi KEO_DULIEU 17:00 trên PC ngừng chạy: UNKNOWN — NEED USER CONFIRMATION.
**Hệ 3 — 08/12/2026: `chup_qc.html` V2 — APP CHỤP QC HIỆN TRƯỜNG (dựng mới thay FieldSnap) — TRÊN NHÁNH `claude/modest-faraday-i70fcf`, chưa gộp main.**
- Luồng: chọn DỰ ÁN (lấy sẵn từ `qcdata.js`: dự án có sản lượng/nghiệm thu trong tháng, xếp theo tấn; có "30 ngày"/"Tất cả")
  → chạm 1 CẤU KIỆN (lấy sẵn từ file dự án trong DANH MUC Doc Control qua `ddc_core.js`; lọc Chưa mời / Fit-up / Đã mời final / Đã NT final / Đã chụp)
  → camera mở ngay → mỗi lần bấm chụp: đóng dấu NHÃN CẤU KIỆN chữ lớn + dự án + hạng mục + bản vẽ + giờ + người chụp → lưu IndexedDB → TỰ GỬI NỀN.
- Gửi về máy chủ FieldSnap cũ (cùng API/payload; 1 ảnh = 1 báo cáo; `unit` = mã cấu kiện, `model` = bản vẽ). Dự án chưa có bên FieldSnap → tự `addProject` tên SPM đầy đủ.
- Ảnh: xin camera 3840×2160, lấy nét liên tục nếu máy hỗ trợ, cạnh dài 2560 px, JPEG 86%, mã hoá `toBlob` (bấm chụp phản hồi ~0,1 s).
- DS cấu kiện lưu IndexedDB (BISON 90.968 mã, GREGORY 53.963 — khớp DOI CHIEU 53.968 dòng trừ mã trùng/dòng rác), tải lại sau 20 phút.
- Không đụng `app.html`/`qc.html`/`doc.html`. Kiểm: cú pháp DAT, ui_audit `chup_qc.html` DAT HET, E2E Playwright 5 dự án (máy chủ giả) 0 lỗi console.
- Telegram: do máy chủ FieldSnap tự gửi — trang không gọi Telegram; muốn tắt phải sửa mã Apps Script FieldSnap (ngoài repo) — UNKNOWN — NEED USER CONFIRMATION.

**Hệ 3 — 19/11/2026: thêm app QC Sơ chế & Truy xuất bản GitHub (`soche.html`) — TRÊN NHÁNH LÀM VIỆC, chưa gộp main.**
- File mới: `soche.html`, `soche_core.js`, `soche_core.css` (sinh tự động từ mã app ngoài repo, không sửa tay), `soche_api.js` (URL Web App).
- Không có dữ liệu trong repo. Trang gọi Web App Apps Script riêng của app (fetch POST), đăng nhập email + PIN; quyền kiểm ở máy chủ.
- Bộ nạp bản 2 (có doPost) + quyền Web App = Anyone: user ĐÃ làm 19/11; máy chủ đang chạy `19/11 ban-3`.
- Bản 3 (19/11): ghi lỗi nhanh có ảnh không cần phiếu, sổ "Khối lượng QC xác nhận", phiếu tự gợi ý tấm thép theo hồ sơ truy xuất (MRIR). Chi tiết: HANDOFF.md dòng 19/11 BẢN 3.
- Bản 4 (19/11, máy chủ đang chạy `19/11 ban-4b`): màn "Nạp hồ sơ dự án" (MRIR + báo cáo truy xuất theo dự án, nạp ngay trên app), kiểm soát hồ sơ theo dự án, tăng tốc (nhớ kết quả tra truy xuất, bộ nhớ đọc theo từng bảng). Chi tiết + số đo: HANDOFF.md dòng 19/11 BẢN 4.
- Chờ user: gộp nhánh làm việc vào `main` (trang trên `main` còn là bản cũ); quyết định tên miền qcanha.com.
- Không đụng `qc.html`, `doc.html`, `app.html`, dữ liệu SPM.

**Hệ 3 — 02/11/2026: soát giao diện bằng skill ui-ux-pro-max (4 việc user giao).**
- `doc.html`: thêm theme TỐI đầy đủ (nút mặt trăng ở đầu trang, mặc định SÁNG, nhớ theo trình duyệt `localStorage doc_theme`),
  biểu đồ dùng theme `dark` của ECharts khi tối; sửa tương phản chữ 2 theme. `ui_audit doc.html` = DAT HET (cả 10 mục con, 2 theme × 2 cỡ màn).
- `qc.html`: audit TỪNG tab (11 tab × 2 theme × 2 cỡ màn) → 0 lỗi. Chỉ thêm CSS trong `<style id="uxpm">`: màu khâu/trạng thái dùng làm CHỮ
  đậm hơn ở theme sáng, sáng hơn ở theme tối (màu tô biểu đồ giữ nguyên); chữ huy hiệu xếp hạng; nút xanh + link ở theme tối.
  KPI Tổng quan 12/12 + `QCDATA.check` so bản cũ: **lệch 0**.
- Tab Doc Control (`app.html?embed=1`): icon tìm kiếm ⌕ → SVG; chữ phụ đề đầu trang đạt 4,5:1; app nhúng đổi theme NGAY khi trang cha đổi.
- `kiem_tra/ui_audit.js`: không đếm ✓ ✔ là emoji (CLAUDE.md §4B cho phép).
- Báo cáo PDF sản lượng QC tháng 10/2026 (4 trang, biểu đồ đường): tính bằng CHÍNH hàm `_monthStats` của mail tháng; đối chiếu độc lập
  bằng Python khớp (F 5.478,24 · W 5.327,03 · P 5.394,76 · SX 15.905,09 · NT/SX 92,9%). **Không commit** vào repo (repo công khai) — giao file cho user.

**Hệ 3 — 27/10/2026: trang mới `ban_do_qc.html` (Bản đồ phân bổ QC 3D) — trên nhánh, CHƯA lên `main`.**
Trang ĐỘC LẬP (không sửa `qc.html`/`app.html`/`doc.html`). Tổng mặt bằng 3D (CSS 3D) NM An Hạ theo sơ đồ
user gửi → bấm xưởng → bản đồ bên trong xưởng: mỗi tổ gia công 1 ô (màu = công đoạn chính, cao = tấn NT),
ảnh QC đứng tại tổ NT nhiều nhất. Bảng: phân bổ kế hoạch vs thực tế SPM, Tổ × QC, Dự án × công đoạn (Fitup/Hàn/Sơn) × QC.
Phân bổ lấy từ `phan_bo_qc.js` (chép tay từ PDF "Sơ đồ Team QC Kích thước 13/10/2026").
Số liệu đối chiếu độc lập: 30 ngày 27/09→26/10 = 15.646,8 t (F 5.449,1 · H 5.132,8 · S 5.064,8) — khớp, từng xưởng khớp.
Ảnh chân dung: dán link Sheet nhân sự trên trang (lưu localStorage), KHÔNG ghi ID Sheet vào repo vì Sheet có SĐT/ngày sinh và đang mở "anyone reader".

**Hệ 3 — vòng 8 (29/09):** tab Chất lượng (xu hướng 12 tháng, lỗi theo tổ, bỏ biểu đồ 2 trục, 8M thanh ngang)
và Bảng điều khiển KHSX (trang mở đầu tab KHSX). Số liệu đối chiếu khớp. Đăng nhập: đã lên web, chờ PC khoá `qcdata.js` là tự bật (HUONG_DAN_DANG_NHAP.md).

**Hệ 3 — vòng 7 (29/09): giao diện đa người dùng** — sửa tràn ngang 11/11 tab (390/1280/1500px),
bỏ huy hiệu nổi đè nội dung, nhãn trạng thái KPI có icon+chữ, Tóm tắt nhanh, Chú giải thuật ngữ,
cổng vai trò `?vai=gd|qlqc|qcv|sx|hs`. Số liệu không đổi (KPI 6/6 khớp).

**Hệ 3 — vòng 6 (29/09): rà soát số liệu + nâng cấp dashboard**
- Số liệu `qcdata.js` 28/09 (18.826 dòng, 115 dự án) đếm lại độc lập: `check` khớp, `proj`↔`rows` 115/115,
  KPI Tổng quan tháng 9 **khớp 6/6**, dải NT/SX 82,8 % khớp.
- `index.html` → chuyển hướng `qc.html` (bản cũ: `index_backup_1108.html`). `qc.html` là dashboard duy nhất.
- Khôi phục tab **06 Dự án** (tiến độ & tồn so với BOM) bị Doc Control đè mất.
- Doc Control: nút **🔍 Tra cứu hàng loạt · import Excel** nhúng `app.html?embed=1`.
- Tổng quan: phân tuổi Waiting (>90 ngày = 2.546,1 t, 44 %). Tab 09: khối **Sức khoẻ dữ liệu** 7 mục.
- Phát hiện nguồn SPM: 131 dòng ngày NT < ngày gia công (518,4 t).

**Hệ 1 "DATA HỒ SƠ" (Apps Script + VBS)**
- Hoàn chỉnh, đóng băng (BẢN CỐ ĐỊNH). Bản ĐÃ deploy: `'26/09 bit-lo-hong'` **Version 9**
  (26/09 12:53), URL /exec giữ nguyên. Bản trong gói bàn giao `'27/09 gre-duct'` **chưa dán**.
- Đồng bộ PC→Google: ghi đè tại chỗ (giữ gid), DOI CHIEU KHOP/LECH, chunk thích ứng,
  retry phân loại lỗi, khoá `DANG_CHAY.khoa`, `TimFileMoiNhat`, trim dòng/cột rỗng, ngày ISO.
- Chốt cuối ngày: PC 17:00 (Task Scheduler) + Google 18:00 (`chotCuoiNgay`, `chotTiep` mỗi 2',
  `CHOT_GIO = 18`).
- `BD_EP` toàn quyền — **11 khai báo đã xác minh trong mã**; dự án CHƯA khai → CHẶN dựng
  + báo "CHUA KHAI BAO COT".
- `kiemChung` 11 hạng mục + đối chiếu ngược; CHECKLIST_BISON U1 & GREGORY 11/11 DAT.
- Đã sửa & xác minh: TED tieuDe 4 → 878 CK; 10726-054 → 32 CK; 10726-043 WOLF → 20.286 CK.
- Dashboard cảnh báo (quy tắc B, chuẩn hoá Milestone/Xưởng, VIOLA trong `CB_LOC`).

**Hệ 2 "KIEM TRA BC-REV" (Apps Script, chỉ đọc)**
- `ban-1 → ban-8` hoàn chỉnh trong gói bàn giao (`PHIEN_BAN_BC = '27/09 ban-8'`).
  Đã đối chiếu byte-for-byte: file user gửi 28/09 **giống hệt** file trong gói bàn giao.
- Nội dung: nợ FUR / DIR-VIR, Rev + NHAT KY REV, DOI CHIEU SX, TRA CUU tương tác + `_HOSO`
  + menu 🔎 + TIM THAY, DANH MUC LINK, đối chiếu PACKING per-piece.
- Kiểm chứng độc lập TED: nợ đúng 22 CK DIR/VIR, FUR = 0 — khớp dashboard 100 %.
- ban-7 ĐÃ CHẠY 16:58 27/09: GREGORY 57 CK đã đi hàng còn thiếu DIR/VIR; BISON U1/U2 = 0;
  TED 22 ✓; WOLF 747 (chưa đi hàng); GREGORY DUCTING 5.

**Hệ 3 "DASHBOARD WEB" (repo này) — mới được rà soát 28/09**
- Đã dựng lại toàn bộ kiến trúc từ mã nguồn thật, có bằng chứng theo dòng mã.
- Đã đếm lại `qcdata.js` bằng script: **18.733 dòng × 14 phần tử**, 115 dự án, 5 xưởng,
  45 tổ, 55 QC viên; QCDate 2025-07-09 → 2026-09-27; `check = {f:39720.8, w:35355.6, p:26426.0}` tấn.
- Đã lập **bộ 7 tài liệu chuẩn**: `CLAUDE.md`, `HANDOFF.md`, `PROJECT_STATUS.md`,
  `SYSTEM_ARCHITECTURE.md`, `DATA_MODEL.md`, `SECURITY_MODEL.md`, `PERFORMANCE_PLAN.md`.
- Skill tài khoản `qc-evapco-dongbo` đã lưu.

### GẤP — phát hiện vòng 3 (28/09, đọc trực tiếp Google Drive)
- ✅ (28/09 vòng 5) App đã stress-test 45.832 cấu kiện, sửa 1 lỗi hiệu năng + 1 lỗi đúng/sai; thêm HUONG_DAN_APP.md, .gitignore
- 🔴 **6 file Sheet mở `anyone: WRITER`**: 3 file PACKING + 3 file DATA dự án của chính anh
  (`VIOLA_KCT`, `10725-008`, `CHECKLIST_BISON` — tổng **139.629 cấu kiện**).
  → 3 file DATA **anh tự đổi được ngay**; 3 file packing phải nhờ trungpt/cuongntk.
- 🟠 Registry mở `commenter`. 🟡 2 dự án WOLF không chia sẻ → Doc Control không đọc được.
- 🔴 **Xác nhận bằng bằng chứng: hệ 1 `'27/09 gre-duct'` CHƯA ĐƯỢC DÁN**
  (`BAO CAO DATA QC` 28/09: `EVAPCO - GREGORY - DUCTING` = "CHUA KHAI BAO COT";
  `NHAT KY` 28/09 19:29 vẫn còn `#ERROR!`).
- 🟠 `BISON_U2` 28/09: **+594 mới / −9 mất → "CAN XEM LAI"**, chưa ai xử lý.
- 🆕 Registry có **11 dự án**, gồm **`WOLF QC DINH FITUP`** (27/09) chưa khai `BD_EP`.
- ✅ **Đính chính:** kết luận "hệ 1/2 và hệ 3 đọc hai tab registry khác nhau" (vòng 1) là **SAI** —
  cả ba đọc cùng tab `DANH MUC`.

### IN PROGRESS
- **Chờ user DUYỆT KIẾN TRÚC.** Theo yêu cầu 28/09: "Do NOT modify application code yet" —
  phiên này **không sửa một dòng mã ứng dụng nào**, chỉ tạo/cập nhật tài liệu.
- Chờ user trả lời 3 câu chặn (xem `HANDOFF.md` §2):
  1. Repo công khai là cố ý hay vô ý?
  2. Link dashboard phát cho nhân viên là `/` (index.html) hay `/qc.html`?
  3. Bản `spm_flatten.py` thật đang chạy trên PC?
- Việc cũ vẫn treo: user dán hệ 1 `'27/09 gre-duct'` (cần New version) và hệ 2 `ban-8`,
  rồi chạy `chayTatCa`/`kiemChung` và `quetTatCa` — **chưa có bằng chứng đã làm**.

### TODO (đã xếp lại ưu tiên sau audit)
**Cao — hệ 3**
1. Quyết định repo public/private + xử lý khoá `'anha2026'` lộ trong `qc.html`/`index.html`.
2. ~~Chốt trang chính thức / đồng bộ `index.html`~~ — XONG 29/09 (chuyển hướng về `qc.html`).
3. Lấy `spm_flatten.py` thật → sửa/tắt `.github/workflows/capnhat.yml` cho khỏi ghi đè
   `qcdata.js` bằng cấu trúc sai.

**Trung bình — hệ 3**
4. Bỏ vòng poll tải lại **1,26 MB mỗi 180 giây** (`PERFORMANCE_PLAN.md` A1).
5. Escape 3 chỗ `innerHTML` còn hở (`SECURITY_MODEL.md` S3).
6. Nạp theo yêu cầu cho `xlsx`/`jspdf`/`html2canvas`/`ddc_data.js`.

**Thấp — hệ 3**
7. Thêm `.gitignore`, gỡ `__pycache__/spm_flatten.cpython-310.pyc`.
8. Bổ sung 2 tài liệu đang bị tham chiếu mà không tồn tại:
   `HUONG_DAN_VAN_HANH.md`, `HUONG_DAN_PHANCONG_WEBAPP.md`.

**Hệ 1 & 2 (giữ nguyên từ bản 27/09)**
9. Đưa 6 dự án SX-only vào hệ thống QC (ưu tiên 10725-003 đã giao 2.867 tấn, 10725-007 255 tấn;
   còn 10725-012, 10725-092, 10626-025, 10726-046).
10. Vệ sinh hệ 1: xoá hàng VIOLA_TED cũ trong DANH MUC DU AN; archive deployment cũ `AKfycbzJT…`;
    xác nhận timezone (GMT+07:00) ở CẢ 2 project.
11. Hỏi user về packing DUCTING (TED/WOLF) — 3 file hiện có chỉ là Steel Structure.
12. WOLF 10726-043: khuyên bên Excel bỏ tab trùng (Checklist vs Checklist_QC) + Sheet1 rỗng.

### BLOCKED
- **Duyệt kiến trúc** → chưa được sửa mã ứng dụng (chặn mục 1–6 của TODO).
- **Repo public/private** → chỉ user quyết. Repo private + GitHub Pages cần gói trả phí,
  nên phải có phương án phát dashboard thay thế trước khi chuyển.
- **`spm_flatten.py` thật** → nằm trên PC user, Claude không truy cập được.
- **Xác minh số "đã đi hàng còn thiếu hồ sơ" chính thức** → chờ user chạy `quetTatCa` ban-8.
- **6 dự án SX-only** → chờ user quyết + kéo PKL lên.
- **Script id hệ 2** + **mã nguồn/script id Web App phân công QC** → chờ user cung cấp.
- Hàng TEST trong danh mục: ĐÃ XOÁ ✓. Hàng VIOLA_TED cũ (`1xsZ0su…`): **VẪN CÒN** — user cần xoá.

### KNOWN BUGS
- **08/12 — `app.html` đếm sai cấu kiện ở 4/9 file registry** (BISON_U2, CHECKLIST_BISON, 10725-008 GREGORY → "1 cấu kiện"; 10725-011, VIOLA-STRUCTURAL → 0): `DDC_CORE.buildMap` trả `code:null`, `null>=0` là true → cột A lặp trong câu `select` → Google báo `COLUMN_ONLY_ONCE`, dòng báo lỗi bị đọc như dữ liệu. `chup_qc.html` đã né (chỉ lấy chỉ số kiểu số). Sửa `app.html` cần duyệt.
- **08/12 — `ban_do_qc.html` đỏ ui_audit** (tương phản 3.43 + 1 nút <44px ở màn 375) — có từ trước, chưa sửa. `kiem_tra/harness.sh` đang lưu kiểu xuống dòng CRLF → `bash` báo lỗi cú pháp; chạy qua bản đã bỏ `\r`.
**Mới phát hiện 28/09 (đều đang MỞ, chưa sửa):**
- Drill-down KHSX theo Hạng mục **tắt âm thầm** — `qcdata.js` không có mảng `Z`,
  `KH_HASZONE` (`qc.html:4110`) = false. Nguyên nhân gốc: `spm_flatten.py` lệch bản thật.
  → **09/10**: `spm_flatten.py` (repo) đã sửa: tự dò Zone + quy tắc Miễn QC (khớp 487/487). Chờ user thêm Zone vào Pivot SPM,
    chạy thử trên PC và so bằng `cong_cu_pc/so_sanh_qcdata.py`.
- ~~`index.html` thiếu 188 hàm so với `qc.html`~~ — **ĐÃ SỬA 29/09** (chuyển hướng).
- `qc.html` chứa mô-đun Doc Control **lặp 2 lần** (`rDU` gán ~dòng 5500 và ~5850); chạy đúng, gộp là việc riêng.
- **(hệ 1)** Dashboard cảnh báo **báo thừa cột "Chưa có DIR"** cho dự án dùng chung
  cột DIR/VIR — `capNhatCanhBao` không áp ngưỡng `AD` như `taoDataQC`. Cột "Chưa đủ HS" vẫn đúng.
- **(hệ 1 ↔ hệ 2)** Hai hệ đếm "nợ final" **khác định nghĩa** → số của
  "TRUNG TAM CANH BAO" và "TRUNG TAM KIEM TRA BC & REV" không so trực tiếp được.
- Khoá `'anha2026'` lộ trong mã client trên repo công khai → ai cũng ghi đè được bảng phân công QC.
  → **11/10**: đã bỏ khỏi `qc.html` (hỏi mã khi Lưu). user ĐÃ đổi `ASSIGN_TOKEN` + New version (deployment gốc) — xong.
- 3 chỗ nhét dữ liệu Google Sheet vào `innerHTML` **không escape** (XSS lưu trữ).
- `.github/workflows/capnhat.yml` có thể ghi đè `qcdata.js` bằng cấu trúc sai (mất `Miễn QC`).
- `__pycache__/*.pyc` bị commit; repo không có `.gitignore`.

**Hệ 1 & hệ 2:** không còn bug MỞ nào đã biết trong mã.
Theo dõi (không phải bug): file packing / SX đổi tên cột hay bố cục → `layPacking_` /
`ghiDoiChieuSX_` dò theo tên, nhưng đổi hẳn thì phải cập nhật đúng 1 chỗ tương ứng.

## CURRENT STATE
**29/09:** nâng cấp `qc.html` + `index.html` chuyển hướng + `app.html` chế độ nhúng (xem DONE vòng 6).
Chờ user: cách hiển thị Waiting >90 ngày; dọn SPM.

Last meaningful change: **28/09 — dựng APP TRA CỨU riêng (`app.html` + `ddc_core.js`, đã test bằng trình duyệt) sau khi rà soát toàn hệ thống, dựng lại kiến trúc từ mã nguồn,
lập bộ 7 tài liệu chuẩn. KHÔNG sửa mã ứng dụng (đúng yêu cầu của user).**
Thay đổi mã gần nhất trước đó: 27/09 `qcdata.js` (`fba9e18`, PC đẩy);
20/09 `qc.html` v100 COMPONENT CONTROL.
Current task: chờ user duyệt kiến trúc + trả lời 3 câu chặn.
Next required action: xem `HANDOFF.md` §2 "Exact next action".

## RELEASE SAFETY
Phiên 28/09 **không phát hành gì** — chỉ thêm/cập nhật tài liệu `.md`.
- [x] Existing functions checked — **không đụng tới hàm nào**
- [x] Existing data structure preserved — **không đổi cấu trúc dữ liệu nào**
- [x] Frontend/backend compatibility — **không đổi giao diện gọi nào**
- [x] Regression risks reviewed — **rủi ro hồi quy = 0** (chỉ thêm file `.md`)
- [ ] Manual verification của 3 phát hiện lớn — **cần user xác nhận** trước khi sửa

Checklist bắt buộc cho MỌI lần phát hành sau này (hệ 3):
- [ ] `QCDATA.check.f/w/p` và KPI trang Tổng quan **lệch 0** trước ↔ sau
- [ ] `index.html` vẫn chỉ là trang chuyển hướng sang `qc.html` (không chép dashboard vào lại)
- [ ] Mở thử `qc.html` với cache sạch: splash tắt, không có lỗi trong `window.__ERRS`
- [ ] Tab 05 Doc Control tải được ít nhất 1 dự án live (không rơi về seed)
