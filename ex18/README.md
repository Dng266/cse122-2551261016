# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Mô tả
Trang bài viết ẩm thực trình bày câu chuyện về **Bông điên điển – Món ngon mùa nước nổi** với bố cục báo chí 2 cột (`2fr 1fr`), chữ cái đầu rơi (Drop Cap) chỉ áp dụng cho đoạn văn đầu tiên, kết hợp hộp chuyên đề **Hương vị miền Nam** liệt kê 7 đặc sản chia thành 2 cột.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<article>`, `<figure>`, `<aside>`, `<ul>`, `<footer>` đặt ngang hàng chuẩn landmark, kèm `aria-labelledby`, `width`/`height`, `loading="eager"`, `decoding="async"` và mô tả `alt` chính xác.
- **CSS3 hiện đại:** Tiêu đề 2 dòng (`h1 span`), bố cục CSS Grid `2fr 1fr`, bộ chọn `p:first-of-type::first-letter` tạo Drop Cap màu cam `#E65100`, chia cột đa năng `columns: 2` trên danh sách `<ul>`, biến CSS (`:root`), font hệ thống, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex18
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.

## Ảnh minh họa
- `images/Diendien.jpg` — Ảnh bông điên điển mùa nước nổi miền Tây.

![Demo Bài 18 - Bông điên điển và Hương vị miền Nam](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)