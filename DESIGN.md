---
version: 1.0
name: dai-dung-qc-an-ha
description: "Hệ thiết kế dashboard QC Nhà máy An Hạ (Đại Dũng): nền trắng / xám trung tính, chữ xanh than, đỏ Đại Dũng chỉ cho logo và cảnh báo, vàng đồng làm điểm nhấn mảnh; dày số liệu, phẳng, viền 1px, đọc nhanh trên màn hình và in A4 gọn."

colors:
  navy: "#14213D"
  navy-hover: "#22345C"
  brand-red: "#C3170F"
  gold: "#C9A24A"
  ink: "#1B2430"
  ink-2: "#4A5568"
  muted: "#667085"
  canvas: "#FFFFFF"
  surface: "#F4F6F9"
  surface-2: "#EEF1F5"
  hairline: "#E3E7ED"
  hairline-strong: "#C9D0DA"
  ok: "#1E6B45"
  warn: "#8A6100"
  bad: "#B3261E"
  ok-bg: "#E9F4EE"
  warn-bg: "#FBF3E0"
  bad-bg: "#FBEAE8"
  stage-fitup: "#2563EB"
  stage-welding: "#D97706"
  stage-painting: "#15803D"
  stage-final-dim: "#0F766E"

typography:
  family: "Be Vietnam Pro, Inter, Segoe UI, Roboto, Arial, sans-serif"
  page-title: { fontSize: 20px, fontWeight: 700, lineHeight: 1.25 }
  section-title: { fontSize: 15px, fontWeight: 700, lineHeight: 1.3 }
  kpi-value: { fontSize: 26px, fontWeight: 700, lineHeight: 1.1, numeric: tabular }
  body: { fontSize: 13px, fontWeight: 400, lineHeight: 1.45 }
  table: { fontSize: 12.5px, fontWeight: 400, lineHeight: 1.35, numeric: tabular }
  caption: { fontSize: 11.5px, fontWeight: 400, lineHeight: 1.4 }
  print-body: { fontSize: 11pt, minimum: 10pt }

spacing: { base: 4px, xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 24px }
rounded: { none: 0px, sm: 4px, md: 6px, lg: 8px, pill: 9999px }
---

# Dashboard QC Nhà máy An Hạ — DESIGN.md

File này mô tả hệ thiết kế chung cho mọi trang của dashboard QC (repo `bao-cao-qc-an-ha`). Viết theo mẫu của bộ sưu tập *awesome-design-md*: người hoặc AI sửa giao diện đọc file này trước, làm đúng theo, không tự chế màu / kiểu mới. Giá trị thật nằm trong `thiet_ke.css`; mỗi trang gắn file đó ngay trước `</head>`.

## Overview

Đây là công cụ điều hành nhà máy thép, không phải trang quảng cáo. Người xem là quản lý QC, giám đốc nhà máy, khách hàng xem báo cáo in. Họ cần **đọc số nhanh, so sánh được, in ra gọn**.

**Tính cách:** nghiêm túc, sang, chuyên nghiệp; dày số liệu nhưng thoáng nhờ căn lề và đường kẻ mảnh. Tham khảo tinh thần Carbon / Tabler: phẳng, viền 1px, một màu chủ đạo.

**Đặc điểm chính:**
- Nền trắng + xám trung tính (`surface`) chiếm ~90% diện tích. Không nền màu, không gradient trang trí.
- **Xanh than `navy` là màu chủ đạo duy nhất** cho thao tác: nút chính, tab đang mở, thanh tiêu đề mục, đường viền nhấn.
- **Đỏ Đại Dũng chỉ dùng cho logo và cảnh báo nghiêm trọng** (trễ hạn, NCR, vượt định mức). Không dùng đỏ cho menu, nút, tiêu đề.
- Vàng đồng `gold` chỉ là nét mảnh (gạch chân tiêu đề, vạch ngăn, viền trái thẻ ưu tiên) — không tô nền lớn.
- Bốn màu công đoạn (Fitup / Welding / Painting / Final DIM) là **màu dữ liệu**, chỉ dùng trong biểu đồ, chấm chú giải, nhãn công đoạn.
- Số luôn căn cột (`tabular-nums`), canh phải trong bảng.

## Colors

