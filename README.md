# Bài tập thực hành môn CSE122 - Phát triển Web

## Giới thiệu
Repository lưu trữ toàn bộ mã nguồn các bài thực hành môn học **CSE122** (từ Bài 01 đến Bài 13), được xây dựng bằng HTML5 ngữ nghĩa, CSS3 chuẩn hiện đại, JavaScript tương tác và thích ứng màn hình nhỏ (Responsive).

### 1. Bài 01: Trang thơ “Bốn mùa” (`ex01/`)
- **Mô tả ngắn:** Trang web trình bày bài thơ **BỐN MÙA** gồm 3 khổ thơ đặt trong khung nền vàng nhạt (`#FFFDE7`), dải tiêu đề hồng phấn (`#FFD9E6`), phân tách giữa các khổ bằng đường kẻ ngang xanh dương và phối màu chữ đan xen xanh – đỏ.
- **Kỹ thuật sử dụng:** Thẻ ngữ nghĩa (`<article>`, `<h1>`, `<p>`, `<br>`, `<hr>`), biến CSS (`:root`), căn giữa toàn trang bằng Flexbox và thích ứng màn hình nhỏ (`@media`).

### 2. Bài 02: Quảng cáo tour du lịch “Hành trình Trung Hoa” (`ex02/`)
- **Mô tả ngắn:** Trang banner quảng cáo hành trình du lịch khám phá Trung Hoa với nền vàng mù tạt chuyển sắc, chữ trắng đổ bóng và hình ảnh Vạn Lý Trường Thành bố trí nổi bên phải đoạn văn.
- **Kỹ thuật sử dụng:** Nền chuyển sắc `linear-gradient`, đổ bóng chữ `text-shadow`, căn đều hai lề `text-align: justify`, bố cục ảnh chèn nổi `float: right` và thích ứng thiết bị di động (`@media`).

### 3. Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long (`ex03/`)
- **Mô tả ngắn:** Trang bài viết giới thiệu Di sản thiên nhiên thế giới Vịnh Hạ Long với nền biển chuyển sắc, khung bài viết trắng bo góc, hộp dẫn nhập (Sapo) xanh đậm nổi bật, chữ cái đầu mỗi đoạn thân bài phóng to kiểu Drop Cap và hình ảnh Vịnh Hạ Long chèn nổi bên phải.
- **Kỹ thuật sử dụng:** Nền chuyển sắc `linear-gradient`, phần tử giả `::first-letter` tạo Drop Cap, hộp Sapo nổi bật, ảnh chèn nổi `float: right`, biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

### 4. Bài 04: Trang giới thiệu thành phố Đà Nẵng (`ex04/`)
- **Mô tả ngắn:** Trang giới thiệu Đà Nẵng – Thành phố đáng sống với tiêu đề chính 2 dòng in hoa, ảnh banner toàn cảnh sông Hàn, thanh tiêu đề phụ căn lề phải nổi bật trên nền xanh da trời đậm (`#1565C0`) và chữ cái đầu mỗi đoạn văn phóng to màu đỏ (`#C62828`).
- **Kỹ thuật sử dụng:** Tiêu đề 2 dòng dùng `<h1>` kết hợp `<span>` (`display: block`), ảnh banner `object-fit: cover`, phần tử giả `::first-letter` tạo Drop Cap màu đỏ, biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

### 5. Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái (`ex05/`)
- **Mô tả ngắn:** Trang giới thiệu thông tin doanh nghiệp và liên hệ của Công ty Hoa tươi Nhân Ái với bố cục 2 cột (cột trái hiển thị ảnh hoa hồng, cột phải trình bày các mục giới thiệu, liên hệ và dòng bản quyền).
- **Kỹ thuật sử dụng:** Bố cục lưới 2 cột bằng CSS Grid (`grid-template-columns: 220px 1fr`), danh sách không thứ tự `<ul>` kết hợp ký hiệu đầu dòng vuông (`list-style-type: square`) và tròn rỗng (`list-style-type: circle`), biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

