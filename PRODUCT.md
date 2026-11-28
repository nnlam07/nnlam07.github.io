# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS thuần (không build step), data sản phẩm trong `js/products.js`. Deploy bằng static host (GitHub Pages / Netlify / Vercel).

## Users

Người chơi Minecraft và cộng đồng server Việt Nam mua sản phẩm số. Ba nhóm truy cập chính: (1) người chơi mua resource pack, skin, pixel art, vật phẩm; (2) chủ server cần plugin và setup; (3) streamer/YouTuber cần logo, banner, thumbnail. Việc của họ khi vào hub: xem danh mục, đánh giá chất lượng và giá, rồi nhắn Discord/email để đặt mua.

## Product Purpose

Hub cá nhân của Rio: giới thiệu bản thân (Minecraft Creator, Digital Seller) và ghim các sản phẩm thương mại số đang bán. Thành công là khách tin tưởng đủ để nhắn Discord đặt mua.

## Positioning

100% handmade (tự vẽ, tự code, không dùng asset có sẵn), bảo hành 30 ngày, giao trong 24h: một creator duy nhất chịu trách nhiệm từ lúc đặt hàng đến sau khi bán, khác với chợ asset vô danh.

## Operating Context

Mua bán qua Discord (kênh chính) và email; thanh toán chuyển khoản; giao file kèm hướng dẫn cài đặt. Khách Việt Nam, nội dung tiếng Việt. Trang tĩnh, không backend, mọi giao dịch diễn ra ngoài trang.

## Capabilities and Constraints

- Data sản phẩm nằm trong `js/products.js` (id, title, category, price, badge, img, features, link).
- Link mua thật chưa gắn (đang là `#`): nút mua phải phản hồi trung thực khi chưa có link, chủ trang sẽ tự gắn.
- Không backend, không form: mọi chuyển đổi đi qua Discord/email bên ngoài.
- Ảnh sản phẩm đang dùng ảnh Unsplash (giấy phép thương mại miễn phí) làm ảnh tạm, chủ trang thay ảnh thật sau.

## Brand Commitments

- Tên hiển thị "Rio", logo chữ "RIOHUB", Discord "rio_mc", email "hi@riohub.vn", social "@riohub": chủ trang xác nhận giữ làm placeholder và tự thay sau.
- Motif nhận diện đã tồn tại: hiệu ứng "mưa ký tự Matrix" ở hero (giọng hacker/pixel), người dùng yêu cầu rõ ràng.
- Ngôn ngữ trang: tiếng Việt.

## Evidence on Hand

- Số liệu do chủ trang xác nhận là THẬT (28/11/2026): 120+ sản phẩm đã bán, 85+ khách hàng, 4.9★ đánh giá trung bình, 4+ năm kinh nghiệm. Được phép hiển thị (R-17 thỏa).
- KHÔNG có testimonial thật, KHÔNG có logo khách hàng thật: không được tạo section testimonial hay "trusted by" giả.
- KHÔNG có Terms/Privacy: trang không thu tiền trực tiếp, không được đưa ra tuyên bố bảo mật/compliance.

## Product Principles

1. Bằng chứng thương mại trước lời hứa: số liệu thật, giá thật, quy trình thật, không buzzword.
2. Một người chịu trách nhiệm: mọi CTA dẫn về việc nhắn Discord cho creator thật.
3. Danh mục là nội dung chính: sản phẩm, giá và cách mua là phần dày nhất của trang.
4. Nhanh và thật: trang tĩnh tải tức thì, ảnh có kích thước xác định, không hiệu ứng giả.

## Accessibility & Inclusion

Tiếng Việt; đạt WCAG AA cho contrast; dùng được hoàn toàn bằng bàn phím (modal đóng bằng Escape, focus ring thấy rõ); tôn trọng `prefers-reduced-motion` (mưa Matrix dừng ở 1 khung tĩnh).
