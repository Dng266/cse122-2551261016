# Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Giới thiệu
Trang web trình bày bộ sưu tập 6 danh thắng tiêu biểu của Việt Nam trên nền giao diện tối hiện đại (`#0f172a`), sử dụng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>` kết hợp lưới CSS Grid 3 cột × 2 hàng đồng đều.

## Kỹ thuật áp dụng
- HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`) kèm SEO metadata, favicon và thuộc tính `width`/`height`/`alt` trên ảnh.
- CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 18px`), đồng bộ chiều cao ảnh bằng `height: 170px; object-fit: cover; display: block;`.
- Biến CSS (`:root`), hiệu ứng hover nhẹ, hỗ trợ `:focus-visible` / `:focus-within` và Responsive (`@media` 2 cột / 1 cột).

## Cài đặt
1. Clone repository về máy: `git clone https://github.com/Dng266/cse122-2551261016.git`
2. Chuyển vào thư mục bài tập: `cd cse122-2551261016/ex11`

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox).
- Hoặc mở thư mục bằng **Visual Studio Code** và chạy qua tiện ích **Live Server**.

## Ảnh minh họa
- `images/1-vinh-ha-long.jpg` — Hình 1. Vịnh Hạ Long
- `images/2-son-doong.jpg` — Hình 2. Hang Sơn Đoòng
- `images/3-thac-ban-gioc.jpg` — Hình 3. Thác Bản Giốc
- `images/4-fansipan.jpg` — Hình 4. Fansipan
- `images/5-mekong.jpg` — Hình 5. Đồng bằng sông Cửu Long
- `images/6-phong-nha.jpg` — Hình 6. Động Phong Nha

![Demo Bài 11 - Thư viện ảnh danh thắng Việt Nam](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)