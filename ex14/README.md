# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Mô tả
Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo dạng lưới thẻ 3 cột × 2 hàng, được kết xuất động từ mảng đối tượng JavaScript.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<section>`, `<article>`, `<footer>` đặt đúng vai trò landmark, kèm SEO metadata, favicon và mô tả `alt` chính xác.
- **CSS3 hiện đại:** Biến CSS (`:root`), CSS Grid 3 cột (`repeat(3, 1fr)`), ảnh cố định chiều cao `150px` (`object-fit: cover`) kèm viền đáy `3px solid #2E7D32`, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript:** Kết xuất DOM an toàn từ mảng `wonders` bằng `createElement` và `DocumentFragment`, tối ưu tải ảnh với `loading="lazy"` và `decoding="async"`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex14
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trong Visual Studio Code.
- Nội dung 6 thẻ kỳ quan sẽ tự động được kết xuất từ mảng `wonders` trong `js/script.js`.

## Ảnh minh họa
- `images/1-vinh-ha-long.jpg` — 1. Vịnh Hạ Long
- `images/2-son-doong.jpg` — 2. Hang Sơn Đoòng
- `images/3-thac-ban-gioc.jpg` — 3. Thác Bản Giốc
- `images/4-fansipan.jpg` — 4. Fansipan
- `images/5-mekong.jpg` — 5. Đồng bằng sông Cửu Long
- `images/6-phong-nha.jpg` — 6. Động Phong Nha

![Demo Bài 14 - 6 Kỳ quan thiên nhiên Việt Nam](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)