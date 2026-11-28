/* ============================================================
   RioHub: DỮ LIỆU SẢN PHẨM
   Sửa / thêm / xóa sản phẩm ở đây, trang tự cập nhật.
   ------------------------------------------------------------
   Các trường:
   id        : mã duy nhất, không trùng
   title     : tên sản phẩm
   category  : 'minecraft' | 'tool' | 'design' | 'service'
   desc      : mô tả ngắn (1-2 câu)
   price     : giá (số, VND); oldPrice: giá gạch ngang (tùy chọn)
   badge     : 'Mới' | 'Hot' | 'Bán chạy'  (hoặc bỏ trống '')
   img       : ảnh (đang dùng ảnh miễn phí từ Unsplash, có thể thay
               bằng URL images.unsplash.com bất kỳ)
   features  : danh sách điểm nổi bật, hiện trong popup chi tiết
   link      : link mua hàng thật (shopee/gumroad/paypal...);
               để '#' nếu chưa có link: nút Mua sẽ nhắc nhở.
   ============================================================ */

const PRODUCTS = [
  {
    id: "resource-pack-32x",
    title: "Mega Resource Pack 32x",
    category: "minecraft",
    desc: "Resource pack 32x vẽ tay hơn 300 texture, tối ưu PvP & Survival, giữ nguyên phong cách Minecraft gốc.",
    price: 150000,
    oldPrice: 200000,
    badge: "Bán chạy",
    img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=70",
    features: [
      "300+ texture vẽ tay độ phân giải 32x",
      "Tối ưu FPS, không ảnh hưởng hiệu năng",
      "Hỗ trợ từ 1.8 đến bản mới nhất",
      "Cập nhật miễn phí trọn đời"
    ],
    link: "#"
  },
  {
    id: "pixel-item-pack",
    title: "Pixel Item Pack: 50+ vật phẩm",
    category: "minecraft",
    desc: "Gói 50+ vật phẩm pixel art: mũ, kiếm, pet, hiệu ứng... cho server RPG của bạn.",
    price: 90000,
    oldPrice: 0,
    badge: "Mới",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=70",
    features: [
      "50+ sprite vật phẩm pixel art",
      "Kèm PNG + cấu hình plugin sẵn",
      "Tự do sử dụng cho server của bạn",
      "Nhận chỉnh màu theo yêu cầu"
    ],
    link: "#"
  },
  {
    id: "custom-skin",
    title: "Custom Skin Commission",
    category: "minecraft",
    desc: "Vẽ skin riêng theo ý tưởng của bạn (người thật, anime, hero...), giao file .png nhập vào game là chạy.",
    price: 60000,
    oldPrice: 0,
    badge: "",
    img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=70",
    features: [
      "Vẽ tay theo ảnh / ý tưởng của bạn",
      "Sửa không giới hạn trong 3 lượt",
      "Giao file skin 64x64 & HD 128x128",
      "Giao trong 24h"
    ],
    link: "#"
  },
  {
    id: "bossarena-plugin",
    title: "BossArena Plugin (Spigot)",
    category: "tool",
    desc: "Plugin Spigot/Paper quản lý boss, arena và phần thưởng, cấu hình toàn bộ qua config, không cần code.",
    price: 250000,
    oldPrice: 300000,
    badge: "Hot",
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=70",
    features: [
      "Hỗ trợ Spigot & Paper 1.16+",
      "Tạo boss, skill, arena qua config",
      "Tích hợp PlaceholderAPI & Vault",
      "Bảo hành 30 ngày + cập nhật"
    ],
    link: "#"
  },
  {
    id: "discord-bot",
    title: "Discord Bot Setup",
    category: "tool",
    desc: "Thiết lập Discord bot cho shop/server: ticket, đặt hàng, tự động phân quyền và thông báo.",
    price: 120000,
    oldPrice: 0,
    badge: "",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=70",
    features: [
      "Hệ thống ticket & đặt hàng",
      "Webhook thông báo đơn tự động",
      "Tùy chỉnh logo, lệnh, ngôn ngữ",
      "Bàn giao source + hướng dẫn"
    ],
    link: "#"
  },
  {
    id: "logo-banner",
    title: "Logo & Banner Channel",
    category: "design",
    desc: "Thiết kế logo + banner phong cách gaming/pixel, trọn bộ dùng được ngay cho YouTube, Discord, Twitch.",
    price: 200000,
    oldPrice: 250000,
    badge: "Bán chạy",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=70",
    features: [
      "Logo 2 phương án + chỉnh không giới hạn",
      "Banner khổ YouTube / Twitch / Discord",
      "File PNG, JPG kèm file source",
      "Giao trong 48h"
    ],
    link: "#"
  },
  {
    id: "thumbnail",
    title: "Thumbnail YouTube Gaming",
    category: "design",
    desc: "Thumbnail bắt mắt chuẩn gaming, tối ưu tỷ lệ click cho video Minecraft & mini game.",
    price: 50000,
    oldPrice: 0,
    badge: "",
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=70",
    features: [
      "1–2 phương án theo nội dung video",
      "Xuất chuẩn 1280x720",
      "Sửa đến khi ưng ý",
      "Giao trong 24h"
    ],
    link: "#"
  },
  {
    id: "pixel-art",
    title: "Pixel Art Commission",
    category: "design",
    desc: "Nhận vẽ tranh pixel art nhân vật, cảnh, logo... mọi kích thước, dùng làm avatar, poster, hiệu ứng game.",
    price: 80000,
    oldPrice: 0,
    badge: "Mới",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=70",
    features: [
      "Vẽ tay từng pixel, không dùng AI",
      "Size tùy chọn từ 32px đến 512px",
      "Giao PNG + sprite sheet",
      "Sửa 2 lượt miễn phí"
    ],
    link: "#"
  },
  {
    id: "server-setup",
    title: "Minecraft Server Setup",
    category: "service",
    desc: "Setup server Minecraft trọn gói: cài core, plugin, resource pack, anti-cheat và tối ưu chống lag.",
    price: 300000,
    oldPrice: 0,
    badge: "",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=70",
    features: [
      "Cài Paper/Purpur + 20 plugin cơ bản",
      "Tối ưu RAM & cấu hình chống lag",
      "Gắn resource pack + menu spawn",
      "Hỗ trợ vận hành 7 ngày"
    ],
    link: "#"
  }
];

/* Danh mục hiển thị ở bộ lọc, thêm danh mục mới tại đây */
const CATEGORIES = [
  { id: "all",       label: "Tất cả" },
  { id: "minecraft", label: "🧱 Minecraft" },
  { id: "tool",      label: "⚙️ Plugin & Tool" },
  { id: "design",    label: "🎨 Thiết kế" },
  { id: "service",   label: "🛠️ Dịch vụ" }
];
