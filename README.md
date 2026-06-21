# 🎵 Next.js Workshop — 42 Bangkok

โปรเจกต์นี้เป็นส่วนหนึ่งของการเรียนรู้ที่ **42 Bangkok** โดยใช้ **Next.js 16** ร่วมกับ **React 19**, **Supabase**, และ **Tailwind CSS v4** เพื่อสร้างเว็บแอปพลิเคชันเกี่ยวกับเพลง (Artists, Songs, Albums)

---

## สิ่งที่ได้เรียนรู้

### 1. Next.js App Router

- **File-based Routing** — แต่ละไฟล์ใน `app/` กลายเป็น route ทันที
  - `app/page.tsx` → `/`
  - `app/artists/page.jsx` → `/artists`
  - `app/artists/create/page.jsx` → `/artists/create`
  - `app/artists/[id]/page.jsx` → `/artists/1`, `/artists/2` (dynamic route)
- **Private Folders** — `_components/` โฟลเดอร์ที่ขึ้นต้นด้วย `_` ไม่ถูกแมปเป็น route ใช้เก็บ components ภายใน

### 2. React Server Components (RSC)

Components ส่วนใหญ่เป็น **Server Components** ที่ render บน server ส่ง HTML ไปให้ client โดยตรง:

```jsx
// app/artists/page.jsx — Server Component
export default async function Artists() {
  const { data: artists } = await getAllArtists()
  // ดึงข้อมูลจาก DB แล้ว render บน server เลย
}
```

### 3. Server Actions

จัดการฟอร์มโดยไม่ต้องเขียน API Route แยก:

```jsx
// app/_components/ArtistForm.jsx
async function createArtist(formData) {
  'use server'
  const { data } = await supabase.from('artists').insert({ name, genre, image })
  revalidatePath('/artists')
  redirect(`/artists/${data.id}`)
}
```

ข้อดี: เขียน logic ฟอร์มรวมกันในที่เดียว ไม่ต้องมี API endpoint แยก

### 4. Client Components แบบ Minimal

เฉพาะส่วนที่ต้อง interactivity เท่านั้นถึงใช้ `'use client'`:

```jsx
// app/_components/SubmitButton.jsx
'use client'
export default function SubmitButton() {
  const { pending } = useFormStatus()
  // แสดง spinner ขณะกำลัง submit
}
```

### 5. Supabase (Database)

ใช้ Supabase เป็น backend-as-a-service:

```
ตาราง artists:  id, name, genre, image
ตาราง albums:   id, title, artist_id → artists
ตาราง songs:    id, title, cover_image, duration_seconds, youtube_url, track_number, album_id → albums
```

การ query ใช้ Supabase JavaScript client:

```js
// libs/models/artist.js
export async function getAllArtists() {
  return await supabase.from('artists').select('*').order('id')
}
```

### 6. CRUD Operations

สร้าง, อ่าน, ลบ ข้อมูลผ่าน Supabase + Server Actions:

- **Create** — `ArtistForm` ส่งข้อมูล → `supabase.from('artists').insert()`
- **Read** — `getAllArtists()` และ `getArtistById(id)` แสดงรายการและรายละเอียด
- **Delete** — `deleteArtistById(id)` พร้อม `DeleteButton` ยืนยันการลบด้วย `confirm()`

```jsx
// libs/models/artist.js
export async function deleteArtistById(id) {
  const { error } = await supabase.from('artists').delete().eq('id', id)
  return { error }
}
```

### 7. Reusable Components

แยก component ออกมาใช้ซ้ำ:

- **`ArtistForm`** — ฟอร์มสร้าง artist พร้อม server action
- **`SubmitButton`** — ปุ่ม submit แสดง spinner ขณะ pending (`useFormStatus`)
- **`DeleteButton`** — ปุ่ม delete พร้อม confirmation dialog (`confirm()`)
- **`Navbar`** — แถบนำทางที่แสดงทุกหน้า

### 8. Tailwind CSS v4

ใช้ utility classes จัด styling โดยไม่ต้องเขียน CSS แยก:

```jsx
<button className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-5 py-2.5 rounded-lg transition-colors">
```

ธีมรวมเป็น slate (เทา-น้ำเงินเข้ม) ให้ 一 กับ Navbar

---

## โครงสร้างโปรเจกต์

```
app/
├── layout.tsx                      # Root layout + Navbar
├── page.tsx                        # หน้าแรก (/)
├── _components/
│   ├── ArtistForm.jsx              # ฟอร์มสร้าง artist
│   ├── SubmitButton.jsx            # ปุ่ม submit (client component)
│   └── DeleteButton.jsx            # ปุ่ม delete พร้อม confirm dialog
├── components/
│   └── Navbar.jsx                  # แถบนำทาง
├── artists/
│   ├── page.jsx                    # รายชื่อศิลปิน
│   ├── [id]/page.jsx               # รายละเอียดศิลปิน
│   └── create/page.jsx             # สร้างศิลปินใหม่
├── songs/
│   ├── page.jsx                    # รายการเพลง
│   └── [id]/page.jsx               # รายละเอียดเพลง + YouTube
├── products/
│   └── page.jsx                    # ตัวอย่าง products
└── users/
    └── page.tsx                    # ตัวอย่าง users
libs/
├── supabase.js                     # Supabase client
└── models/
    ├── artist.js                   # Artists CRUD
    └── song.js                     # Songs + Albums queries
```

---

## วิธีรัน

```bash
npm install
npm run dev
```

เปิด `http://localhost:3000`

---

*เรียนรู้และเขียนที่ 42 Bangkok — 2026*
