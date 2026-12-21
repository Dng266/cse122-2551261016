# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả
Ứng dụng biểu mẫu **Đăng ký tài khoản** gồm 4 trường dữ liệu (Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu) với cơ chế kiểm tra đầu vào phía trình duyệt (Client-side Validation), phản hồi trực quan ngay lập tức khi bấm nút **Đăng ký** và cả trong lúc người dùng gõ sửa (`input` event).

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<form novalidate>`, `<label for>`, `<footer>`, kèm `aria-required`, `aria-invalid`, `aria-describedby` và `aria-live="polite"`.
- **CSS3 hiện đại:** Biến CSS (`:root`), tông màu kem cam `#fff7ed` – cam đậm `#c2410c`, trạng thái hợp lệ viền xanh lá `#16a34a`, trạng thái lỗi viền đỏ `#dc2626` nền hồng nhạt `#fef2f2`, font hệ thống, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript:** Biểu thức chính quy (`EMAIL_REGEX`) kiểm tra định dạng email, đối chiếu mật khẩu nhập lại, chặn submit mặc định bằng `event.preventDefault()` và tự động focus vào ô lỗi đầu tiên.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex17
```

## Cách sử dụng
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trong Visual Studio Code.
2. Nhấn **Đăng ký** để kiểm tra toàn bộ 4 trường cùng lúc, hoặc gõ trực tiếp vào từng ô để xem phản hồi `✓ Hợp lệ` / `✗ [Lý do lỗi]` theo thời gian thực.

## Ảnh minh họa
![Demo Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)