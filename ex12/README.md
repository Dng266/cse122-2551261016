# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả
Ứng dụng web mô phỏng một tờ lịch bloc truyền thống gồm 4 dòng thông tin (Năm, Tháng, Ngày, Thứ trong tuần), kết hợp dòng lời chào tự động theo giờ thực tế của máy tính và biểu mẫu tra cứu ngày bất kỳ mà không tải lại trang.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<section>`, `<form>`, `<label for>`, `<footer>` kèm `aria-live="polite"` và `aria-required="true"`.
- **CSS3 hiện đại:** Biến CSS (`:root`), Flexbox, font hệ thống, ảnh nền lặp `Nen.gif`, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript:** Đối tượng `new Date(year, monthIndex, day)`, bộ định dạng bản địa `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, chặn tải lại trang bằng `event.preventDefault()` và kiểm tra ngày hợp lệ.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex12
```

## Cách sử dụng
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.
2. Nhập **Ngày**, **Tháng**, **Năm** vào biểu mẫu rồi nhấn nút **In lịch** để cập nhật tờ lịch ngay lập tức.

## Ảnh minh họa
![Demo Bài 12 - Ứng dụng In lịch tờ theo Ngày – Tháng – Năm](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)