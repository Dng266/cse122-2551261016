# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả
Trang cổng thông tin **“Hệ thống bài tập Lập trình Web”** chia giao diện thành 4 vùng rõ rệt (`banner`, `menu`, `main`, `ads`) bằng **CSS Grid Areas** thay thế hoàn toàn thẻ `<frameset>` lỗi thời, kèm quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<nav>`, `<main>`, `<aside>`, `<section>` ngang hàng chuẩn landmark, kèm `width`/`height`, `loading="lazy"`/`eager`, `decoding="async"` và mô tả `alt` đầy đủ.
- **CSS3 Grid Areas:** Khai báo `grid-template-areas: "banner banner banner" "menu main ads"`, menu chuyển sắc đỏ `#C62828` → `#8E0000`, biến CSS (`:root`), font hệ thống hiện đại, `:focus-visible`, `@media` responsive 1 cột và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex21
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trong Visual Studio Code.
- Thu nhỏ cửa sổ trình duyệt xuống dưới `768px` để kiểm tra bố cục tự động gộp về 1 cột.

## Ảnh minh họa
- `images/LogoTT.gif` — Logo Trung tâm Tin học trên banner.
- `images/Nen_banner.jpg` — Ảnh nền banner đỏ.
- `images/Qcao01.gif`, `images/Qcao02.gif` — Ảnh quảng cáo ở cột bên phải.

![Demo Bài 21 - Bố cục cổng thông tin 4 vùng với CSS Grid Areas](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)