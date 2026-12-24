# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## Mô tả
Trang **“Danh lam thắng cảnh”** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới thẻ **Card** 3 địa danh đồng chiều cao, hộp thoại chi tiết **Dialog** (`<dialog>` gốc của trình duyệt) và **Accordion** dựng trên `<details name="ac">` không cần JavaScript.

## Kỹ thuật áp dụng
- **Bootstrap 6 (`6.0.0-alpha.2`):** Nạp qua CDN (JS dạng `type="module"`), `.row.g-7`, `sm:col-6 lg:col-4`, `.card.h-100.shadow-sm`, `.btn-solid.theme-danger`, `.accordion.theme-primary` với `<details name="ac">`, `<dialog class="dialog" id="md">`.
- **HTML5 ngữ nghĩa & Trợ năng:** `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<dialog aria-labelledby="mdTitle">`, tối ưu ảnh với `width`/`height`/`loading`/`decoding` và mô tả `alt` chính xác.
- **JavaScript Module:** Lắng nghe sự kiện `show.bs.dialog` trên `#md`, đọc `data-title` và `data-info` từ `event.relatedTarget` để cập nhật an toàn vào `#mdTitle` và `#mdBody` bằng `textContent`.
- **CSS tùy chỉnh:** `.card-img-top { height: 175px; object-fit: cover; }`, `:focus-visible` và `@media (prefers-reduced-motion: reduce)`.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex27
```

## Cách sử dụng
1. Mở tệp `index.html` bằng tiện ích **Live Server** trong Visual Studio Code (để ES module Bootstrap 6 hoạt động đầy đủ).
2. Nhấn nút **Chi tiết** trên từng thẻ địa danh để mở hộp thoại `<dialog>` hiển thị lịch trình và giá vé tham khảo.
3. Nhấn vào tiêu đề trong khối Accordion bên dưới để chuyển đổi giữa các mục câu hỏi thường gặp.

## Ảnh minh họa
- `images/2-son-doong.jpg` — Hang Sơn Đoòng
- `images/5-mekong.jpg` — Đồng bằng sông Cửu Long
- `images/6-phong-nha.jpg` — Động Phong Nha

![Demo Bài 27 - Danh lam thắng cảnh với Card, Dialog và Accordion](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)