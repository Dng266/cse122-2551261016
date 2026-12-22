# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả
Trang thư viện ảnh hiển thị **6 danh thắng Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo lưới 3 cột. Mỗi ô ảnh được bo góc `12px`, đổ bóng mềm, có hiệu ứng phóng to mượt mà (`scale(1.12)`) khi rê chuột và lớp phủ chú thích gradient ở đáy ảnh.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>` đặt ngang hàng chuẩn landmark, kèm `tabindex="0"`, `width`/`height`, `loading="lazy"`/`eager`, `decoding="async"` và mô tả `alt` chính xác.
- **CSS3 hiện đại:** Lưới CSS Grid `repeat(3, 1fr)`, cắt tràn bằng `overflow: hidden`, hiệu ứng phóng to `transform: scale(1.12)` kèm `transition`, lớp phủ đáy ảnh `position: absolute` + `linear-gradient`, biến CSS (`:root`), `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex23
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trong Visual Studio Code.
- Rê chuột (hoặc nhấn phím `Tab` chọn) từng ô ảnh để xem hiệu ứng phóng to mượt mà trong khung.

## Ảnh minh họa
- `images/1-vinh-ha-long.jpg` — Vịnh Hạ Long
- `images/2-son-doong.jpg` — Hang Sơn Đoòng
- `images/3-thac-ban-gioc.jpg` — Thác Bản Giốc
- `images/4-fansipan.jpg` — Fansipan
- `images/5-mekong.jpg` — Đồng bằng sông Cửu Long
- `images/6-phong-nha.jpg` — Động Phong Nha

![Demo Bài 23 - Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)