### Thương hiệu
- **Navy** (`#14213D`): tiêu đề trang, thanh tiêu đề mục (nền navy chữ trắng), nút chính, tab/menu đang mở, viền trái thẻ đang chọn. Hover: `#22345C`.
- **Đỏ Đại Dũng** (`#C3170F`): logo; số / nhãn cảnh báo nghiêm trọng.
- **Vàng đồng** (`#C9A24A`): vạch nhấn 2–3px dưới tiêu đề trang, viền trái khối ghi chú, dấu ★ ưu tiên.

### Nền & viền
- **Canvas** `#FFFFFF`: thẻ, bảng, giấy in.
- **Surface** `#F4F6F9`: nền trang, menu trái, hàng tiêu đề bảng.
- **Surface 2** `#EEF1F5`: hàng tổng cộng, ô đang hover.
- **Hairline** `#E3E7ED`: mọi đường kẻ bảng, viền thẻ. **Hairline strong** `#C9D0DA`: viền ô nhập, nút phụ.

### Chữ
- **Ink** `#1B2430`: chữ chính. **Ink 2** `#4A5568`: chữ phụ. **Muted** `#667085`: chú thích, nguồn số liệu, "chưa có".

### Trạng thái (luôn kèm chữ, không chỉ dùng màu)
| Trạng thái | Chữ | Nền nhạt | Dùng cho |
|---|---|---|---|
| Đạt / xong | `#1E6B45` | `#E9F4EE` | Final xong, đóng punch, đạt KPI |
| Cần chú ý | `#8A6100` | `#FBF3E0` | Sắp tới hạn, dưới định mức, chờ |
| Trễ / lỗi | `#B3261E` | `#FBEAE8` | Quá hạn, NCR, vượt tải, mở quá 3 ngày |

### Công đoạn (màu dữ liệu)
Fitup `#2563EB` · Welding `#D97706` · Painting `#15803D` · Final DIM `#0F766E`. Không dùng các màu này cho nút hay tiêu đề.

## Typography

- Một họ chữ: **Be Vietnam Pro** (đủ dấu tiếng Việt). Không trộn thêm font trang trí. Riêng trang Bản đồ 3D (`ban_do_qc.html`) giữ Barlow Condensed.
- Thứ bậc bằng **cỡ + độ đậm**, không bằng màu:

| Vai trò | Cỡ | Đậm |
|---|---|---|
| Tiêu đề trang | 20px | 700 |
| Tiêu đề mục | 15px | 700 |
| Số KPI | 26px | 700 |
| Chữ thường | 13px | 400 |
| Bảng | 12.5px | 400 (tên dòng 600) |
| Chú thích / nguồn | 11.5px | 400, màu muted |

- **Bản in A4:** chữ thân 11–12pt, không nhỏ hơn 10pt. Không chữ HOA cả câu cho nhãn dài; chữ hoa chỉ cho mã (AH3, TO1RH, NCR).

## Layout

- Lưới 4px. Khoảng cách thường dùng: 8 / 12 / 16 / 24px.
- Khung trang: menu trái cố định (nền surface) + vùng nội dung. Nội dung dùng hết bề ngang, tối đa ~1500px.
- Thứ tự một màn hình điều hành: **dải KPI → bảng tổng → chi tiết khi bấm dòng**. Không đặt hai bảng lớn cạnh nhau trên màn hẹp.
- Danh sách luôn sắp **việc chưa xong / trễ lên đầu**, xong xuống cuối.
- Mỗi khối số liệu ghi một dòng nguồn nhỏ ở cuối: "Nguồn: … · đọc lúc hh:mm".

## Elevation & Depth

| Mức | Cách làm | Dùng cho |
|---|---|---|
| 0 | Không viền | Chữ, tiêu đề |
| 1 | Viền 1px hairline trên canvas | Thẻ, bảng, ô nhập |
| 2 | Nền surface-2 | Hàng tổng, ô hover, dòng đang chọn |
| 3 | Bóng rất nhẹ `0 1px 2px rgba(20,33,61,.05)` | Thẻ KPI, hộp nổi (chỉ trên màn hình, bỏ khi in) |

Không bóng đậm, không hiệu ứng kính / mờ.

## Shapes

- Bo góc: thẻ / bảng 8px; nút, ô nhập 6px; chip trạng thái 4px; thanh tiến độ 2px. In A4: bo góc 0–4px.
- Ảnh (section, punch list): khung vuông góc 4px, viền hairline, bấm để phóng to.

## Components

