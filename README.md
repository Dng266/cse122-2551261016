# Bài tập thực hành môn CSE122 - Phát triển Web

## Giới thiệu
Repository lưu trữ toàn bộ mã nguồn **30 bài thực hành** môn học **CSE122** (từ Bài 01 đến Bài 30), trải qua 4 chương từ HTML5 ngữ nghĩa, JavaScript DOM, CSS3 hiện đại đến **Bootstrap 6 (`6.0.0-alpha.2`)**, đáp ứng tiêu chuẩn trợ năng (Accessibility) và thích ứng màn hình nhỏ (Responsive).

### Chương 1 & 2: HTML5, CSS Cơ bản & JavaScript DOM (`ex01/` – `ex17/`)

#### 1. Bài 01: Trang thơ “Bốn mùa” (`ex01/`)
- **Mô tả ngắn:** Trang web trình bày bài thơ **BỐN MÙA** gồm 3 khổ thơ đặt trong khung nền vàng nhạt (`#FFFDE7`), dải tiêu đề hồng phấn (`#FFD9E6`), phân tách giữa các khổ bằng đường kẻ ngang xanh dương và phối màu chữ đan xen xanh – đỏ.
- **Kỹ thuật sử dụng:** Thẻ ngữ nghĩa (`<article>`, `<h1>`, `<p>`, `<br>`, `<hr>`), biến CSS (`:root`), căn giữa toàn trang bằng Flexbox và thích ứng màn hình nhỏ (`@media`).

#### 2. Bài 02: Quảng cáo tour du lịch “Hành trình Trung Hoa” (`ex02/`)
- **Mô tả ngắn:** Trang banner quảng cáo hành trình du lịch khám phá Trung Hoa với nền vàng mù tạt chuyển sắc, chữ trắng đổ bóng và hình ảnh Vạn Lý Trường Thành bố trí nổi bên phải đoạn văn.
- **Kỹ thuật sử dụng:** Nền chuyển sắc `linear-gradient`, đổ bóng chữ `text-shadow`, căn đều hai lề `text-align: justify`, bố cục ảnh chèn nổi `float: right` và thích ứng thiết bị di động (`@media`).

#### 3. Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long (`ex03/`)
- **Mô tả ngắn:** Trang bài viết giới thiệu Di sản thiên nhiên thế giới Vịnh Hạ Long với nền biển chuyển sắc, khung bài viết trắng bo góc, hộp dẫn nhập (Sapo) xanh đậm nổi bật, chữ cái đầu mỗi đoạn thân bài phóng to kiểu Drop Cap và hình ảnh Vịnh Hạ Long chèn nổi bên phải.
- **Kỹ thuật sử dụng:** Nền chuyển sắc `linear-gradient`, phần tử giả `::first-letter` tạo Drop Cap, hộp Sapo nổi bật, ảnh chèn nổi `float: right`, biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

#### 4. Bài 04: Trang giới thiệu thành phố Đà Nẵng (`ex04/`)
- **Mô tả ngắn:** Trang giới thiệu Đà Nẵng – Thành phố đáng sống với tiêu đề chính 2 dòng in hoa, ảnh banner toàn cảnh sông Hàn, thanh tiêu đề phụ căn lề phải nổi bật trên nền xanh da trời đậm (`#1565C0`) và chữ cái đầu mỗi đoạn văn phóng to màu đỏ (`#C62828`).
- **Kỹ thuật sử dụng:** Tiêu đề 2 dòng dùng `<h1>` kết hợp `<span>` (`display: block`), ảnh banner `object-fit: cover`, phần tử giả `::first-letter` tạo Drop Cap màu đỏ, biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

#### 5. Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái (`ex05/`)
- **Mô tả ngắn:** Trang giới thiệu thông tin doanh nghiệp và liên hệ của Công ty Hoa tươi Nhân Ái với bố cục 2 cột (cột trái hiển thị ảnh hoa hồng, cột phải trình bày các mục giới thiệu, liên hệ và dòng bản quyền).
- **Kỹ thuật sử dụng:** Bố cục lưới 2 cột bằng CSS Grid (`grid-template-columns: 220px 1fr`), danh sách không thứ tự `<ul>` kết hợp ký hiệu đầu dòng vuông (`list-style-type: square`) và tròn rỗng (`list-style-type: circle`), biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

