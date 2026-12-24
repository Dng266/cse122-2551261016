# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Mô tả
Trang **“Bảng kết quả học tập”** trình bày danh sách 5 sinh viên theo chuẩn bảng quản trị bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, bao gồm đầu bảng nền tối, huy hiệu trạng thái tự động tương phản màu, cuộn ngang trên màn hình nhỏ và thanh phân trang tương tác bằng JavaScript module.

## Kỹ thuật áp dụng
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.table-responsive`, `.table.table-striped.table-hover.align-middle`, `<thead data-bs-theme="dark">`, `.badge.badge-lg.theme-primary`, `.badge.theme-success`, `.badge.theme-warning`, `.pagination.justify-content-center`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<main>`, `<section>`, `<footer>`, `scope="col"` / `scope="row"`, `aria-label`, `aria-current="page"`, `aria-disabled`.
- **JavaScript Module:** Chuyển trạng thái `.active` giữa các trang `1`, `2`, `3` và tự động cập nhật nút **Trước** / **Sau**.
- **CSS tùy chỉnh:** `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex29
```

## Cách sử dụng
1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (để ES module Bootstrap 6 hoạt động đầy đủ).
2. Thu hẹp cửa sổ trình duyệt xuống `375px` để kiểm tra thanh cuộn ngang của `.table-responsive`.
3. Nhấn các số trang `1`, `2`, `3` hoặc nút **Trước** / **Sau** để kiểm tra hiệu ứng chuyển trang.

## Ảnh minh họa
![Demo Bài 29 - Bảng kết quả học tập và Phân trang với Bootstrap 6](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)