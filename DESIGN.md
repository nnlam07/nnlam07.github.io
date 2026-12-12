---
name: RIO·HUB
description: Cửa hàng đồ Minecraft handmade của Rio, world "Sảnh trade villager"
colors:
  paper: "#E9D8AC"
  paper-2: "#D9C48F"
  ink: "#241608"
  ink-soft: "#5C4A2E"
  night: "#17100A"
  night-2: "#221709"
  wood: "#3B2F22"
  wood-2: "#6B4A2B"
  line: "#1E150B"
  tan: "#C9A96E"
  emerald: "#35C46A"
  emerald-deep: "#17A94A"
  emerald-ink: "#0E2A17"
  emerald-text: "#7EC850"
  emerald-text-on-paper: "#1E5A34"
  red: "#B23A2E"
  forest-sky-top: "#111B20"
  forest-sky-bottom: "#243238"
  forest-far: "#35484B"
  forest-middle: "#2B4338"
  forest-near: "#1F372B"
  forest-trunk: "#3B2F22"
  forest-moon: "#D9C48F"
  forest-star: "#E9D8AC"
  tint-a: "#5B8C4A"
  tint-b: "#C77B4B"
  tint-c: "#7A6BB8"
  tint-d: "#C95A8C"
  tint-e: "#4B87A8"
  tint-f: "#A8A04B"
typography:
  display:
    fontFamily: "'Chakra Petch', sans-serif"
    fontSize: "clamp(2.2rem, 5vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  headline:
    fontFamily: "'Chakra Petch', sans-serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.3rem)"
    fontWeight: 700
  title:
    fontFamily: "'Chakra Petch', sans-serif"
    fontSize: "1.12rem"
    fontWeight: 700
  body:
    fontFamily: "'Be Vietnam Pro', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  pixel:
    fontFamily: "'Press Start 2P', monospace"
    fontSize: "11px"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  section: "72px"
components:
  button-primary:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.emerald-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  button-ghost:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  trade-row:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "11px 14px"
  price-plaque:
    backgroundColor: "{colors.line}"
    textColor: "{colors.emerald-text}"
    rounded: "{rounded.sm}"
    padding: "9px 14px"
---

# Design System: RIO·HUB

## Overview

**Creative North Star: "Quầy trade villager trong đêm enchant"**

Mọi sản phẩm trình bày như một cuộc trao đổi trong Minecraft: đồ đặt trong slot bevel,
tên và lore bên phải, mũi tên, giá đổi lấy trong plaque emerald. Trang là một quầy hàng
thật đặt trước nền rừng pixel ban đêm, có trăng vuông, đồi xa và hai lớp thông hình khối.
Rừng chỉ tạo bầu không khí; panel parchment giữ vùng đọc rõ. Parchment và gỗ là chất liệu
chính, emerald là tiền tệ duy nhất. Chiều sâu đến từ bevel 3px, keyline và bóng cứng.

**Key Characteristics:**
- Panel parchment trong khung gỗ, slot bevel kiểu inventory Minecraft
- Trạng thái vẽ bằng ký hiệu (tem, dấu +/×, nét), không chỉ dựa vào màu
- Một authored moment duy nhất: 4 hàng hero hiện ra một lần khi tải

## Colors

Bảng màu lấy từ thế giới Minecraft: giấy parchment, gỗ, mực ink, một màu tiền tệ emerald.

