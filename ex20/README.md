# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả
Ứng dụng tương tác cho phép thử nghiệm **13 hiệu ứng ảnh** hiện đại bằng CSS3 Filter, Transform và SVG Filter (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`), kết hợp dòng chữ nghệ thuật *"Special For You"* ánh kim chuyển sắc.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>` ngang hàng chuẩn landmark, kèm `aria-pressed`, `aria-live="polite"`, `.sr-only` và `:focus-visible`.
- **CSS3 hiện đại:** `filter` (`grayscale`, `invert`, `contrast`, `brightness`, `drop-shadow`, `blur`), `transform` (`scaleX(-1)`, `scaleY(-1)`), `opacity`, `mask-image`, chữ ánh kim bằng `background-clip: text`, biến CSS (`:root`), font hệ thống, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **SVG Filter:** Định nghĩa bộ lọc `<filter id="wave">` bằng `feTurbulence` và `feDisplacementMap` để tạo hiệu ứng gợn sóng.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex20
```

## Cách sử dụng
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trong Visual Studio Code.
2. Mặc định hiệu ứng **Gray** được kích hoạt (`grayscale(1)`).
3. Nhấn vào bất kỳ nút nào trong 13 nút bên dưới để xem ảnh và chữ chuyển hiệu ứng mượt mà.

## Ảnh minh họa
- `images/hoahong.gif` — Ảnh hoa hồng dùng để thử nghiệm 13 hiệu ứng.

![Demo Bài 20 - Phòng thí nghiệm hiệu ứng ảnh CSS3 và SVG Filter](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)