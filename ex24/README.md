# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả
Trang **Bảng giá khoá học** gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xếp trên lưới 3 cột cao bằng nhau, sử dụng CSS thuần (không nạp Bootstrap). Gói **Pro** ở giữa được làm nổi bật bằng viền tím chàm `#4f46e5`, hiệu ứng nhấc cao `translateY(-10px)` và đổ bóng màu `rgba(79, 70, 229, 0.22)`. Nội dung gói Pro cập nhật **Bootstrap 6** theo đề ngày 10/12/2026.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<article>`, `<ul>`, `<footer>` ngang hàng chuẩn landmark, kèm `aria-label` và `:focus-visible`.
- **CSS3 hiện đại:** Lưới CSS Grid `repeat(3, 1fr)`, Flexbox dọc trong thẻ kết hợp `flex: 1` trên danh sách quyền lợi để căn thẳng hàng cả 3 nút ở đáy, làm nổi bật `.plan.hot` bằng `border: 2px solid #4f46e5`, `transform: translateY(-10px)` và `box-shadow`, biến CSS (`:root`), `@media (max-width: 768px)` chuyển về 1 cột và bỏ `translateY`, cùng `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex24
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.
- Thu nhỏ màn hình xuống dưới `768px` để kiểm tra giao diện tự động chuyển sang bố cục 1 cột.

## Ảnh minh họa
![Demo Bài 24 - Bảng giá khoá học 3 gói dịch vụ](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)