### Primary
- **Villager Parchment** (#E9D8AC): nền panel, thẻ FAQ, toast. Bề mặt đọc chính.
- **Trade Row Tan** (#D9C48F): nền hàng trade trên parchment, phân tầng một mức.

### Accent
- **Emerald Bright** (#35C46A): duy nhất cho nút CTA và thanh XP. Không dùng ở nơi khác.
- **Emerald Price** (#7EC850): chữ giá trên nền tối (9.21:1).
- **Ink Emerald** (#1E5A34): chữ xanh và chip trạng thái trên parchment (5.80:1).

### Neutral
- **Forest Night Sky** (#111B20): nền canvas phía sau các panel; lớp trời pixel.
- **Distant Ridge** (#35484B): đồi xa tạo lớp sâu phía chân trời.
- **Deep Pine** (#2B4338): lớp thông giữa.
- **Near Pine** (#1F372B): lớp rừng tiền cảnh.
- **Deep Forest Ground** (#15261E): nền đất phía dưới rừng.
- **Moonlight** (#D9C48F): trăng vuông, cùng họ parchment.
- **Pixel Star** (#E9D8AC): sao điểm nhỏ, cùng màu nền panel.
- **Deep Slot Wood** (#3B2F22): slot, strip, nền nút ghost trên tối.
- **Oak Frame** (#6B4A2B): khung panel, topbar.
- **Keyline** (#1E150B): mọi viền bevel, nền price plaque.
- **Deep Ink** (#241608): chữ trên parchment (12.47:1).
- **Faded Ink** (#5C4A2E): chữ phụ trên parchment (6.02:1).
- **Tan Lore** (#C9A96E): chữ phụ trên nền tối (8.42:1).
- **Redstone Mark** (#B23A2E): focus ring, dấu vẽ lớn; chỉ dùng cho large text/ký hiệu (4.21:1).

### Named Rules
**The Emerald Is Money Rule.** Emerald chỉ xuất hiện ở giá và nút đặt hàng. Sự hiếm
đó làm giá đọc được trong nửa giây.

## Typography

**Display Font:** Chakra Petch (sans-serif vuông khỏe, hỗ trợ tiếng Việt)
**Body Font:** Be Vietnam Pro (hỗ trợ tiếng Việt, đọc mượt)
**Label/Pixel Font:** Press Start 2P — chỉ logo RIO·HUB và số HUD (LV, 120+ ĐƠN)

**Character:** Vuông, khỏe, hơi game: display có cá tính pixel-craft mà không vào kiểu
monospace "hack cho có". Ba face đều có lý do chọn ghi rõ và đều hỗ trợ tiếng Việt.

### Hierarchy
- **Display** (700, clamp 2.2-3.2rem, 1.05): h1 hero, uppercase, tracking 0.01em.
- **Headline** (700, clamp 1.7-2.3rem): h2 section, uppercase, gạch dưới 4px oak.
- **Title** (700, 1.12rem): tên sản phẩm trong trade row.
- **Body** (400, 1rem, 1.6, tối đa 62ch): đoạn mô tả, lore.
- **Label** (600-700, 11px tối thiểu, Press Start 2P chỉ cho HUD số): nhãn chức năng.
- **Meta band** (.72-1.05rem, Be Vietnam Pro): các bước chữ phụ đã dùng trong build —
  lore hàng (.9rem), nhãn small (.78rem), foot-note (.92rem), btn-lg (1.05rem), dấu FAQ (1.3rem),
  giá modal (1.5rem). Đây là band đã ghi nhận từ build, không phải mời thêm giá mới tùy tiện.

### Named Rules
**The 11px Floor Rule.** Chữ chức năng nhỏ nhất là 11px, kể cả trong pixel font.

## Layout

Container 1160px, panel cửa hàng 960px. Nhịp dọc: 72px section (52px mobile), tiêu đề
cách trên nhiều hơn dưới. Bốn trạng thái width, breakpoint đặt ở chỗ nội dung vỡ thật:
nav desktop ≥1021px; nav gập thành menu có nhãn "Menu" ≤1020px (dải 760-1020 giữ nút
Discord trên topbar); 1 cột ≤760px; ẩn nút Discord trên topbar ≤600px. Trade row xếp
dọc trên mobile: slot + nội dung hàng trên, giá full-width hàng dưới. Không có
horizontal overflow ở mọi width đã quét (1440 → 390).

## Elevation & Depth

Chiều sâu UI là bevel, không phải blur: bóng cứng 3px cùng keyline; panel nổi trên nền
rừng bằng bóng mềm lớn (0 24px 50px rgba(0,0,0,.55)). Slot dùng inset bevel sáng/tối
2px. Nền rừng là canvas pixel tĩnh, chỉ vẽ lại khi viewport đổi kích thước; không có
animation tự chạy.

### Shadow Vocabulary
- **Hard bevel** (`3px 3px 0 var(--line)`): nút, hàng, tab, thẻ FAQ. Hover 4px, active 1px.
- **Panel ground** (`0 24px 50px rgba(0,0,0,.55)`): panel chính nổi trên rừng.
- **Slot inset** (`inset 2px 2px 0 rgba(233,216,172,.14), inset -2px -2px 0 rgba(0,0,0,.4)`): miệng slot.

## Shapes

Radius duy nhất 4px (không pill). Mọi bề mặt có viền keyline 3px (2px cho chi tiết nhỏ).
Slot và mini-slot vuông 1:1. Tem trạng thái là nhãn giấy nhỏ góc slot, không phải capsule glow.

## Components

### Buttons
- **Shape:** 4px, viền 3px keyline, min-height 44px.
- **Primary:** emerald + chữ emerald-ink, bóng cứng; hover nhấc 1px, active nhấn 2px.
- **Ghost:** nền wood, chữ paper, viền tan trên tối; hover nhấc + bóng cứng.
- **Focus:** outline 3px red trên parchment, emerald trong bối cảnh nền tối, offset 2px.

### Trade Row (signature)
- **Shape:** hàng full-width, slot vuông trái, mũi tên phải, plaque giá ngoài cùng.
- **States:** hover nhấc + bóng 4px; active nhấn; toàn hàng là button mở thẻ hàng.
- **Price plaque:** nền keyline, chữ emerald, giá cũ gạch, nhãn "đổi lấy".

### Stall Tabs
- **Style:** tab gỗ viền keyline; active: nền emerald, chữ ink, nhấn xuống 2px.
- **State:** `aria-pressed`, không dùng màu một mình.

### Modal thẻ hàng
- **Shape:** khung gỗ 12px, grid ảnh 340px + lore parchment; ảnh 4:3.2 (16:9 mobile).
- **Focus:** mở focus vào nút đóng, Tab khóa trong hộp, Escape đóng, trả focus về cũ.

## Do's and Don'ts

### Do:
- **Do** dùng bevel 3px + keyline cho mọi bề mặt bậc thang.
- **Do** giữ emerald chỉ cho giá và CTA chính.
- **Do** vẽ trạng thái bằng ký hiệu (tem, dấu, nét) kèm màu.
- **Do** kiểm tra contrast 4.5:1 (chữ thường) bằng công thức trước khi dùng màu mới.

### Don't:
- **Don't** dùng gradient, glow, glassmorphism hay grid nền: world là bevel phẳng trước rừng pixel ban đêm.
- **Don't** dùng emoji làm icon: icon là SVG vẽ nét thống nhất.
- **Don't** đặt kicker/eyebrow trên tiêu đề section: heading tự nói.
- **Don't** vẽ rừng, trăng hoặc sao lên trên panel parchment; cảnh chỉ nằm ở canvas nền.
