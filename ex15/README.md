# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Mô tả
Ứng dụng mô phỏng máy tính bỏ túi hoạt động thực tế với màn hình LCD 2 dòng (biểu thức đang nhập và kết quả cỡ lớn `34px`), bàn phím lưới 4 cột × 5 hàng trong đó nút số `0` chiếm 2 cột, hỗ trợ đầy đủ cả thao tác bấm nút và gõ bàn phím.

## Kỹ thuật áp dụng
- **HTML5 ngữ nghĩa:** `<header>`, `<main>`, `<section>`, `<footer>` ngang hàng, kèm `aria-label`, `aria-live="polite"` và `role="group"`.
- **CSS3 hiện đại:** Biến CSS (`:root`), bàn phím `grid-template-columns: repeat(4, 1fr)`, nút `0` dùng `grid-column: span 2`, font hệ thống và monospace cho màn hình, `:focus-visible`, `@media (prefers-reduced-motion: reduce)`.
- **JavaScript an toàn:** Tính toán biểu thức bằng thuật toán **Shunting-yard → RPN** (không sử dụng `eval()` hay `new Function()`), hỗ trợ `+`, `−`, `×`, `÷`, `%`, `()` và kiểm tra lỗi chia 0 / cú pháp.

## Cài đặt
```bash
git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
cd cse122-2551261016/ex15
```

## Cách sử dụng
1. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy bằng tiện ích **Live Server** trong Visual Studio Code.
2. Bấm các nút trên giao diện hoặc gõ trực tiếp trên bàn phím (`0–9`, `.`, `+`, `-`, `*`, `/`, `(`, `)`, `Enter` để tính, `Backspace` để xóa lùi, `Esc`/`C` để xóa sạch).
3. Ví dụ kiểm thử: nhập `12+8×3` rồi nhấn `=` → kết quả hiển thị **`36`**.

## Ảnh minh họa
![Demo Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản](images/preview.png)

## Tác giả / Liên hệ
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)