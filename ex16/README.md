# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả
Ứng dụng web quản lý danh sách việc cần làm (To-do App) cho phép thêm công việc mới (qua nút **Thêm** hoặc phím **Enter**), bật/tắt trạng thái hoàn thành, xóa công việc và tự động đếm số việc chưa hoàn thành. Dữ liệu được lưu giữ trong `localStorage`.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<form>`, `<ul>`, `<footer>` ngang hàng, kèm nhãn `.sr-only`, `aria-required`, `aria-pressed` và `aria-live="polite"`.
- **CSS3 hiện đại:** Biến CSS (`:root`), Flexbox, font hệ thống, màu tím đậm `#6d28d9`, nút xóa hồng `#fde2e2` chữ đỏ `#b91c1c`, trạng thái `.done` gạch ngang xám `#9ca3af`, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript:** Quản lý mảng trạng thái `tasks`, thao tác DOM an toàn bằng `createElement` + `DocumentFragment`, lưu trữ cục bộ `localStorage` và cập nhật bộ đếm tự động.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex16
```

## Cách sử dụng
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.
2. Nhập tên công việc vào ô input rồi nhấn **Thêm** hoặc phím **Enter**.
3. Nhấn vào dòng công việc (hoặc ô vuông bên trái) để bật/tắt trạng thái hoàn thành.
4. Nhấn nút **Xoá** bên phải để loại bỏ công việc khỏi danh sách; dòng thống kê phía dưới sẽ tự động cập nhật.

## Ảnh minh họa
![Demo Bài 16 - Ứng dụng Quản lý danh sách việc cần làm](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)