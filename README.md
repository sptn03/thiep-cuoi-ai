# 💍 Thiệp Cưới Online - Wedding Invitation Landing Page

Trang landing page thiệp cưới online hiện đại, sang trọng và đầy đủ tính năng với hiệu ứng đẹp mắt và tích hợp âm nhạc.

## ✨ Tính Năng

### 🎨 Giao Diện
- ✅ Thiết kế tinh tế, tối giản nhưng sang trọng
- ✅ Màu sắc hài hòa (vàng đồng, hồng pastel, trắng)
- ✅ Typography chuyên nghiệp với Google Fonts
- ✅ Hoàn toàn responsive (mobile, tablet, desktop)

### 🎭 Hiệu Ứng & Animation
- ✅ Hiệu ứng hoa rơi lãng mạn
- ✅ Hiệu ứng ánh sáng lấp lánh
- ✅ Scroll animations với AOS
- ✅ Hover effects trên các elements
- ✅ Parallax effect cho hero section
- ✅ Smooth transitions

### 🎵 Âm Nhạc
- ✅ Background music với nút điều khiển
- ✅ Auto-play khi người dùng tương tác
- ✅ Pulse animation khi nhạc đang phát

### ⏰ Countdown Timer
- ✅ Đồng hồ đếm ngược đến ngày cưới
- ✅ Hiển thị ngày, giờ, phút, giây
- ✅ Cập nhật real-time

### 📸 Gallery
- ✅ Slider ảnh với Swiper.js
- ✅ Auto-play với transition mượt mà
- ✅ Navigation buttons và pagination
- ✅ Touch-enabled cho mobile

### 📝 RSVP Form
- ✅ Form xác nhận tham dự
- ✅ Validation đầy đủ
- ✅ Các trường: tên, email, số ĐT, số người, lời chúc
- ✅ Có thể tích hợp với backend/Google Sheets

### 🗺️ Google Maps
- ✅ Tích hợp Google Maps
- ✅ Hiển thị địa điểm lễ cưới
- ✅ Nút "Xem bản đồ" mở trong tab mới

### 🔗 Social Sharing
- ✅ Chia sẻ Facebook
- ✅ Chia sẻ Zalo
- ✅ Chia sẻ Instagram
- ✅ Copy link

### 📱 Sections
1. **Hero Section** - Tên cặp đôi và ngày cưới
2. **Invitation** - Lời mời cưới
3. **Countdown** - Đếm ngược
4. **Couple** - Thông tin cô dâu & chú rể
5. **Love Story** - Câu chuyện tình yêu
6. **Gallery** - Album ảnh
7. **Event Details** - Thông tin lễ cưới (2 events)
8. **RSVP** - Form xác nhận
9. **Social Share** - Chia sẻ mạng xã hội
10. **Footer** - Cảm ơn & thông tin liên hệ

## 🚀 Cài Đặt & Chạy

### Yêu Cầu
- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn

### Các Bước

1. **Clone repository**
```bash
git clone <your-repo-url>
cd thiep-cuoi-ai
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy development server**
```bash
npm run dev
```

Trang sẽ mở tại `http://localhost:3000`

4. **Build cho production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 📁 Cấu Trúc Thư Mục

```
thiep-cuoi-ai/
├── assets/
│   ├── images/              # Thư mục chứa ảnh
│   │   ├── bride.jpg        # Ảnh cô dâu
│   │   ├── groom.jpg        # Ảnh chú rể
│   │   ├── gallery-1.jpg    # Ảnh gallery (1-6)
│   │   ├── gallery-2.jpg
│   │   └── ...
│   └── music/               # Thư mục chứa nhạc
│       └── wedding-music.mp3
├── src/
│   ├── style.css            # CSS chính
│   └── main.js              # JavaScript chính
├── index.html               # HTML chính
├── package.json             # NPM dependencies
├── vite.config.js           # Vite configuration
└── README.md                # File này
```

## 🎨 Tùy Chỉnh

### 1. Thông Tin Cặp Đôi

Mở `index.html` và tìm các sections sau để cập nhật:

```html
<!-- Tên cặp đôi -->
<span class="bride-name">Nguyễn Văn A</span>
<span class="groom-name">Trần Thị B</span>

<!-- Ngày cưới -->
<span class="date-day">15</span>
<span class="date-month">Tháng 12</span>
<span class="date-year">2025</span>
```

### 2. Countdown Timer

Mở `src/main.js` và tìm dòng:

```javascript
const weddingDate = new Date(2025, 11, 15, 18, 0, 0).getTime();
```

Thay đổi thành ngày cưới của bạn (tháng bắt đầu từ 0, ví dụ: 11 = tháng 12).

### 3. Thông Tin Lễ Cưới

Mở `index.html` và cập nhật section `event-details`:

```html
<p><strong>Thời gian:</strong> 18:00 | 15/12/2025</p>
<p><strong>Địa điểm:</strong> Nhà hàng tiệc cưới ABC</p>
<p>456 Đường XYZ, Quận 3, TP.HCM</p>
```

### 4. Tọa Độ Google Maps

Cập nhật tọa độ trong nút "Xem bản đồ":

```html
<button class="map-btn" onclick="openMap('10.776889,106.695724')">
```

