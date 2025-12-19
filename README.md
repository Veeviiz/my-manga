# My Manga

เว็บแอปพลิเคชันสำหรับแสดงข้อมูลมังงะที่สร้างด้วย React + Vite และ Tailwind CSS โดยใช้ข้อมูลจาก Jikan API (MyAnimeList API)

## 📋 เกี่ยวกับโปรเจกต์

โปรเจกต์นี้เป็นเว็บแอปพลิเคชันที่ช่วยให้ผู้ใช้สามารถค้นหาและดูรายละเอียดของมังงะต่างๆ ได้ โดยมีฟีเจอร์หลักดังนี้:

- **หน้าแรก**: แสดงมังงะยอดนิยมในรูปแบบ carousel ที่สามารถเลื่อนดูได้
- **หน้าคำแนะนำ**: แสดงรายการมังงะที่แนะนำในรูปแบบ grid
- **หน้ารายละเอียด**: แสดงข้อมูลครบถ้วนของมังงะแต่ละเรื่อง เช่น เรื่องย่อ, คะแนน, ผู้แต่ง, จำนวนตอน เป็นต้น

## ✨ ฟีเจอร์

- 🎨 **UI สวยงาม**: ใช้ Tailwind CSS ในการออกแบบ UI ที่ทันสมัยและ responsive
- 📱 **Responsive Design**: รองรับการแสดงผลบนทั้ง desktop และ mobile
- 🎯 **Navigation**: มี Navbar ที่เปลี่ยนสีเมื่อ scroll และมี mobile menu
- 🖼️ **Carousel**: แสดงมังงะยอดนิยมในรูปแบบ carousel ที่สามารถเลื่อนด้วยปุ่มหรือ drag/swipe
- 🔍 **รายละเอียดมังงะ**: หน้าแสดงรายละเอียดครบถ้วนของมังงะแต่ละเรื่อง
- ⚡ **Fast Loading**: ใช้ Vite สำหรับการ build ที่รวดเร็ว

## 🛠️ เทคโนโลยีที่ใช้

- **React 19.2.0** - JavaScript library สำหรับสร้าง UI
- **Vite 7.2.4** - Build tool ที่รวดเร็ว
- **React Router DOM 7.11.0** - สำหรับจัดการ routing
- **Tailwind CSS 4.1.17** - CSS framework สำหรับ styling
- **React Icons 5.5.0** - Icon library
- **Jikan API** - API สำหรับดึงข้อมูลมังงะจาก MyAnimeList

## 📁 โครงสร้างโปรเจกต์

```
my-manga/
├── public/              # ไฟล์ static
├── src/
│   ├── assets/         # รูปภาพและไฟล์ static
│   ├── components/     # React components
│   │   ├── Card.jsx              # Component สำหรับแสดง carousel มังงะยอดนิยม
│   │   ├── Navbar.jsx            # Navigation bar
│   │   ├── RecomentsSection.jsx  # ส่วนแสดงมังงะที่แนะนำ
│   │   └── TopSection.jsx        # ส่วนบนของหน้าแรก
│   ├── pages/          # หน้า pages
│   │   └── MangaDetail.jsx       # หน้ารายละเอียดมังงะ
│   ├── App.jsx         # Component หลักและ routing
│   ├── main.jsx        # Entry point
│   ├── App.css         # CSS สำหรับ App
│   └── index.css       # Global CSS
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 การติดตั้งและรันโปรเจกต์

### ความต้องการของระบบ

- Node.js (เวอร์ชัน 18 หรือสูงกว่า)
- npm หรือ yarn

### ขั้นตอนการติดตั้ง

1. **Clone หรือดาวน์โหลดโปรเจกต์**

2. **ติดตั้ง dependencies**

   ```bash
   npm install
   ```

3. **รันโปรเจกต์ในโหมด development**

   ```bash
   npm run dev
   ```

4. **เปิดเบราว์เซอร์ไปที่**
   ```
   http://localhost:5173
   ```

## 📜 คำสั่งที่ใช้บ่อย

- `npm run dev` - รันโปรเจกต์ในโหมด development
- `npm run build` - Build โปรเจกต์สำหรับ production
- `npm run preview` - Preview โปรเจกต์ที่ build แล้ว
- `npm run lint` - ตรวจสอบ code ด้วย ESLint

## 🎯 การใช้งาน

### หน้าแรก (/)

- แสดงมังงะยอดนิยม 10 อันดับแรกในรูปแบบ carousel
- สามารถคลิกที่มังงะเพื่อดูรายละเอียด
- สามารถเลื่อน carousel ด้วยปุ่มซ้าย/ขวา หรือ drag/swipe
- แสดงมังงะที่แนะนำในรูปแบบ grid ด้านล่าง

### หน้ารายละเอียด (/manga/:id)

- แสดงข้อมูลครบถ้วนของมังงะ เช่น:
  - รูปภาพปก
  - ชื่อเรื่อง
  - คะแนน
  - ประเภท (Genres)
  - ผู้แต่ง
  - จำนวนตอนและเล่ม
  - เรื่องย่อ (Synopsis)

## 🔌 API ที่ใช้

โปรเจกต์นี้ใช้ **Jikan API** (MyAnimeList Unofficial API) สำหรับดึงข้อมูลมังงะ:

- `https://api.jikan.moe/v4/top/manga` - ดึงมังงะยอดนิยม
- `https://api.jikan.moe/v4/recommendations/manga` - ดึงมังงะที่แนะนำ
- `https://api.jikan.moe/v4/manga/{id}/full` - ดึงรายละเอียดมังงะ

## 🎨 Components หลัก

### Navbar

- Navigation bar ที่อยู่ด้านบนสุด
- เปลี่ยนสีพื้นหลังเมื่อ scroll
- มี mobile menu สำหรับหน้าจอเล็ก

### Card (TopSection)

- Carousel สำหรับแสดงมังงะยอดนิยม
- รองรับการเลื่อนด้วยปุ่มหรือ drag/swipe
- แสดง 5 การ์ดพร้อมกัน (center, left, left2, right, right2)

### RecomentsSection

- แสดงมังงะที่แนะนำในรูปแบบ grid
- Responsive grid (2-6 columns ตามขนาดหน้าจอ)
- คลิกที่มังงะเพื่อไปหน้ารายละเอียด

### MangaDetail

- หน้ารายละเอียดมังงะ
- ดึงข้อมูลจาก API ตาม ID
- แสดงข้อมูลครบถ้วนพร้อมรูปภาพ

## 📝 หมายเหตุ

- โปรเจกต์นี้ใช้ Tailwind CSS v4 ซึ่งมีการตั้งค่าใน `vite.config.js`
- Jikan API มี rate limit ดังนั้นอาจต้องรอระหว่างการเรียก API บ่อยๆ
- โปรเจกต์นี้เป็นตัวอย่างการเรียนรู้ ไม่ได้เชื่อมต่อกับ backend จริง

## 🔮 การพัฒนาต่อ

แนวทางในการพัฒนาต่อ:

- เพิ่มฟีเจอร์ค้นหามังงะ
- เพิ่มระบบ favorites/bookmarks
- เพิ่ม pagination สำหรับรายการมังงะ
- เพิ่ม dark mode
- เพิ่มการ filter และ sort

## 📄 License

โปรเจกต์นี้สร้างขึ้นเพื่อการเรียนรู้

---

สร้างด้วย ❤️ โดยใช้ React + Vite + Tailwind CSS
