# BOG · Thai PBS — คณะกรรมการนโยบาย (Revamp 2026)

Revamp เว็บไซต์คณะกรรมการนโยบาย องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย (ส.ส.ท.)
สร้างใหม่ด้วย **Next.js 16 · Tailwind CSS 4 · shadcn/ui** แบบ **multi-page** ภายใต้ดีไซน์ทิศทาง
**"Slate & Ember"** — พื้นสลีเทาเย็น/ขาว + สีส้ม Thai PBS `#ff5100` เป็น accent

## เทคโนโลยี

| ส่วน | รายละเอียด |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, React 19) |
| Styling | Tailwind CSS 4 (`@theme` in CSS) |
| Components | shadcn/ui (Button, Card, Badge) + Radix Slot |
| Icons | lucide-react |
| Heading font | **DB Heavent** (self-hosted, `public/fonts/*.woff2` ผ่าน `next/font/local`) |
| Body font | **Google Sans** (โหลดผ่าน Google Fonts `<link>`) |

## โครงหน้า (7 หน้า)

| Route | หน้า |
|---|---|
| `/` | หน้าแรก — hero (avatar cluster รูปจริง), ข่าวเด่น, แนะนำกรรมการ, สถิติ |
| `/news` · `/news/[id]` | ความเคลื่อนไหว + หน้ารายละเอียดข่าว (SSG) |
| `/about` | รู้จักกรรมการนโยบาย — ความเป็นมา บทบาท |
| `/board` · `/board/[slug]` | รายชื่อกรรมการ 9 ท่าน (รูปจริง แบ่งตามด้าน) + หน้าประวัติรายบุคคล (SSG) |
| `/missions` | ภารกิจหลัก + เอกสาร/รายงาน |
| `/complaint` | แบบฟอร์มรับเรื่องร้องเรียนจริยธรรม (ตามเว็บเดิม) |
| `/contact` | ติดต่อ + ทางลัดสู่หน้าร้องเรียน |

> หมายเหตุ: ตามคำขอ ไม่มีเนื้อหา/หน้าเกี่ยวกับ "การสรรหา" หรือการเปิดรับสมัคร

## ข้อมูล & ภาพ

- **เนื้อหาจริง** — ชื่อข่าว และโครงเมนู อ้างอิงจากเว็บไซต์เดิม `bog.thaipbs.or.th` (`lib/data.ts`)
- **กรรมการจริง** — ชื่อ ตำแหน่ง **รูปถ่ายจริง** และ **ประวัติจริง** (การศึกษา/ประสบการณ์) ของทั้ง 9 ท่าน ดึงจาก `/aboutus` (`lib/members.ts`, รูปใน `public/board/`)
- **Thumbnail จริง** — ภาพข่าว/ภาพหมู่คณะกรรมการจากเว็บเดิม ใน `public/news/`
- **โลโก้ Thai PBS** — vector SVG ตาม CI เท่านั้น (เทา `#707372` + ส้ม `#ff5100` ไม่รีคัลเลอร์) ใน `public/brand/`

> หมายเหตุ: วันที่ ตัวเลขเอกสาร และเนื้อหาบทความเป็นข้อมูลตัวอย่างเชิงสาธิตตามโครงเว็บเดิม — เชื่อม CMS จริงได้ภายหลัง

## โครงสร้าง

```
app/            # App Router — 7 หน้า + layout + fonts + globals.css
components/
  ui/           # shadcn/ui — button, card, badge
  site/         # header, footer, reveal, page-hero, news-card, complaint-form
lib/            # data.ts (เนื้อหา) + utils.ts (cn)
public/
  brand/        # โลโก้ Thai PBS + favicon
  fonts/        # DB Heavent woff2
  news/         # thumbnail จริง
```

## รันโปรเจกต์

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (ผ่าน type-check + SSG ครบ 19 routes)
```

## ดีไซน์โทเคน (`app/globals.css`)

- พื้น: `--color-paper` ขาว · `--color-surface` สลีเทาเย็น
- หมึก: `--color-ink` slate เข้ม (`#0b1018`)
- accent: `--color-ember` `#ff5100` (Thai PBS CI) + `-deep` / `-soft`
- ลูกเล่น: scroll-reveal (IntersectionObserver), grain overlay, ember glow, marquee ticker, รองรับ `prefers-reduced-motion`
