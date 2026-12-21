# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Mô tả
Ứng dụng web hiển thị đồng hồ số điện tử LED 7 thanh theo thời gian thực (`hh:mm:ss`) bằng các tệp ảnh GIF (`00.gif` đến `09.gif`) và hai dấu hai chấm nhấp nháy (`haicham.gif`) trên nền đen `#000000`, kèm lời chào tự động theo giờ hệ thống.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<section>`, `<footer>` ngang hàng, kèm `width`/`height`/`alt` trên toàn bộ ảnh và lớp `.sr-only` hỗ trợ trình đọc màn hình.
- **CSS3 hiện đại:** Biến CSS (`:root`), Flexbox, font hệ thống, hiệu ứng nhấp nháy dấu hai chấm, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript:** Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`), cập nhật mỗi giây bằng `setInterval(updateClock, 1000)` và hiển thị lời chào theo `new Date().getHours()`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex13
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.
- Đồng hồ tự động lấy giờ hệ thống và cập nhật mỗi giây.

## Ảnh minh họa
![Demo Bài 13 - Đồng hồ số điện tử thời gian thực](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)