Để tìm tọa độ:
1. Mở Google Maps
2. Tìm địa điểm
3. Click chuột phải > "What's here?"
4. Copy tọa độ (latitude,longitude)

### 5. Màu Sắc

Mở `src/style.css` và thay đổi CSS variables:

```css
:root {
  --primary-color: #d4af37;      /* Màu vàng đồng */
  --secondary-color: #f7e7ce;    /* Màu pastel */
  --accent-color: #c9a961;       /* Màu accent */
  --text-dark: #333333;          /* Màu chữ đậm */
  --text-light: #666666;         /* Màu chữ nhạt */
}
```

### 6. Fonts

Fonts hiện tại:
- **Headings**: Cormorant Garamond (serif)
- **Body**: Montserrat (sans-serif)

Để thay đổi, cập nhật trong `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600&display=swap" rel="stylesheet">
```

Và trong `src/style.css`:

```css
--font-heading: 'YourFont', serif;
```

## 📸 Thêm Ảnh

1. Đặt các file ảnh vào thư mục `assets/images/`
2. Đặt tên file theo format:
   - `bride.jpg` - Ảnh cô dâu
   - `groom.jpg` - Ảnh chú rể
   - `gallery-1.jpg` đến `gallery-6.jpg` - Ảnh album

**Khuyến nghị:**
- Định dạng: JPG hoặc WebP
- Kích thước:
  - Ảnh cô dâu/chú rể: 500x500px (vuông)
  - Ảnh gallery: 1200x800px (landscape)
- Dung lượng: < 500KB mỗi ảnh (để tải nhanh)

## 🎵 Thêm Nhạc

1. Đặt file nhạc vào `assets/music/wedding-music.mp3`
2. Định dạng khuyến nghị: MP3
3. Dung lượng: < 5MB

**Lưu ý:** Hầu hết trình duyệt yêu cầu user interaction trước khi phát nhạc (đã được xử lý trong code).

## 🔧 Tích Hợp Backend

### Google Sheets

Để lưu RSVP vào Google Sheets:

1. Tạo Google Form
2. Lấy URL action của form
3. Thay đổi trong `src/main.js`:

```javascript
rsvpForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  await fetch('YOUR_GOOGLE_SHEETS_URL', {
    method: 'POST',
    body: formData
  });

  alert('Cảm ơn bạn đã xác nhận!');
  rsvpForm.reset();
});
```

### Firebase

Hoặc sử dụng Firebase Firestore để lưu trữ:

```javascript
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const db = getFirestore();

rsvpForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    fullName: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    // ... other fields
  };

  await addDoc(collection(db, 'rsvp'), formData);

  alert('Cảm ơn bạn đã xác nhận!');
  rsvpForm.reset();
});
```

## 🚀 Deploy

### Netlify

1. Push code lên GitHub
2. Vào Netlify > New site from Git
3. Chọn repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

### Vercel

1. Push code lên GitHub
2. Vào Vercel > New Project
3. Import repository
4. Framework Preset: Vite
5. Deploy!

### GitHub Pages

```bash
npm run build
cd dist
git init
git add -A
git commit -m 'deploy'
git push -f git@github.com:username/repo.git master:gh-pages
```

## 📱 Testing Responsive

Test trên nhiều thiết bị:
- Desktop: 1920x1080, 1366x768
- Tablet: iPad (768x1024), iPad Pro (1024x1366)
- Mobile: iPhone (375x667), Android (360x640)

Sử dụng Chrome DevTools để test:
1. Mở DevTools (F12)
2. Click icon "Toggle device toolbar" (Ctrl+Shift+M)
3. Chọn device để test

## 🎯 Performance Tips

1. **Optimize Images**: Sử dụng tools như TinyPNG hoặc Squoosh
2. **Use WebP**: Convert ảnh sang WebP format
3. **Lazy Loading**: Đã implement cho images
4. **Minify CSS/JS**: Tự động khi build
5. **CDN**: Sử dụng CDN cho assets (Cloudflare, etc.)

## 🐛 Troubleshooting

### Nhạc không phát

- Kiểm tra file nhạc có đúng đường dẫn không
- Kiểm tra console có lỗi không
- Đảm bảo file MP3 hợp lệ

### Ảnh không hiển thị

- Kiểm tra đường dẫn file
- Kiểm tra tên file (case-sensitive)
- Đảm bảo ảnh ở đúng thư mục `assets/images/`

### Countdown không chạy

- Kiểm tra console có lỗi JavaScript không
- Đảm bảo đã set đúng ngày cưới trong `main.js`

### Form không submit

- Kiểm tra console có lỗi không
- Đảm bảo đã điền đầy đủ các field bắt buộc

## 📄 License

MIT License - Bạn có thể tự do sử dụng cho mục đích cá nhân và thương mại.

## 💌 Support

Nếu bạn gặp vấn đề hoặc có câu hỏi, vui lòng tạo issue trên GitHub.

## 🎉 Credits

- **Design & Development**: Made with ❤️
- **Icons**: SVG inline
- **Fonts**: Google Fonts
- **Animations**: AOS (Animate On Scroll)
- **Slider**: Swiper.js
- **Build Tool**: Vite

---

**Chúc bạn có một đám cưới thật hạnh phúc! 💕**
