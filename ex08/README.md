# Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?”

## Yêu cầu bài tập
- Xây dựng cổng thông tin gồm vùng tiêu đề chính, thanh điều hướng dọc bên trái (`210px`) và vùng nội dung chuyên mục bên phải (`1fr`).
- Hỗ trợ liên kết neo nội bộ từ menu tới từng chuyên mục và liên kết “Về đầu trang” kết hợp hiệu ứng cuộn mượt (`scroll-behavior: smooth`).
- Trình bày các bài viết ngắn theo lưới 2 cột gồm tiêu đề, đoạn tóm tắt bên trái và ảnh minh họa rộng `140px` bên phải.

## Kỹ thuật áp dụng
- HTML5 ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) kèm SEO metadata, favicon và kích thước ảnh (`width`, `height`) chống Layout Shift.
- CSS Grid 2 cột (`210px 1fr`), lưới bài viết (`1fr 140px`), liên kết neo nội bộ, biến CSS (`:root`), Dark Mode (`prefers-color-scheme: dark`) và Responsive (`@media`).