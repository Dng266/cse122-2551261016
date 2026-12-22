# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Mô tả
Trang web giới thiệu địa danh du lịch **Mũi Né – Phan Thiết** với bố cục 2 cột (ảnh đồi cát bên trái `300px`, nội dung bên phải), tiêu đề màu vàng đồng (`#C9A227`) có hiệu ứng bóng đổ kép (`text-shadow`), khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`) và tô nổi bật các từ khóa địa danh.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<article>`, `<figure>`, `<section>`, `<mark>`, `<footer>` đặt ngang hàng chuẩn landmark, kèm `width`/`height`, `loading="eager"`, `decoding="async"` và mô tả `alt` chính xác.
- **CSS3 hiện đại:** Bố cục CSS Grid 2 cột (`300px 1fr`), bóng đổ kép `text-shadow`, bóng đổ ảnh `box-shadow`, viền nét đứt `border: 2px dashed #E07B00`, tô sáng từ khóa `.highlight`, biến CSS (`:root`), font hệ thống, `:focus-visible`, `@media` responsive và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex19
```

## Cách sử dụng
- Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.

## Ảnh minh họa
- `images/muine.jpg` — Ảnh đồi cát Mũi Né, Phan Thiết.

![Demo Bài 19 - Mũi Né Huyền bí và quyến rũ](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)