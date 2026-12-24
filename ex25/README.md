# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Mô tả
Trang chủ giới thiệu các điểm đến du lịch Việt Nam của **CSE.TLU Travel**, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với thanh điều hướng co giãn dạng Drawer (`lg:navbar-expand`), khối Hero Banner và lưới 12 cột hiển thị 3 thẻ địa danh đồng chiều cao.

## Kỹ thuật áp dụng
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS nạp dạng `type="module"`), thang khoảng cách 13 bậc (`py-7`, `p-7`, `mb-7`, `g-7`, `py-5`, `mt-7`), breakpoint tiền tố (`lg:navbar-expand`, `md:col-4`), Drawer `<dialog class="drawer drawer-end">`, `data-bs-theme="dark"`, `fs-3xl`, `btn-outline theme-primary`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` đặt ngang hàng chuẩn landmark, `aria-label`, `aria-current="page"`, tối ưu ảnh với `width`/`height`/`loading`/`decoding` và mô tả `alt` chính xác.
- **CSS tùy chỉnh:** `.card-img-top { height: 180px; object-fit: cover; }`, `scroll-behavior: smooth`, `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex25
```

## Cách sử dụng
- Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (hoặc mở qua HTTP server cục bộ để ES module Bootstrap 6 hoạt động đầy đủ).
- Thu nhỏ màn hình xuống dưới `1024px` để kiểm tra nút hamburger mở **Drawer menu** trượt từ bên phải.

## Ảnh minh họa
- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc
- `images/4-fansipan.jpg` — Đỉnh Fansipan

![Demo Bài 25 - Trang du lịch CSE.TLU Travel với Bootstrap 6](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)