# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Mô tả
Biểu mẫu **“Đăng ký Câu lạc bộ Lập trình Web”** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với Card có header màu xanh lá, bố cục lưới biểu mẫu 2 cột responsive (`row g-5` + `md:col-6`), nút radio/checkbox chuẩn v6, kiểm tra dữ liệu bằng JavaScript (`data-bs-validate` + `checkValidity()`) và hộp thông báo `.alert.theme-success`.

## Kỹ thuật áp dụng
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.card`, `.bg-success.fg-contrast-success`, `row g-5`, `md:col-6`, `.form-field`, `<select class="form-control">`, `input.radio`, `input.check`, `.btn-solid.theme-secondary`, `.btn-solid.theme-success`, `.alert.theme-success`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<main>`, `<section>`, `<footer>`, `role="radiogroup"`, `role="alert"`, `aria-live="polite"`, `aria-labelledby`, khớp đầy đủ `<label for>` và `id`.
- **JavaScript:** Chặn submit mặc định bằng `e.preventDefault()`, kiểm tra hợp lệ bằng `checkValidity()` / `reportValidity()`, cập nhật thông báo an toàn với `textContent` và ẩn lại khi bấm **Nhập lại**.
- **CSS tùy chỉnh:** `.club-card { max-width: 720px; }`, `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex26
```

## Cách sử dụng
1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (hoặc trình duyệt web).
2. Điền đầy đủ Họ và tên, Mã sinh viên, Email, chọn Lớp và Kỹ năng yêu thích.
3. Nhấn **Đăng ký ngay** để hiển thị thông báo đăng ký thành công bên dưới form, hoặc nhấn **Nhập lại** để xóa dữ liệu và ẩn thông báo.

## Ảnh minh họa
![Demo Bài 26 - Form đăng ký CLB Lập trình Web với Bootstrap 6](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)