#### 6. Bài 06: Bảng danh sách “Các món ngon Hà Nội” (`ex06/`)
- **Mô tả ngắn:** Trang liệt kê 8 món ăn đặc sản Hà Nội trên nền kem ấm (`#FAF3E0`) với bố cục 2 cột gồm hình ảnh minh họa bên trái và bảng danh sách 2 cột (STT, Tên món ăn) tô màu dòng chẵn/lẻ xen kẽ bên phải.
- **Kỹ thuật sử dụng:** Bảng dữ liệu ngữ nghĩa (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`), gộp đường viền `border-collapse: collapse`, bộ chọn giả `nth-child(even)` / `nth-child(odd)`, bố cục CSS Grid 2 cột và thích ứng màn hình nhỏ (`@media`).

#### 7. Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich (`ex07/`)
- **Mô tả ngắn:** Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich với dải băng tiêu đề kép đỏ – hồng nhạt, phần thân chia 2 cột ngăn cách bằng đường kẻ dọc ở giữa, kết hợp ảnh sản phẩm nổi ở góc phải cột trái.
- **Kỹ thuật sử dụng:** Dải tiêu đề kép (`<header>` và `.dai-phu`), bố cục 3 cột CSS Grid (`1fr 1px 1fr`) tạo đường kẻ dọc phân cách, ảnh chèn nổi `float: right`, biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

#### 8. Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” (`ex08/`)
- **Mô tả ngắn:** Trang cổng thông tin nhiều chuyên mục (Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc) với thanh điều hướng dọc bên trái, danh sách bài viết ngắn kèm ảnh minh họa bên phải và liên kết điều hướng cuộn mượt về đầu trang.
- **Kỹ thuật sử dụng:** Bố cục Sidebar + Nội dung chính bằng CSS Grid (`210px 1fr`), liên kết neo nội bộ (`href="#..."`), cuộn mượt `scroll-behavior: smooth`, biến CSS (`:root`) và Responsive (`@media`).

#### 9. Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online) (`ex09/`)
- **Mô tả ngắn:** Trang Hồ sơ cá nhân (CV) 2 cột của sinh viên Nguyễn Văn An gồm cột trái nền xanh chuyển sắc với ảnh đại diện chữ viết tắt (**NA**) vẽ bằng CSS, thông tin liên hệ và cột phải trình bày giới thiệu, 5 thẻ kỹ năng dạng viên thuốc, học vấn và liên kết cá nhân.
- **Kỹ thuật sử dụng:** CSS Grid 2 cột (`280px 1fr`), Flexbox, `border-radius: 50%` vẽ avatar chữ tròn, `border-radius: 999px` tạo thẻ chip kỹ năng, biến CSS (`:root`) và Responsive (`@media`).

#### 10. Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) (`ex10/`)
- **Mô tả ngắn:** Biểu mẫu liên hệ khách hàng đặt trong khung bo góc `660px` với header xanh cổ vịt đậm (`#0f766e`), 2 hàng đầu dạng lưới 2 cột (Họ và tên, Email, Số điện thoại, Chủ đề), ô Nội dung nhiều dòng, hộp kiểm đồng ý nhận email và cặp nút Gửi liên hệ / Nhập lại.
- **Kỹ thuật sử dụng:** HTML5 Form (`<form>`, `<label for>`, `<input>`, `<select>`, `<textarea>`, `<button>`), CSS Grid (`1fr 1fr`), biến CSS (`:root`), trạng thái `:focus` và Responsive (`@media`).

#### 11. Bài 11: Thư viện ảnh danh thắng Việt Nam (`ex11/`)
- **Mô tả ngắn:** Trang thư viện ảnh trên nền giao diện tối hiện đại (`#0f172a`) trình bày bộ sưu tập 6 danh thắng tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo lưới 3 cột × 2 hàng đồng đều.
- **Kỹ thuật sử dụng:** Cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>`, CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 18px`), đồng bộ ảnh `height: 170px; object-fit: cover; display: block;`, biến CSS (`:root`), `:focus-visible` và Responsive (`@media`).