**Nút chính** — nền navy, chữ trắng 12.5px/600, padding 6px 12px, bo 6px. Mỗi khu vực tối đa một nút chính (ví dụ "Xuất kết quả dự án này").
**Nút phụ** — nền trắng, viền hairline-strong, chữ navy. Dùng cho "Đọc lại", "Xuất Excel", "Mở Sheet ↗".
**Nhóm lọc (segmented)** — các nút dính nhau, nút đang chọn nền navy chữ trắng.
**Menu trái** — nền surface; mỗi tab một dòng, số thứ tự 2 chữ số màu muted; tab đang mở nền navy chữ trắng; nhóm tab ngăn bằng vạch mảnh `#D5DAE0`. Không dùng đỏ.
**Thanh tiêu đề mục (bản in)** — nền navy, chữ trắng 15px/700, cao ~36px.
**Thẻ KPI** — nền trắng, viền hairline, nhãn 11.5px muted ở trên, số 26px/700 ở dưới, dòng phụ 11.5px. Số xấu tô màu trạng thái, số thường để ink.
**Bảng** — hàng tiêu đề nền surface, chữ 11.5px/600 ink-2, cố định khi cuộn; dòng cao 30–34px; số canh phải; hàng tổng nền surface-2 chữ đậm.
**Chip trạng thái** — chữ màu trạng thái trên nền nhạt tương ứng, 11.5px/600, bo 4px. Ví dụ "trễ 3 ngày", "đang mở", "xong".
**Thanh tiến độ** — cao 6px, nền surface-2; phần đã làm màu navy, đủ 100% màu ok, trễ màu bad. Luôn kèm số % bên cạnh.
**Link ra nguồn** — chữ navy kèm "↗", mở tab mới.

## Do's and Don'ts

### Nên
- Dùng biến trong `thiet_ke.css`; thêm màu mới thì ghi vào đây trước.
- Đưa mục chưa xong / trễ lên đầu; ghi rõ "trễ N ngày", "còn N ngày".
- Để mỗi bản in có nút **tắt / mở từng mục** trước khi xuất.
- Bản in: giãn cho kín khổ giấy, không để khoảng trắng lớn, không tràn viền, không để một dòng chữ ký rơi riêng một trang.
- Ghi nguồn và thời điểm đọc số dưới mỗi khối.

### Không nên
- **Không dùng đỏ cho menu, nút, tiêu đề** (người dùng đã bỏ đỏ khỏi menu 03/12/2026).
- Không tô nền nhiều màu cho thẻ / mục — "nhiều màu trông giống AI làm". Màu chỉ để báo trạng thái hoặc phân biệt công đoạn.
- Không gradient, emoji trang trí, icon vô nghĩa, chữ hoa giãn cách cho mọi nhãn.
- Không in cột ít giá trị (Tổ, KL section) trong báo cáo gửi sếp nếu đã có nút tắt.
- Không để chữ dưới 10pt khi in.

## Responsive Behavior

- ≥1200px: đầy đủ menu + bảng. 768–1199px: menu thu gọn, bảng cuộn ngang trong khung. <768px: thẻ KPI 2 cột, bảng cuộn ngang, ẩn cột phụ (ghi chú, nguồn).
- Vùng bấm tối thiểu 32px trên điện thoại.

## Print (A4)

- `@page` A4 dọc, lề 10–11mm (do `in_an.js` lo); không cộng thêm lề trong khung báo cáo.
- Tiêu đề bảng lặp lại trang sau; không cắt ngang một dòng; tiêu đề mục không đứng cuối trang.
- Phần tắt bằng ô tick không in. Màu nền trạng thái vẫn in (`print-color-adjust: exact`).

## Iteration Guide (cho người / AI sửa giao diện)

1. Đọc file này trước khi đổi bất kỳ màu, cỡ chữ, khoảng cách nào.
2. Trang mới: gắn `<link rel="stylesheet" href="thiet_ke.css">` trước `</head>`, dùng biến `--dd-*`.
3. Không thay đổi dữ liệu trên Google Sheet khi sửa giao diện.
4. Kiểm tra cả màn hình và bản in thử trước khi giao; chụp lại để đối chiếu.

## Known Gaps

- Một số trang cũ còn mã màu viết thẳng (không qua biến); sửa dần khi đụng tới trang đó.
- `ban_do_qc.html` (bản đồ 3D) có ngôn ngữ riêng, chưa áp dụng toàn bộ hệ này.
