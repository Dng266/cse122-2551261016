# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Yêu cầu bài tập
- Thiết kế biểu mẫu liên hệ khách hàng đặt trong khung rộng `660px`, bo góc `12px`, đổ bóng nhẹ.
- Header nền xanh cổ vịt đậm (`#0f766e`), chữ trắng với tiêu đề và mô tả ngắn.
- Bố trí 2 hàng đầu dạng lưới 2 cột (`1fr 1fr`), gồm các trường Họ và tên, Email, Số điện thoại, Chủ đề (`<select>`), ô Nội dung (`<textarea rows="4">`), hộp kiểm đồng ý nhận email và cặp nút Gửi liên hệ / Nhập lại.

## Kỹ thuật áp dụng
- HTML5 Form (`<form>`, `<label for="...">`, `<input type="text|email|tel|checkbox">`, `<select>`, `<textarea>`, `<button type="submit|reset">`) kèm ràng buộc `required`, `autocomplete` và `inputmode`.
- CSS Grid (`grid-template-columns: 1fr 1fr`), Flexbox, biến CSS (`:root`), trạng thái `:focus` và Responsive (`@media`).