#### 12. Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (`ex12/`)
- **Mô tả ngắn:** Ứng dụng mô phỏng tờ lịch bloc truyền thống hiển thị Năm, Tháng, Ngày, Thứ trong tuần, lời chào tự động theo giờ thực tế và biểu mẫu tra cứu ngày bất kỳ cập nhật trực tiếp bằng JavaScript.
- **Kỹ thuật sử dụng:** `new Date(year, monthIndex, day)`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, `event.preventDefault()`, HTML5 ngữ nghĩa, biến CSS (`:root`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

#### 13. Bài 13: Đồng hồ số điện tử thời gian thực (`ex13/`)
- **Mô tả ngắn:** Ứng dụng đồng hồ điện tử LED 7 thanh hiển thị `hh:mm:ss` bằng bộ ảnh GIF (`00.gif`–`09.gif`) và dấu hai chấm nhấp nháy (`haicham.gif`) trên nền đen `#000000`, kèm lời chào tự động theo giờ hệ thống.
- **Kỹ thuật sử dụng:** `setInterval(updateClock, 1000)`, tách chữ số bằng `Math.floor(n / 10)` và `n % 10`, HTML5 ngữ nghĩa, biến CSS (`:root`), `prefers-reduced-motion` và Responsive (`@media`).

#### 14. Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” (`ex14/`)
- **Mô tả ngắn:** Trang chuyên đề với dải tiêu đề xanh lá đậm (`#2E7D32`) chữ vàng tươi (`#FFEB3B`), đoạn dẫn nhập in nghiêng và lưới 3 cột × 2 hàng hiển thị 6 kỳ quan thiên nhiên Việt Nam kết xuất động từ JavaScript.
- **Kỹ thuật sử dụng:** Kết xuất DOM từ mảng đối tượng JavaScript, CSS Grid (`repeat(3, 1fr)`), ảnh `height: 150px; object-fit: cover;` có viền đáy xanh lá `3px`, HTML5 ngữ nghĩa, `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

#### 15. Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator) (`ex15/`)
- **Mô tả ngắn:** Ứng dụng máy tính bỏ túi với màn hình xanh rêu tối (`#022c22`) chữ xanh lá sáng (`#4ade80`), bàn phím lưới 4 cột × 5 hàng (nút `0` chiếm 2 cột), hỗ trợ cả chuột và bàn phím, tính toán biểu thức an toàn không dùng `eval()`.
- **Kỹ thuật sử dụng:** `grid-template-columns: repeat(4, 1fr)`, `grid-column: span 2`, thuật toán Shunting-yard / RPN trong JavaScript, HTML5 ngữ nghĩa, `:focus-visible` và `prefers-reduced-motion`.

#### 16. Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List) (`ex16/`)
- **Mô tả ngắn:** Ứng dụng To-do List tông tím đậm (`#6d28d9`) cho phép thêm công việc mới, đánh dấu hoàn thành (ô vuông tím, chữ gạch ngang xám `#9ca3af`), xóa công việc và tự động cập nhật số việc chưa hoàn thành.
- **Kỹ thuật sử dụng:** Quản lý mảng trạng thái trong JavaScript, thao tác DOM an toàn với `createElement` + `DocumentFragment`, `localStorage`, HTML5 ngữ nghĩa, `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

#### 17. Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) (`ex17/`)
- **Mô tả ngắn:** Biểu mẫu đăng ký tài khoản gồm 4 trường (Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu) với phản hồi trực quan viền xanh lá (`#16a34a`) khi hợp lệ và viền đỏ (`#dc2626`) nền hồng nhạt (`#fef2f2`) kèm lý do lỗi cụ thể khi không hợp lệ.
- **Kỹ thuật sử dụng:** Client-side Validation bằng JavaScript, Regex kiểm tra Email, đối chiếu mật khẩu nhập lại, sự kiện `input` và `submit`, HTML5 ngữ nghĩa, ARIA (`aria-invalid`, `aria-describedby`, `aria-live`), `:focus-visible` và `prefers-reduced-motion`.

---

### Chương 3: CSS3 Hiện Đại — Bố Cục & Hiệu Ứng Nâng Cao (`ex18/` – `ex24/`)

#### 18. Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột (`ex18/`)
- **Mô tả ngắn:** Trang bài viết ẩm thực với tiêu đề 2 dòng màu cam đậm (`#E65100`), bố cục 2 cột `2fr 1fr` (cột trái có Drop Cap ở đoạn đầu, cột phải là ảnh `Diendien.jpg` bo góc `8px`) và hộp **Hương vị miền Nam** nền xanh nhạt (`#f4fbf4`) viền xanh lá (`#2E7D32`) chia 7 đặc sản thành 2 cột.
- **Kỹ thuật sử dụng:** `grid-template-columns: 2fr 1fr`, `p:first-of-type::first-letter`, `columns: 2`, HTML5 ngữ nghĩa (`<article>`, `<figure>`, `<aside>`), biến CSS (`:root`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

#### 19. Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ” (`ex19/`)
- **Mô tả ngắn:** Trang giới thiệu đồi cát Mũi Né với bố cục 2 cột `300px 1fr`, tiêu đề vàng đồng (`#C9A227`) đổ bóng kép (`text-shadow`), khung nội dung viền nét đứt cam (`2px dashed #E07B00`) và tô nổi bật từ khóa địa danh.
- **Kỹ thuật sử dụng:** `grid-template-columns: 300px 1fr`, `text-shadow` kép, `box-shadow`, `border: 2px dashed #E07B00`, HTML5 ngữ nghĩa (`<article>`, `<figure>`), biến CSS (`:root`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

#### 20. Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (`ex20/`)
- **Mô tả ngắn:** Ứng dụng thử nghiệm 13 hiệu ứng ảnh (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) trên khung tối `#1c2226` kèm dòng chữ nghệ thuật *“Special For You”* ánh kim chuyển sắc.
- **Kỹ thuật sử dụng:** CSS3 `filter`, `transform` (`scaleX`/`scaleY`), `opacity`, `mask-image`, SVG `<filter id="wave">`, `background-clip: text`, HTML5 ngữ nghĩa, ARIA, `:focus-visible` và `prefers-reduced-motion`.

#### 21. Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`ex21/`)
- **Mô tả ngắn:** Cổng thông tin “Hệ thống bài tập Lập trình Web” chia 4 vùng (`banner`, `menu`, `main`, `ads`) bằng CSS Grid Areas thay thế `<frameset>`, với banner đỏ `#C62828`, menu dọc chuyển sắc `#C62828` → `#8E0000` và cột quảng cáo bên phải.
- **Kỹ thuật sử dụng:** `grid-template-areas`, `linear-gradient`, HTML5 ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<aside>`), biến CSS (`:root`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`) gộp 1 cột.

#### 22. Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (`ex22/`)
- **Mô tả ngắn:** Trang minh họa Dark / Light Theme hiện đại với 3 thẻ thông tin, nút gạt hình viên thuốc (`64px × 32px`), chuyển màu mượt không bị giật và lưu trạng thái vào `localStorage`.
- **Kỹ thuật sử dụng:** CSS Custom Properties (`:root` và `body.dark`), `transition`, JavaScript `classList.toggle`, `role="switch"` / `aria-checked`, `aria-live="polite"`, `:focus-visible` và `prefers-reduced-motion`.

#### 23. Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`ex23/`)
- **Mô tả ngắn:** Thư viện 6 danh thắng Việt Nam dạng lưới 3 cột, ô ảnh bo góc `12px` đổ bóng mềm, hiệu ứng phóng to mượt (`transform: scale(1.12)`) khi rê chuột và lớp phủ tên địa danh dùng `position: absolute` + `linear-gradient`.
- **Kỹ thuật sử dụng:** CSS Grid (`repeat(3, 1fr)`), `overflow: hidden`, `object-fit: cover`, `transform: scale(1.12)`, `position: absolute`, `linear-gradient`, HTML5 ngữ nghĩa (`<figure>`, `<figcaption>`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

#### 24. Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) (`ex24/`)
- **Mô tả ngắn:** Bảng giá khoá học gồm 3 gói (**Starter**, **Pro**, **Team**) xếp trên lưới 3 cột cao bằng nhau bằng CSS thuần; gói **Pro** ở giữa nổi bật với viền chàm `2px solid #4f46e5`, `translateY(-10px)`, bóng màu `rgba(79, 70, 229, 0.22)` và quyền lợi `Bootstrap 6`.
- **Kỹ thuật sử dụng:** CSS Grid (`repeat(3, 1fr)`), Flexbox dọc (`flex: 1` căn nút thẳng hàng đáy), `.plan.hot`, `transform: translateY(-10px)`, biến CSS (`:root`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media` ≤ `768px`).

---

### Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6 (`ex25/` – `ex30/`)

#### 25. Bài 25: Trang du lịch với Navbar & Grid (`ex25/`)
- **Mô tả ngắn:** Trang chủ **CSE.TLU Travel** giới thiệu 3 điểm đến du lịch Việt Nam (Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan) bằng Bootstrap 6 với thanh điều hướng co giãn dạng Drawer, khối Hero Banner và lưới 12 cột.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`, JS `type="module"`), `lg:navbar-expand`, `data-bs-theme="dark"`, `<dialog class="drawer drawer-end">`, `fs-3xl`, `row g-7`, `md:col-4`, `.card.h-100.shadow-sm`, `scroll-behavior: smooth` và `prefers-reduced-motion`.

#### 26. Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap (`ex26/`)
- **Mô tả ngắn:** Biểu mẫu đăng ký Câu lạc bộ Lập trình Web đặt trong thẻ Card có header xanh lá, lưới 2 cột responsive, nhóm radio chọn kỹ năng nằm ngang, kiểm tra hợp lệ bằng JavaScript và hộp thông báo thành công.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`), `form.row.g-5`, `md:col-6`, `.form-field`, `<select class="form-control">`, `input.radio`, `input.check`, `data-bs-validate`, `checkValidity()`, `.alert.theme-success` và `aria-live="polite"`.

#### 27. Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (`ex27/`)
- **Mô tả ngắn:** Trang **“Danh lam thắng cảnh”** kết hợp lưới 3 thẻ địa danh (Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha), hộp thoại chi tiết `<dialog>` gốc và khối Câu hỏi thường gặp dùng Accordion.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`), `row g-7`, `sm:col-6 lg:col-4`, `<details class="accordion-item" name="ac">`, `<dialog class="dialog" id="md">`, lắng nghe sự kiện `show.bs.dialog` trong `<script type="module">` và cập nhật an toàn bằng `textContent`.

#### 28. Bài 28: Trình chiếu ảnh Carousel & Tabs (`ex28/`)
- **Mô tả ngắn:** Trang giới thiệu hành trình du lịch kết hợp trình chiếu ảnh Carousel tự chạy và thanh chuyển đổi 3 tab thông tin (**Giới thiệu**, **Lịch trình**, **Chi phí**).
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`), `.carousel.carousel-overlay.slide`, `data-bs-autoplay="true"`, chú thích tự dựng bằng tiện ích (`position-absolute`, `bg-black bg-opacity-50`), `.carousel-overlay-controls`, `.nav.nav-pills`, `.tab-content` / `.tab-pane` và đầy đủ vai trò ARIA.

#### 29. Bài 29: Bảng dữ liệu sinh viên & Phân trang (`ex29/`)
- **Mô tả ngắn:** Trang **“Bảng kết quả học tập”** trình bày danh sách 5 sinh viên theo chuẩn bảng quản trị kèm huy hiệu học kỳ, huy hiệu trạng thái (**Đạt** / **Thi lại**) và thanh phân trang tương tác.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`), `.table-responsive`, `.table.table-striped.table-hover.align-middle`, `<thead data-bs-theme="dark">`, `.badge.badge-lg.theme-primary`, `.badge.theme-success` / `theme-warning`, `.pagination` và script module chuyển trạng thái `.active` / `disabled`.

#### 30. Bài 30: Bảng điều khiển quản trị Admin Dashboard (`ex30/`)
- **Mô tả ngắn:** Giao diện quản trị toàn màn hình **CSE.TLU Admin** khép lại 30 bài thực hành, gồm thanh bên Sidebar cố định `230px`, 4 thẻ chỉ số KPI kèm thanh tiến độ và danh sách **Tiến độ theo chương**.
- **Kỹ thuật sử dụng:** Bootstrap 6 (`6.0.0-alpha.2`), `.container-fluid.px-0 > .row.g-0.min-vh-100`, `.sidebar` (`.bg-inverse.fg-white`), `.nav.flex-column.gap-1`, `row g-5` + `md:col-3`, `.progress` (`--bs-progress-height: 6px`), `.list-group.list-group-flush` và `.badge.theme-*`.

---

## Cấu trúc thư mục
```text
cse122-2551261016/
├── .gitignore
├── README.md
├── ex01/ ... ex06/       # HTML5 & CSS cơ bản (index.html, css/style.css, images/)
├── ex07/ ... ex11/       # Bố cục Grid, Form & Thư viện ảnh (+ README.md)
├── ex12/ ... ex17/       # JavaScript DOM, Calculator, To-do List & Form Validation (js/script.js)
├── ex18/ ... ex24/       # CSS3 hiện đại, SVG Filter, Grid Areas, Dark Mode & Pricing Table
├── ex25/                 # Bootstrap 6: Navbar Drawer & Grid
│   ├── README.md
│   ├── index.html
│   ├── css/style.css
│   └── images/ (1-vinh-ha-long.jpg, 3-thac-ban-gioc.jpg, 4-fansipan.jpg, preview.png)
├── ex26/                 # Bootstrap 6: Form đăng ký CLB
│   ├── README.md
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/preview.png
├── ex27/                 # Bootstrap 6: Card, Dialog & Accordion
│   ├── README.md
│   ├── index.html
│   ├── css/style.css
│   └── images/ (2-son-doong.jpg, 5-mekong.jpg, 6-phong-nha.jpg, preview.png)
├── ex28/                 # Bootstrap 6: Carousel & Tabs
│   ├── README.md
│   ├── index.html
│   ├── css/style.css
│   └── images/ (1-vinh-ha-long.jpg, 2-son-doong.jpg, 3-thac-ban-gioc.jpg, preview.png)
├── ex29/                 # Bootstrap 6: Tables, Badges & Pagination
│   ├── README.md
│   ├── index.html
│   ├── css/style.css
│   └── images/preview.png
└── ex30/                 # Bootstrap 6: Admin Dashboard
    ├── README.md
    ├── index.html
    ├── css/style.css
    └── images/preview.png
```

## Cách chạy
1. Tải dự án về máy bằng lệnh:
   ```bash
   git clone [https://github.com/Dng266/cse122-2551261016.git](https://github.com/Dng266/cse122-2551261016.git)
   ```
2. Truy cập vào thư mục bài tập tương ứng (`ex01/` đến `ex30/`).
3. Mở tệp `index.html` bằng tiện ích **Live Server** trên Visual Studio Code (khuyến nghị cho các bài `ex25/` – `ex30/` để ES module của Bootstrap 6 hoạt động đầy đủ) hoặc mở trực tiếp bằng trình duyệt web.

## Ảnh demo

### Giao diện Bài 01 — Trang thơ “Bốn mùa”
![Demo Bài 01 - Trang thơ Bốn mùa](ex01/images/preview.png)

### Giao diện Bài 02 — Quảng cáo tour “Hành trình Trung Hoa”
![Demo Bài 02 - Quảng cáo tour Hành trình Trung Hoa](ex02/images/preview.png)

### Giao diện Bài 03 — Trang giới thiệu Di sản Vịnh Hạ Long
![Demo Bài 03 - Trang giới thiệu Di sản Vịnh Hạ Long](ex03/images/preview.png)

### Giao diện Bài 04 — Trang giới thiệu thành phố Đà Nẵng
![Demo Bài 04 - Trang giới thiệu thành phố Đà Nẵng](ex04/images/preview.png)

### Giao diện Bài 05 — Trang giới thiệu Công ty Hoa tươi Nhân Ái
![Demo Bài 05 - Trang giới thiệu Công ty Hoa tươi Nhân Ái](ex05/images/preview.png)

### Giao diện Bài 06 — Bảng danh sách “Các món ngon Hà Nội”
![Demo Bài 06 - Bảng danh sách Các món ngon Hà Nội](ex06/images/preview.png)

### Giao diện Bài 07 — Trang chương trình khuyến mãi dầu gội Double Rich
![Demo Bài 07 - Khuyến mãi dầu gội Double Rich](ex07/images/preview.png)

### Giao diện Bài 08 — Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?”
**Phần 1: Đầu trang, Menu và Chuyên mục Tình yêu và gia đình**
![Demo Bài 08 - Phần 1](ex08/images/preview-1.png)

**Phần 2: Chuyên mục Sức khỏe và Ẩm thực**
![Demo Bài 08 - Phần 2](ex08/images/preview-2.png)

**Phần 3: Chuyên mục Âm nhạc và Chân trang**
![Demo Bài 08 - Phần 3](ex08/images/preview-3.png)

### Giao diện Bài 09 — Trang Hồ sơ cá nhân trực tuyến (CV Online)
![Demo Bài 09 - CV Online](ex09/images/preview.png)

### Giao diện Bài 10 — Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)
![Demo Bài 10 - Biểu mẫu liên hệ khách hàng](ex10/images/preview.png)

### Giao diện Bài 11 — Thư viện ảnh danh thắng Việt Nam (figure / figcaption)
![Demo Bài 11 - Thư viện ảnh danh thắng Việt Nam](ex11/images/preview.png)

### Giao diện Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
![Demo Bài 12 - In lịch tờ theo Ngày – Tháng – Năm](ex12/images/preview.png)

### Giao diện Bài 13 — Đồng hồ số điện tử thời gian thực
![Demo Bài 13 - Đồng hồ số điện tử thời gian thực](ex13/images/preview.png)

### Giao diện Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”
![Demo Bài 14 - 6 Kỳ quan thiên nhiên Việt Nam](ex14/images/preview.png)

### Giao diện Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
![Demo Bài 15 - Máy tính bỏ túi](ex15/images/preview.png)

### Giao diện Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)
![Demo Bài 16 - Danh sách việc cần làm](ex16/images/preview.png)

### Giao diện Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
![Demo Bài 17 - Kiểm tra dữ liệu biểu mẫu](ex17/images/preview.png)

### Giao diện Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột
![Demo Bài 18 - Bông điên điển và Hương vị miền Nam](ex18/images/preview.png)

### Giao diện Bài 19 — Trang địa danh “Mũi Né – Huyền bí và quyến rũ”
![Demo Bài 19 - Mũi Né Huyền bí và quyến rũ](ex19/images/preview.png)

### Giao diện Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
![Demo Bài 20 - Phòng thí nghiệm hiệu ứng ảnh](ex20/images/preview.png)

### Giao diện Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas
![Demo Bài 21 - Cổng thông tin 4 vùng](ex21/images/preview.png)

### Giao diện Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
![Demo Bài 22 - Chế độ Tối và Sáng](ex22/images/preview.png)

### Giao diện Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
![Demo Bài 23 - Thư viện ảnh Hover Zoom](ex23/images/preview.png)

### Giao diện Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
![Demo Bài 24 - Bảng giá khoá học 3 gói](ex24/images/preview.png)

### Giao diện Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)
![Demo Bài 25 - Trang du lịch CSE.TLU Travel](ex25/images/preview.png)

### Giao diện Bài 26 — Form đăng ký CLB Lập trình Web (Bootstrap 6)
![Demo Bài 26 - Form đăng ký CLB Lập trình Web](ex26/images/preview.png)

### Giao diện Bài 27 — Danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6)
![Demo Bài 27 - Danh lam thắng cảnh với Card, Dialog và Accordion](ex27/images/preview.png)

### Giao diện Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)
![Demo Bài 28 - Trình chiếu ảnh Carousel và Tabs](ex28/images/preview.png)

### Giao diện Bài 29 — Bảng kết quả học tập & Phân trang (Bootstrap 6)
![Demo Bài 29 - Bảng kết quả học tập và Phân trang](ex29/images/preview.png)

### Giao diện Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)
![Demo Bài 30 - Admin Dashboard](ex30/images/preview.png)

## Tác giả
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)