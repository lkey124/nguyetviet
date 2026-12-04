# Nguyệt Việt — Website Bánh Trung Thu Hoàng Gia

Website thương mại điện tử **Nguyệt Việt** được xây dựng lại hoàn toàn từ thiết kế Figma bằng **HTML, CSS, JavaScript thuần** (không dùng framework), giữ nguyên hệ thống giao diện, nối dây prototype, hiệu ứng chuyển cảnh và tài nguyên hình ảnh gốc.

## Cấu trúc dự án
- `index.html` — Trang Chủ (Banner 4 slide tự động + kéo vuốt, dải hoa văn marquee, carousel 5 bánh, danh mục sản phẩm, câu chuyện thương hiệu, quà tặng doanh nghiệp, hộp quà cá nhân hóa, chuyện kể bên chén trà & đánh giá).
- `menu.html` — Thực đơn bánh & hộp quà (lọc danh mục, sắp xếp, phân trang).
- `boxes.html` — Tự tay phối hộp quà 3 bước (quy cách, chất liệu, chọn vị, khắc laser & chọn kiểu chữ).
- `product.html` & `box-detail.html` — Chi tiết bánh & chi tiết hộp quà.
- `cart.html`, `cart-empty.html`, `checkout.html`, `payment-qr.html`, `order-success.html`, `delivery.html`, `invoice.html` — Luồng giỏ hàng, thanh toán VietQR, theo dõi giao hàng và hóa đơn điện tử VAT.
- `about.html`, `policy.html`, `reviews.html` — Giới thiệu, Chính sách & Đánh giá.
- `account.html`, `orders.html`, `login.html`, `register.html`, `forgot-password.html` — Tài khoản & xác thực.
- `css/`, `js/`, `assets/` — Tài nguyên CSS, JavaScript và hình ảnh/SVG cục bộ.

## Cách chạy cục bộ
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy server tĩnh:
```bash
python -m http.server 8080
```
Sau đó truy cập `http://localhost:8080/index.html`.