### 6. Bài 06: Bảng danh sách “Các món ngon Hà Nội” (`ex06/`)
- **Mô tả ngắn:** Trang liệt kê 8 món ăn đặc sản Hà Nội trên nền kem ấm (`#FAF3E0`) với bố cục 2 cột gồm hình ảnh minh họa bên trái và bảng danh sách 2 cột (STT, Tên món ăn) tô màu dòng chẵn/lẻ xen kẽ bên phải.
- **Kỹ thuật sử dụng:** Bảng dữ liệu ngữ nghĩa (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`), gộp đường viền `border-collapse: collapse`, bộ chọn giả `nth-child(even)` / `nth-child(odd)`, bố cục CSS Grid 2 cột và thích ứng màn hình nhỏ (`@media`).

### 7. Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich (`ex07/`)
- **Mô tả ngắn:** Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich với dải băng tiêu đề kép đỏ – hồng nhạt, phần thân chia 2 cột ngăn cách bằng đường kẻ dọc ở giữa, kết hợp ảnh sản phẩm nổi ở góc phải cột trái.
- **Kỹ thuật sử dụng:** Dải tiêu đề kép (`<header>` và `.dai-phu`), bố cục 3 cột CSS Grid (`1fr 1px 1fr`) tạo đường kẻ dọc phân cách, ảnh chèn nổi `float: right`, biến CSS (`:root`) và thích ứng màn hình nhỏ (`@media`).

### 8. Bài 08: Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” (`ex08/`)
- **Mô tả ngắn:** Trang cổng thông tin nhiều chuyên mục (Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc) với thanh điều hướng dọc bên trái, danh sách bài viết ngắn kèm ảnh minh họa bên phải và liên kết điều hướng cuộn mượt về đầu trang.
- **Kỹ thuật sử dụng:** Bố cục Sidebar + Nội dung chính bằng CSS Grid (`210px 1fr`), liên kết neo nội bộ (`href="#..."`), cuộn mượt `scroll-behavior: smooth`, biến CSS (`:root`) và Responsive (`@media`).

### 9. Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online) (`ex09/`)
- **Mô tả ngắn:** Trang Hồ sơ cá nhân (CV) 2 cột của sinh viên Nguyễn Văn An gồm cột trái nền xanh chuyển sắc với ảnh đại diện chữ viết tắt (**NA**) vẽ bằng CSS, thông tin liên hệ và cột phải trình bày giới thiệu, 5 thẻ kỹ năng dạng viên thuốc, học vấn và liên kết cá nhân.
- **Kỹ thuật sử dụng:** CSS Grid 2 cột (`280px 1fr`), Flexbox, `border-radius: 50%` vẽ avatar chữ tròn, `border-radius: 999px` tạo thẻ chip kỹ năng, biến CSS (`:root`) và Responsive (`@media`).

### 10. Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) (`ex10/`)
- **Mô tả ngắn:** Biểu mẫu liên hệ khách hàng đặt trong khung bo góc `660px` với header xanh cổ vịt đậm (`#0f766e`), 2 hàng đầu dạng lưới 2 cột (Họ và tên, Email, Số điện thoại, Chủ đề), ô Nội dung nhiều dòng, hộp kiểm đồng ý nhận email và cặp nút Gửi liên hệ / Nhập lại.
- **Kỹ thuật sử dụng:** HTML5 Form (`<form>`, `<label for>`, `<input>`, `<select>`, `<textarea>`, `<button>`), CSS Grid (`1fr 1fr`), biến CSS (`:root`), trạng thái `:focus` và Responsive (`@media`).

### 11. Bài 11: Thư viện ảnh danh thắng Việt Nam (`ex11/`)
- **Mô tả ngắn:** Trang thư viện ảnh trên nền giao diện tối hiện đại (`#0f172a`) trình bày bộ sưu tập 6 danh thắng tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo lưới 3 cột × 2 hàng đồng đều.
- **Kỹ thuật sử dụng:** Cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>`, CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 18px`), đồng bộ ảnh `height: 170px; object-fit: cover; display: block;`, biến CSS (`:root`), `:focus-visible` và Responsive (`@media`).

### 12. Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (`ex12/`)
- **Mô tả ngắn:** Ứng dụng mô phỏng tờ lịch bloc truyền thống hiển thị Năm, Tháng, Ngày, Thứ trong tuần, lời chào tự động theo giờ thực tế và biểu mẫu tra cứu ngày bất kỳ cập nhật trực tiếp bằng JavaScript.
- **Kỹ thuật sử dụng:** `new Date(year, monthIndex, day)`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, `event.preventDefault()`, HTML5 ngữ nghĩa, biến CSS (`:root`), `:focus-visible`, `prefers-reduced-motion` và Responsive (`@media`).

### 13. Bài 13: Đồng hồ số điện tử thời gian thực (`ex13/`)
- **Mô tả ngắn:** Ứng dụng đồng hồ điện tử LED 7 thanh hiển thị `hh:mm:ss` bằng bộ ảnh GIF (`00.gif`–`09.gif`) và dấu hai chấm nhấp nháy (`haicham.gif`) trên nền đen `#000000`, kèm lời chào tự động theo giờ hệ thống.
- **Kỹ thuật sử dụng:** `setInterval(updateClock, 1000)`, tách chữ số bằng `Math.floor(n / 10)` và `n % 10`, HTML5 ngữ nghĩa, biến CSS (`:root`), `prefers-reduced-motion` và Responsive (`@media`).

## Cấu trúc thư mục
```text
cse122-2551261016/
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex02/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── greatwall.jpg
│       └── preview.png
├── ex03/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── vinh-ha-long.jpg
│       └── preview.png
├── ex04/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── da-nang.jpg
│       └── preview.png
├── ex05/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── Rose.gif
│       └── preview.png
├── ex06/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── Bat.gif
│       └── preview.png
├── ex07/
│   ├── README.md
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── DoubleRich.jpg
│       └── preview.png
├── ex08/
│   ├── README.md
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── traucau.jpg
│       ├── comtrua.jpg
│       ├── Suc_khoe_03.jpg
│       ├── nosmoke.jpg
│       ├── Am_thuc.jpg
│       ├── nhac_thieu_nhi.jpg
│       ├── Nhac_dan_ca.jpg
│       ├── preview-1.png
│       ├── preview-2.png
│       └── preview-3.png
├── ex09/
│   ├── README.md
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex10/
│   ├── README.md
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── preview.png
├── ex11/
│   ├── README.md
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       ├── 5-mekong.jpg
│       ├── 6-phong-nha.jpg
│       └── preview.png
├── ex12/
│   ├── README.md
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── Nen.gif
│       └── preview.png
└── ex13/
    ├── README.md
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── 00.gif ... 09.gif
        ├── haicham.gif
        └── preview.png
```

## Cách chạy
1. Tải dự án về máy bằng lệnh: `git clone https://github.com/Dng266/cse122-2551261016.git`
2. Truy cập vào thư mục bài tập tương ứng (`ex01/` đến `ex13/`).
3. Nhấp đúp vào tệp `index.html` để mở trực tiếp bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trên Visual Studio Code.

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

## Tác giả
- **Họ và tên:** Nguyễn Minh Dương
- **Mã sinh viên:** 2551261016
- **Lớp:** 67TTNT1 — Khoa Công nghệ thông tin, Trường Đại học Thủy lợi
- **GitHub:** [@Dng266](https://github.com/Dng266)