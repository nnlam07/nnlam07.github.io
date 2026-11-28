# RIO·HUB: cửa hàng đồ Minecraft handmade

Trang tĩnh (HTML/CSS/JS thuần), không cần cài đặt gì. Mở `index.html` là chạy.

World thiết kế: **"Sảnh trade villager"**, mọi sản phẩm trình bày như một cuộc trao đổi
trong Minecraft (đồ đổi lấy giá), nền đêm là mưa glyph kiểu bàn enchant.
Bản ghi hệ thống thiết kế nằm ở `DESIGN.md`; bối cảnh sản phẩm nằm ở `PRODUCT.md`.

## Cấu trúc

```
Hub/
├── index.html        → nội dung trang (panel cửa hàng, kho, người bán, FAQ, liên hệ)
├── css/style.css     → giao diện world (parchment, gỗ, emerald, bevel)
├── js/products.js    → ⭐ DANH SÁCH SẢN PHẨM: sửa file này nhiều nhất
├── js/main.js        → logic (mưa glyph, render, modal, bộ lọc, copy)
├── PRODUCT.md        → product truth (khách hàng, số liệu thật, cam kết)
├── DESIGN.md         → hệ thống thiết kế (màu, chữ, quy tắc world)
└── README.md
```

## 1. Sửa thông tin cá nhân

Mở `index.html`, tìm phần `seller` (Người bán) và `contact` (Quầy giao dịch):

- Tên "Rio", Discord `rio_mc`, email `hi@riohub.vn`, social `@riohub`: đang là placeholder
  theo thoả thuận, bạn tự thay bằng thông tin thật.
- Muốn đổi mọi nơi cùng lúc: tìm và thay chuỗi `rio_mc` và `riohub`.

## 2. Thêm hoặc sửa sản phẩm

Mở `js/products.js`, mỗi sản phẩm là một object:

```js
{
  id: "ten-khong-dau",          // duy nhất
  title: "Tên sản phẩm",
  category: "minecraft",        // minecraft | tool | design | service
  desc: "Mô tả ngắn 1-2 câu",
  price: 150000,                // VND, chỉ số
  oldPrice: 200000,             // giá gạch ngang (để 0 nếu không có)
  badge: "Bán chạy",            // tem nhỏ góc slot: "" nếu không cần
  img: "https://images.unsplash.com/...",  // ảnh trong slot
  features: ["Điểm nổi bật 1", "Điểm nổi bật 2"],
  link: "#"                     // link mua thật; để "#" thì nút đặt sẽ copy Discord
}
```

- 4 món có `id` nằm trong `FEATURED_IDS` (đầu `js/main.js`) sẽ hiện ở panel cửa hàng trang chính.
- Thêm quầy mới: sửa mảng `CATEGORIES` cuối file.

## 3. Đổi ảnh

Ảnh đang dùng là ảnh miễn phí từ Unsplash (giấy phép cho phép dùng thương mại, không cần
ghi nguồn). Thay URL trong trường `img` bằng ảnh thật của sản phẩm khi có: chụp màn hình
trong game, sample pack, ảnh ký gửi. Alt text hiện tại là tên sản phẩm.

## 4. Đổi màu hoặc chữ

Mở `css/style.css`, sửa các biến đầu file. Các cặp màu mới cần đạt tối thiểu WCAG AA
(4.5:1 với chữ thường): kiểm tra bằng công thức trước khi dùng.

Chữ hiện tại và lý do chọn: Chakra Petch cho tiêu đề (nét vuông khỏe, hỗ trợ tiếng Việt),
Be Vietnam Pro cho thân bài (đọc tốt tiếng Việt), Press Start 2P chỉ cho logo và số HUD
(giọng pixel của Minecraft).

## 5. Đưa lên mạng

Trang là static, dùng miễn phí một trong các cách:

- GitHub Pages: push repo, bật Settings, Pages
- Netlify Drop: kéo thả thư mục vào app.netlify.com/drop
- Vercel: import repo, không cần cấu hình
