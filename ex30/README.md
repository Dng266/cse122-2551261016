# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả
Giao diện **“Bảng điều khiển quản trị — CSE.TLU Admin”** toàn màn hình, bài tập tổng hợp khép lại 30 bài thực hành môn CSE122. Xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với thanh bên Sidebar cố định `230px`, 4 thẻ chỉ số KPI kèm thanh tiến độ và danh sách **Tiến độ theo chương**.

## Kỹ thuật áp dụng
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.container-fluid.px-0 > .row.g-0.min-vh-100`, `.bg-inverse`, `.fg-white.fg-opacity-50`, `.nav.flex-column.gap-1`, `.row.g-5` + `md:col-3`, `.progress` + `.progress-bar.theme-*`, `.list-group.list-group-flush`, `.badge.theme-*`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, `<footer>`, `aria-current="page"`, `role="progressbar"` kèm `aria-valuenow`/`aria-valuemin`/`aria-valuemax`.
- **CSS tùy chỉnh:** `.sidebar { width: 230px; }`, `.progress { --bs-progress-height: 6px; }`, `scroll-behavior: smooth`, `:focus-visible`, `@media (max-width: 767.98px)` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex30
```

## Cách sử dụng
- Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (hoặc trình duyệt web).
- Thu hẹp màn hình dưới `768px` để kiểm tra Sidebar tự chuyển lên đầu và 4 thẻ KPI xếp thành 1 cột.

## Ảnh minh họa
![Demo Bài 30 - Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)