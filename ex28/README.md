# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Mô tả
Trang giới thiệu hành trình du lịch kết hợp **Carousel** (trình chiếu ảnh dựng trên CSS `scroll-snap`) và **Nav Pills / Tab Content** bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, hiển thị 3 điểm đến: **Vịnh Hạ Long**, **Hang Sơn Đoòng** và **Thác Bản Giốc**.

## Kỹ thuật áp dụng
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, hộp chú thích tự dựng bằng tiện ích (`position-absolute`, `bg-black bg-opacity-50`), `.carousel-overlay-controls`, `.carousel-indicators`, `.nav.nav-pills` bọc căn giữa `d-flex justify-content-center mt-9`, và `.tab-content` / `.tab-pane` (không cần `.fade`).
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<footer>`, đầy đủ vai trò ARIA (`aria-roledescription="carousel"`, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`), tối ưu ảnh với `width`/`height`/`loading`/`decoding` và mô tả `alt` sát thực tế.
- **CSS tùy chỉnh:** `.container { max-width: 900px; }`, `.carousel-image { height: 360px; object-fit: cover; }`, `:focus-visible`, `@media (max-width: 576px)` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex28
```

## Cách sử dụng
1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (để ES module Bootstrap 6 hoạt động đầy đủ).
2. Dùng nút lùi/tiến hoặc các dấu chấm chỉ mục trên ảnh để chuyển slide Carousel.
3. Nhấn các tab **Giới thiệu**, **Lịch trình**, **Chi phí** bên dưới để chuyển đổi nội dung thông tin hành trình.

## Ảnh minh họa
- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long
- `images/2-son-doong.jpg` — Hang Sơn Đoòng
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc

![Demo Bài 28 - Trình chiếu ảnh Carousel & Tabs với Bootstrap 6](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)