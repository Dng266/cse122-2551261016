# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả
Ứng dụng minh họa kỹ thuật **Dark / Light Theme** hiện đại: toàn bộ bảng màu được khai báo bằng biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.dark` (chế độ Tối), điều khiển bằng nút gạt hình viên thuốc (`64px × 32px`) sử dụng JavaScript và chuyển màu mượt bằng `transition`.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<footer>` ngang hàng chuẩn landmark, nút gạt dùng `role="switch"` kèm `aria-checked`, thông báo trạng thái `aria-live="polite"` và `:focus-visible`.
- **CSS3 Variables & Transition:** Custom Properties (`--bg`, `--text`, `--card`, `--border`, `--accent`), ghi đè khi có class `.dark`, chuyển màu mượt không bị giật, font hệ thống hiện đại, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript:** Thêm/bỏ class `.dark` trên `<body>` bằng `classList.toggle`, đồng bộ `aria-checked` và lưu lựa chọn người dùng vào `localStorage`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex22
```

## Cách sử dụng
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.
2. Nhấn nút gạt ở góc trên bên phải để chuyển đổi mượt mà giữa **chế độ Tối** và **chế độ Sáng**.

## Ảnh minh họa
![Demo Bài 22 - Chế độ Tối và Sáng với CSS Variables & JS](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)