# AlatLacak - Next.js 15 + Tailwind CSS 4 Blog & Landing Page.


Sumber: https://www.shadcnui-blocks.com/templates


---------------------------
IDE KONTEN


Beberapa judul dibawah ini apakah bisa dibuat untuk konten dev.to

1. 10 Penyedia API Untuk HLR LOOKUP Indonesia, Untuk buat Aplikasi Sendiri
2. 10 Pelacak Lokasi HP Hilang / Dicuri, Tapi Tidak Bisa Login Gmail
3. 10 Aplikasi Lacak Ponsel, Untuk Cek Posisi (Cekpos) Nomor Ponsel Tidak Dikenal
4. 10 Cara Mengetahui Lokasi Seseorang Lewat WhatsApp (Akurat & Real-Time)
5. 10 Cara Cek Pemilik Nomor HP Misterius Menggunakan Database Publik OpenCell ID
6. 10 API Whatsapp Gateway Terbaik untuk Developer Indonesia (Mudah Integrasi)
7. HP Hilang dalam Keadaan Mati? Ini 5 Cara Melacaknya yang Paling Memungkinkan
8. Mengenal Jenis-Jenis Lacak Lokasi: Bedanya Lacak via GPS vs Base Transceiver Station (BTS)
9. 10 Aplikasi "Find My Device" Alternatif Jika Fitur Bawaan Android/iOS Gagal
10. 10 Cara Mengatasi Nomor HP yang Terlanjur Tersebar dan Diteror Pinjol/Spam
11. 10 Cara Mengamankan HP Android agar Tidak Bisa Dimatikan Pencuri Saat Layar Terkunci
12. Cara Melacak HP Hilang Menggunakan IMEI, Apakah Bisa Dilakukan Sendiri? (Mitos vs Fakta)
13. 10 Tanda Nomor HP Anda Sedang "Dikloning" atau Disadap Orang Lain
14. 10 API Masking Number (Anonymizer) untuk Menjaga Privasi Pengguna Aplikasi
15. Cara Menghapus Data Ponsel dari Jarak Jauh (Remote Wipe) Saat HP Benar-Benar Mustahil Kembali (Hilang/Dicuri)

----

1. 12 Aplikasi Pantau Anak Remaja, Mengawasi WA Jarak Jauh Alternatif Sadap
2. 11 Aplikasi Pengawas HP Anak, Sadap HP Remaja Dari Jarak Jauh
3. 10 Aplikasi Pengawasan Remaja, Sadap WhatsApp Jarak Jauh
4. 10 Aplikasi Kontrol, Sadap/Rekam Panggilan Telepon Jarak Jauh
5. 10 Aplikasi Parental Control, Merekam Suara Sekitar HP Secara Jarak Jauh
6. 10 Aplikasi Pantau HP Anak, Bajak Ponsel Secara Jarak Jauh
7. 9 Aplikasi Pengawas HP Anak, Akses Galeri Foto/Video Jarak Jauh
8. 8 Aplikasi Pengawas HP Anak Remaja, Bajak WA Jarak Jauh

9. 10 Aplikasi Pengawas HP Anak Jarak Jauh, Orang Tua Wajib Tahu!
10. 10 Aplikasi Blokir Aplikasi Pada HP Anak Biar Gak Kecanduan Game


11. Fitur Tersembunyi WA: Cara Cek Siapa Saja yang Sering Dihubungi Anak
12. Review Jujur: Google Family Link vs Aplikasi Parental Control Berbayar
13. Tanda-Tanda WA Anak Sedang Diintip Orang Lain & Cara Mengatasinya


---------------------------
1. SUBDOMAIN ALATLACAK

track.ALATLACAK.COM:

- Server vercel dengan alamat email sandyartha@hotmail.com / dengan github @sandyartha


game-iq.netlify.app:

- Server netlify dengan alamat ponselpintar143@gmail.com (Firli Bahuri) / dengan username github @pocopixel


https://permainan-iq.netlify.app:

- Server netlify dengan alamat ponselpintar7382@gmail.com (Aariz Amat) / dengan github toolspy


---------------------------

1. Cloudnary (TikTok)

Email: ponselpintar7382@gmail.com
Nama: Aariz Amat

api secret: jQAg9bOkkXheIkT-8gJIHLdALNI
api key: 963485757371993


EXAMPLE:
https://res.cloudinary.com/dauxogjv3/image/upload/t_profile/cld-sample.jpg


---------------------------


Sebuah website landing page dan blog yang dibangun dengan Next.js 15, Tailwind CSS 4, dan Shadcn UI. Project ini menggunakan App Router dan mendukung MDX untuk konten blog.

## 🚀 Fitur

### Halaman Statis
- **Landing Page** (`/`) - Hero section dengan daftar artikel terbaru
- **About** (`/about`) - Deskripsi singkat tentang perusahaan
- **Contact** (`/contact`) - Form kontak sederhana

### Blog System
- **Blog Listing** (`/blog`) - Daftar semua artikel dengan filter dan pencarian
- **Blog Detail** (`/blog/[slug]`) - Halaman detail artikel dengan MDX rendering
- **Konten MDX** - Menggunakan frontmatter untuk metadata (title, date, author, tags)

### SEO & Struktur Data
- **Meta Tags** - Menggunakan next-seo untuk optimasi SEO
- **Sitemap** - Otomatis generated dengan next-sitemap
- **RSS Feed** - Feed RSS sederhana di `/rss.xml`
- **Open Graph** - Meta tags untuk social media sharing

## 🛠️ Tech Stack

- **Next.js 15** - React framework dengan App Router
- **Tailwind CSS 4** - Utility-first CSS framework
- **Shadcn UI** - Komponen UI yang dapat dikustomisasi
- **MDX** - Markdown dengan JSX untuk konten blog
- **TypeScript** - Type safety
- **next-seo** - SEO optimization
- **next-sitemap** - Sitemap generation
- **gray-matter** - Frontmatter parsing

## 📁 Struktur Project

```
├── app/
│   ├── page.tsx                 # Landing page
│   ├── about/page.tsx           # Halaman about
│   ├── contact/page.tsx         # Halaman contact
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx     # Blog detail
│   ├── rss.xml/route.ts        # RSS feed
│   └── layout.tsx              # Root layout
├── components/
│   ├── section.tsx             # Komponen Section wrapper
│   ├── card-post.tsx           # Card untuk artikel blog
│   ├── seo.tsx                 # Komponen SEO
│   ├── ui/                     # Shadcn UI components
│   └── ...                     # Komponen UI lainnya
├── content/
│   └── blog/                   # File MDX artikel
├── lib/
│   ├── posts.ts               # Logic untuk handling blog posts
│   ├── mdx.ts                 # MDX configuration
│   └── utils.ts               # Utility functions
└── next-sitemap.config.js     # Konfigurasi sitemap
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

1. Clone repository
```bash
git clone <repository-url>
cd alatlacak
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) di browser

### Build untuk Production

```bash
npm run build
npm start
```

## 📝 Menambah Artikel Blog

1. Buat file baru di `content/blog/` dengan ekstensi `.mdx`
2. Tambahkan frontmatter di awal file:

```mdx
---
title: "Judul Artikel"
date: "2024-01-15"
author: "Nama Penulis"
tags: ["tag1", "tag2"]
excerpt: "Deskripsi singkat artikel"
---

# Konten Artikel

Isi artikel dalam format Markdown...
```

3. File akan otomatis muncul di halaman blog

## 🎨 Kustomisasi

### Komponen UI
Project menggunakan Shadcn UI yang dapat dikustomisasi melalui:
- `components/ui/` - Komponen dasar
- `app/globals.css` - Styling global dan CSS variables

### Styling
- Menggunakan Tailwind CSS 4 dengan custom CSS variables
- Dark mode support dengan next-themes
- Responsive design dengan mobile-first approach

## 📊 Struktur Komponen Home Page

Home page (`components/home.tsx`) terdiri dari beberapa section berikut:

```
Home Page Structure
├── JsonLd (Schema.org Structured Data)
├── Navbar (Fixed/Scroll-aware Navigation)
│   └── Logo, NavMenu, ThemeToggle, NavigationSheet
│
├── Main Content
│   ├── 1. Hero Section
│   │   ├── Badge (Service tagline)
│   │   ├── H1 (Main headline)
│   │   ├── P (Description text)
│   │   └── Action Buttons
│   │       ├── "Mulai Cek" → Link to #hlr-tracker
│   │       └── Scroll indicator
│   │
│   ├── LogoCloud (Partner/Operator logos)
│   │
│   ├── 2. HLR Lookup Component
│   │   ├── Input form untuk nomor HP
│   │   ├── Form validation & normalization
│   │   ├── Search button dengan loading state
│   │   ├── Results display section
│   │   ├── Example phone numbers
│   │   └── Info boxes (disclaimer, features)
│   │
│   ├── 3. HLR Info Section (MDX Content)
│   │   ├── Dynamic background grid
│   │   └── Prose content dari content/index.mdx
│   │
│   ├── 4. Features Section
│   │   └── 6 Feature cards:
│   │       ├── Pencarian Cepat & Akurat
│   │       ├── Sumber Data HLR
│   │       ├── Deteksi Provider Otomatis
│   │       ├── Format Nomor Fleksibel
│   │       ├── Kegunaan untuk Bisnis
│   │       └── Penjelasan Transparan
│   │
│   ├── 5. Latest Blog Articles Section
│   │   ├── Section header & description
│   │   ├── CardPost grid (3 articles)
│   │   │   ├── Post image
│   │   │   ├── Post title
│   │   │   ├── Post date & author
│   │   │   └── Post excerpt
│   │   └── "Lihat Semua Artikel" button
│   │
│   ├── FAQ Component
│   │   └── Accordion list Q&A
│   │
│   ├── Testimonials Component
│   │   └── User reviews/testimonials
│   │
│   └── CTABanner Component
│       ├── Animated grid pattern background
│       ├── Heading & description
│       └── Action buttons:
│           ├── "Mulai Cek" → Home page (/)
│           └── "Hubungi Kami" → WhatsApp contact
│
├── Footer (Global footer)
│
└── WhatsAppButton (Floating button)
    ├── Animated pulse background
    ├── Badge indicator (!)
    ├── Green icon button
    ├── Text & phone number display
    └── Floating animation on hover
```

### Component Details

#### Key Components Import
| Component | Path | Purpose |
|-----------|------|---------|
| **Navbar** | `@/components/navbar` | Navigation with scroll-aware hide |
| **HLRLookup** | `@/components/hlr-lookup` | Phone number lookup form |
| **LogoCloud** | `@/components/logo-cloud` | Operator logos display |
| **Section** | `@/components/section` | Reusable section wrapper |
| **CardPost** | `@/components/card-post` | Blog post card component |
| **FAQ** | `@/components/faq` | Accordion FAQ section |
| **Testimonials** | `@/components/testimonials` | User testimonials section |
| **CTABanner** | `@/components/cta-banner` | Call-to-action banner |
| **Footer** | `@/components/footer` | Global footer |
| **WhatsAppButton** | `@/components/whatsapp-button` | Floating WhatsApp button |
| **JsonLd** | `@/components/json-ld` | Schema.org structured data |

#### Component Communication
- **Global Config**: `lib/config.ts` mengatur WhatsApp phone & messaging
- **MDX Content**: `content/index.mdx` untuk HLR info section
- **Blog Posts**: `lib/posts.ts` untuk fetch & filter articles
- **Meta Tags**: Dynamic meta dari `getMdxBySlug('index')`

#### Styling Approach
- **Hero Section**: Custom grid background + gradient overlay
- **Feature Cards**: Grid layout (sm:2, lg:3) dengan border & bg
- **Blog Grid**: Responsive (md:2, lg:3) dengan gap-6
- **Animations**: Prose styling, hover effects, scroll-aware navbar
- **Dark Mode**: Supported di semua sections dengan `dark:` prefix


### SEO
- Edit `components/seo.tsx` untuk kustomisasi meta tags
- Update `next-sitemap.config.js` untuk konfigurasi sitemap
- RSS feed dapat dikustomisasi di `app/rss.xml/route.ts`

## 📱 Responsive Design

Website fully responsive dengan breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

## 🌙 Dark Mode

Mendukung dark mode dengan toggle di navbar menggunakan next-themes.

## 🔍 SEO Features

- Meta tags otomatis untuk setiap halaman
- Open Graph tags untuk social media
- Structured data untuk blog posts
- Sitemap XML otomatis generated
- RSS feed untuk blog updates

## 📄 License

MIT License - lihat file LICENSE untuk detail.

## 🤝 Contributing

1. Fork project
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository atau hubungi tim development.

<!-- HLR_EXAMPLES_START -->

## 📚 Contoh Nomor HLR per Provider & Kota

Berikut contoh nomor untuk tiap provider dan kota (format beragam):

Catatan: Ini adalah contoh format berdasarkan prefix HLR (registrasi SIM), bukan lokasi real-time pengguna.

### Telkomsel

<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>

- **Ambon (Maluku)**
  
  ```text
  08x:   08114712345
  62x:   628114712345
  +62x:  +628114712345
  WA:    +62811-4712-345-
  ```
- **Balikpapan (Kalimantan Timur)**
  
  ```text
  08x:   08115312345
  62x:   628115312345
  +62x:  +628115312345
  WA:    +62811-5312-345-
  ```
- **Banda Aceh (Aceh)**
  
  ```text
  08x:   08116812345
  62x:   628116812345
  +62x:  +628116812345
  WA:    +62811-6812-345-
  ```
- **Bandarlampung (Lampung)**
  
  ```text
  08x:   08117212345
  62x:   628117212345
  +62x:  +628117212345
  WA:    +62811-7212-345-
  ```
- **Bandung (Jawa Barat)**
  
  ```text
  08x:   08112012345
  62x:   628112012345
  +62x:  +628112012345
  WA:    +62811-2012-345-
  ```
- **Banjar (Jawa Barat)**
  
  ```text
  08x:   08226512345
  62x:   628226512345
  +62x:  +628226512345
  WA:    +62822-6512-345-
  ```
- **Banjarmasin (Kalimantan Selatan)**
  
  ```text
  08x:   08115012345
  62x:   628115012345
  +62x:  +628115012345
  WA:    +62811-5012-345-
  ```
- **Banyuwangi (Jawa Timur)**
  
  ```text
  08x:   08233312345
  62x:   628233312345
  +62x:  +628233312345
  WA:    +62823-3312-345-
  ```
- **Batam (Kepulauan Riau)**
  
  ```text
  08x:   08116912345
  62x:   628116912345
  +62x:  +628116912345
  WA:    +62811-6912-345-
  ```
- **Baturaja (Sumatra Selatan)**
  
  ```text
  08x:   081171612345
  62x:   6281171612345
  +62x:  +6281171612345
  WA:    +62811-7161-234-5
  ```
- **Bekasi (Jawa Barat)**
  
  ```text
  08x:   08218712345
  62x:   628218712345
  +62x:  +628218712345
  WA:    +62821-8712-345-
  ```
- **Bengkulu (Bengkulu)**
  
  ```text
  08x:   08117312345
  62x:   628117312345
  +62x:  +628117312345
  WA:    +62811-7312-345-
  ```
- **Biak (Papua)**
  
  ```text
  08x:   081148712345
  62x:   6281148712345
  +62x:  +6281148712345
  WA:    +62811-4871-234-5
  ```
- **Blitar (Jawa Timur)**
  
  ```text
  08x:   08234212345
  62x:   628234212345
  +62x:  +628234212345
  WA:    +62823-4212-345-
  ```
- **Blora (Jawa Tengah)**
  
  ```text
  08x:   08229612345
  62x:   628229612345
  +62x:  +628229612345
  WA:    +62822-9612-345-
  ```
- **Bogor (Jawa Barat)**
  
  ```text
  08x:   08111112345
  62x:   628111112345
  +62x:  +628111112345
  WA:    +62811-1112-345-
  ```
- **Bojonegoro (Jawa Timur)**
  
  ```text
  08x:   08235312345
  62x:   628235312345
  +62x:  +628235312345
  WA:    +62823-5312-345-
  ```
- **Bondowoso (Jawa Timur)**
  
  ```text
  08x:   08233212345
  62x:   628233212345
  +62x:  +628233212345
  WA:    +62823-3212-345-
  ```
- **Boyolali (Jawa Tengah)**
  
  ```text
  08x:   08227612345
  62x:   628227612345
  +62x:  +628227612345
  WA:    +62822-7612-345-
  ```
- **Brastagi (Sumatra Utara)**
  
  ```text
  08x:   081162412345
  62x:   6281162412345
  +62x:  +6281162412345
  WA:    +62811-6241-234-5
  ```
- **Bukittinggi (Sumatra Barat)**
  
  ```text
  08x:   0811602012345
  62x:   62811602012345
  +62x:  +62811602012345
  WA:    +62811-6020-123-45
  ```
- **Carita (Banten)**
  
  ```text
  08x:   08225312345
  62x:   628225312345
  +62x:  +628225312345
  WA:    +62822-5312-345-
  ```
- **Ciamis (Jawa Barat)**
  
  ```text
  08x:   082265212345
  62x:   6282265212345
  +62x:  +6282265212345
  WA:    +62822-6521-234-5
  ```
- **Cianjur (Jawa Barat)**
  
  ```text
  08x:   081120712345
  62x:   6281120712345
  +62x:  +6281120712345
  WA:    +62811-2071-234-5
  ```
- **Cilacap (Jawa Tengah)**
  
  ```text
  08x:   081225512345
  62x:   6281225512345
  +62x:  +6281225512345
  WA:    +62812-2551-234-5
  ```
- **Cilegon (Banten)**
  
  ```text
  08x:   08225412345
  62x:   628225412345
  +62x:  +628225412345
  WA:    +62822-5412-345-
  ```
- **Cirebon (Jawa Barat)**
  
  ```text
  08x:   081120112345
  62x:   6281120112345
  +62x:  +6281120112345
  WA:    +62811-2011-234-5
  ```
- **Denpasar (Bali)**
  
  ```text
  08x:   08113812345
  62x:   628113812345
  +62x:  +628113812345
  WA:    +62811-3812-345-
  ```
- **Dumai (Riau)**
  
  ```text
  08x:   081170612345
  62x:   6281170612345
  +62x:  +6281170612345
  WA:    +62811-7061-234-5
  ```
- **Garut (Jawa Barat)**
  
  ```text
  08x:   08215612345
  62x:   628215612345
  +62x:  +628215612345
  WA:    +62821-5612-345-
  ```
- **Indramayu (Jawa Barat)**
  
  ```text
  08x:   08223412345
  62x:   628223412345
  +62x:  +628223412345
  WA:    +62822-3412-345-
  ```
- **Jakarta (Dki Jakarta)**
  
  ```text
  08x:   0811012345
  62x:   62811012345
  +62x:  +62811012345
  WA:    +62811-0123-45-
  ```
- **Jambi (Jambi)**
  
  ```text
  08x:   08117412345
  62x:   628117412345
  +62x:  +628117412345
  WA:    +62811-7412-345-
  ```
- **Jayapura (Papua)**
  
  ```text
  08x:   08114812345
  62x:   628114812345
  +62x:  +628114812345
  WA:    +62811-4812-345-
  ```
- **Jember (Jawa Timur)**
  
  ```text
  08x:   081130112345
  62x:   6281130112345
  +62x:  +6281130112345
  WA:    +62811-3011-234-5
  ```
- **Jombang (Jawa Timur)**
  
  ```text
  08x:   08232112345
  62x:   628232112345
  +62x:  +628232112345
  WA:    +62823-2112-345-
  ```
- **Karawang (Jawa Barat)**
  
  ```text
  08x:   081112612345
  62x:   6281112612345
  +62x:  +6281112612345
  WA:    +62811-1261-234-5
  ```
- **Kebumen (Jawa Tengah)**
  
  ```text
  08x:   08228712345
  62x:   628228712345
  +62x:  +628228712345
  WA:    +62822-8712-345-
  ```
- **Kediri (Jawa Timur)**
  
  ```text
  08x:   08235412345
  62x:   628235412345
  +62x:  +628235412345
  WA:    +62823-5412-345-
  ```
- **Kendal (Jawa Tengah)**
  
  ```text
  08x:   08229412345
  62x:   628229412345
  +62x:  +628229412345
  WA:    +62822-9412-345-
  ```
- **Kendari (Sulawesi Tenggara)**
  
  ```text
  08x:   08114012345
  62x:   628114012345
  +62x:  +628114012345
  WA:    +62811-4012-345-
  ```
- **Klaten (Jawa Tengah)**
  
  ```text
  08x:   08227212345
  62x:   628227212345
  +62x:  +628227212345
  WA:    +62822-7212-345-
  ```
- **Kotabumi (Lampung)**
  
  ```text
  08x:   081172712345
  62x:   6281172712345
  +62x:  +6281172712345
  WA:    +62811-7271-234-5
  ```
- **Kudus (Jawa Tengah)**
  
  ```text
  08x:   08229112345
  62x:   628229112345
  +62x:  +628229112345
  WA:    +62822-9112-345-
  ```
- **Kuningan (Jawa Barat)**
  
  ```text
  08x:   08223212345
  62x:   628223212345
  +62x:  +628223212345
  WA:    +62822-3212-345-
  ```
- **Kupang (Nusa Tenggara Timur)**
  
  ```text
  08x:   081138112345
  62x:   6281138112345
  +62x:  +6281138112345
  WA:    +62811-3811-234-5
  ```
- **Lahat (Sumatra Selatan)**
  
  ```text
  08x:   0811780612345
  62x:   62811780612345
  +62x:  +62811780612345
  WA:    +62811-7806-123-45
  ```
- **Lamongan (Jawa Timur)**
  
  ```text
  08x:   08232212345
  62x:   628232212345
  +62x:  +628232212345
  WA:    +62823-2212-345-
  ```
- **Lhokseumawe (Aceh)**
  
  ```text
  08x:   08116712345
  62x:   628116712345
  +62x:  +628116712345
  WA:    +62811-6712-345-
  ```
- **Lubuklinggau (Sumatra Selatan)**
  
  ```text
  08x:   081171812345
  62x:   6281171812345
  +62x:  +6281171812345
  WA:    +62811-7181-234-5
  ```
- **Lumajang (Jawa Timur)**
  
  ```text
  08x:   08233412345
  62x:   628233412345
  +62x:  +628233412345
  WA:    +62823-3412-345-
  ```
- **Madiun (Jawa Timur)**
  
  ```text
  08x:   081130212345
  62x:   6281130212345
  +62x:  +6281130212345
  WA:    +62811-3021-234-5
  ```
- **Magelang (Jawa Tengah)**
  
  ```text
  08x:   08229312345
  62x:   628229312345
  +62x:  +628229312345
  WA:    +62822-9312-345-
  ```
- **Makassar (Sulawesi Selatan)**
  
  ```text
  08x:   08114112345
  62x:   628114112345
  +62x:  +628114112345
  WA:    +62811-4112-345-
  ```
- **Malang (Jawa Timur)**
  
  ```text
  08x:   081130312345
  62x:   6281130312345
  +62x:  +6281130312345
  WA:    +62811-3031-234-5
  ```
- **Manado (Sulawesi Utara)**
  
  ```text
  08x:   08114312345
  62x:   628114312345
  +62x:  +628114312345
  WA:    +62811-4312-345-
  ```
- **Manokwari (Papua Barat)**
  
  ```text
  08x:   081248312345
  62x:   6281248312345
  +62x:  +6281248312345
  WA:    +62812-4831-234-5
  ```
- **Mataram (Nusa Tenggara Barat)**
  
  ```text
  08x:   081139012345
  62x:   6281139012345
  +62x:  +6281139012345
  WA:    +62811-3901-234-5
  ```
- **Medan (Sumatra Utara)**
  
  ```text
  08x:   08116012345
  62x:   628116012345
  +62x:  +628116012345
  WA:    +62811-6012-345-
  ```
- **Merauke (Papua)**
  
  ```text
  08x:   081248212345
  62x:   6281248212345
  +62x:  +6281248212345
  WA:    +62812-4821-234-5
  ```
- **Muaraenim (Sumatra Selatan)**
  
  ```text
  08x:   081171912345
  62x:   6281171912345
  +62x:  +6281171912345
  WA:    +62811-7191-234-5
  ```
- **Nganjuk (Jawa Timur)**
  
  ```text
  08x:   08235812345
  62x:   628235812345
  +62x:  +628235812345
  WA:    +62823-5812-345-
  ```
- **Pacitan (Jawa Timur)**
  
  ```text
  08x:   08235712345
  62x:   628235712345
  +62x:  +628235712345
  WA:    +62823-5712-345-
  ```
- **Padang (Sumatra Barat)**
  
  ```text
  08x:   081160212345
  62x:   6281160212345
  +62x:  +6281160212345
  WA:    +62811-6021-234-5
  ```
- **Padangsidempuan (Sumatra Utara)**
  
  ```text
  08x:   081162512345
  62x:   6281162512345
  +62x:  +6281162512345
  WA:    +62811-6251-234-5
  ```
- **Palangkaraya (Kalimantan Tengah)**
  
  ```text
  08x:   08115212345
  62x:   628115212345
  +62x:  +628115212345
  WA:    +62811-5212-345-
  ```
- **Palembang (Sumatra Selatan)**
  
  ```text
  08x:   08117112345
  62x:   628117112345
  +62x:  +628117112345
  WA:    +62811-7112-345-
  ```
- **Palu (Sulawesi Tengah)**
  
  ```text
  08x:   08114512345
  62x:   628114512345
  +62x:  +628114512345
  WA:    +62811-4512-345-
  ```
- **Pangandaran (Jawa Barat)**
  
  ```text
  08x:   082265412345
  62x:   6282265412345
  +62x:  +6282265412345
  WA:    +62822-6541-234-5
  ```
- **Pangkalanbrandan (Sumatra Utara)**
  
  ```text
  08x:   081162712345
  62x:   6281162712345
  +62x:  +6281162712345
  WA:    +62811-6271-234-5
  ```
- **Pangkalpinang (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   081171712345
  62x:   6281171712345
  +62x:  +6281171712345
  WA:    +62811-7171-234-5
  ```
- **Parapat (Sumatra Utara)**
  
  ```text
  08x:   0811601312345
  62x:   62811601312345
  +62x:  +62811601312345
  WA:    +62811-6013-123-45
  ```
- **Parepare (Sulawesi Selatan)**
  
  ```text
  08x:   08114212345
  62x:   628114212345
  +62x:  +628114212345
  WA:    +62811-4212-345-
  ```
- **Pasuruan (Jawa Timur)**
  
  ```text
  08x:   08234312345
  62x:   628234312345
  +62x:  +628234312345
  WA:    +62823-4312-345-
  ```
- **Pati (Jawa Tengah)**
  
  ```text
  08x:   08229512345
  62x:   628229512345
  +62x:  +628229512345
  WA:    +62822-9512-345-
  ```
- **Pekalongan (Jawa Tengah)**
  
  ```text
  08x:   081326812345
  62x:   6281326812345
  +62x:  +6281326812345
  WA:    +62813-2681-234-5
  ```
- **Pekanbaru (Riau)**
  
  ```text
  08x:   081169012345
  62x:   6281169012345
  +62x:  +6281169012345
  WA:    +62811-6901-234-5
  ```
- **Pematangsiantar (Sumatra Utara)**
  
  ```text
  08x:   081160112345
  62x:   6281160112345
  +62x:  +6281160112345
  WA:    +62811-6011-234-5
  ```
- **Ponorogo (Jawa Timur)**
  
  ```text
  08x:   08235212345
  62x:   628235212345
  +62x:  +628235212345
  WA:    +62823-5212-345-
  ```
- **Pontianak (Kalimantan Barat)**
  
  ```text
  08x:   08115612345
  62x:   628115612345
  +62x:  +628115612345
  WA:    +62811-5612-345-
  ```
- **Probolinggo (Jawa Timur)**
  
  ```text
  08x:   08233512345
  62x:   628233512345
  +62x:  +628233512345
  WA:    +62823-3512-345-
  ```
- **Purwakarta (Jawa Barat)**
  
  ```text
  08x:   08226412345
  62x:   628226412345
  +62x:  +628226412345
  WA:    +62822-6412-345-
  ```
- **Purwodadi (Jawa Tengah)**
  
  ```text
  08x:   08229212345
  62x:   628229212345
  +62x:  +628229212345
  WA:    +62822-9212-345-
  ```
- **Purwokerto (Jawa Tengah)**
  
  ```text
  08x:   081126012345
  62x:   6281126012345
  +62x:  +6281126012345
  WA:    +62811-2601-234-5
  ```
- **Rangkasbitung (Banten)**
  
  ```text
  08x:   08225212345
  62x:   628225212345
  +62x:  +628225212345
  WA:    +62822-5212-345-
  ```
- **Rantauprapat (Sumatra Utara)**
  
  ```text
  08x:   081162212345
  62x:   6281162212345
  +62x:  +6281162212345
  WA:    +62811-6221-234-5
  ```
- **Rantepao (Sulawesi Selatan)**
  
  ```text
  08x:   081142212345
  62x:   6281142212345
  +62x:  +6281142212345
  WA:    +62811-4221-234-5
  ```
- **Salatiga (Jawa Tengah)**
  
  ```text
  08x:   08229812345
  62x:   628229812345
  +62x:  +628229812345
  WA:    +62822-9812-345-
  ```
- **Samarinda (Kalimantan Timur)**
  
  ```text
  08x:   08115512345
  62x:   628115512345
  +62x:  +628115512345
  WA:    +62811-5512-345-
  ```
- **Semarang (Jawa Tengah)**
  
  ```text
  08x:   08112712345
  62x:   628112712345
  +62x:  +628112712345
  WA:    +62811-2712-345-
  ```
- **Serang (Banten)**
  
  ```text
  08x:   08111212345
  62x:   628111212345
  +62x:  +628111212345
  WA:    +62811-1212-345-
  ```
- **Sibolga (Sumatra Utara)**
  
  ```text
  08x:   081162612345
  62x:   6281162612345
  +62x:  +6281162612345
  WA:    +62811-6261-234-5
  ```
- **Solo (Jawa Tengah)**
  
  ```text
  08x:   081126312345
  62x:   6281126312345
  +62x:  +6281126312345
  WA:    +62811-2631-234-5
  ```
- **Soroako (Sulawesi Selatan)**
  
  ```text
  08x:   081142312345
  62x:   6281142312345
  +62x:  +6281142312345
  WA:    +62811-4231-234-5
  ```
- **Sorong (Papua Barat)**
  
  ```text
  08x:   081148512345
  62x:   6281148512345
  +62x:  +6281148512345
  WA:    +62811-4851-234-5
  ```
- **Subang (Jawa Barat)**
  
  ```text
  08x:   082264212345
  62x:   6282264212345
  +62x:  +6282264212345
  WA:    +62822-6421-234-5
  ```
- **Sukabumi (Jawa Barat)**
  
  ```text
  08x:   08214712345
  62x:   628214712345
  +62x:  +628214712345
  WA:    +62821-4712-345-
  ```
- **Sumbawa Besar (Nusa Tenggara Barat)**
  
  ```text
  08x:   0812382012345
  62x:   62812382012345
  +62x:  +62812382012345
  WA:    +62812-3820-123-45
  ```
- **Surabaya (Jawa Timur)**
  
  ```text
  08x:   08113012345
  62x:   628113012345
  +62x:  +628113012345
  WA:    +62811-3012-345-
  ```
- **Tangerang (Banten)**
  
  ```text
  08x:   08218412345
  62x:   628218412345
  +62x:  +628218412345
  WA:    +62821-8412-345-
  ```
- **Tanjungbalai (Sumatra Utara)**
  
  ```text
  08x:   081162812345
  62x:   6281162812345
  +62x:  +6281162812345
  WA:    +62811-6281-234-5
  ```
- **Tanjungpinang (Kepulauan Riau)**
  
  ```text
  08x:   081364312345
  62x:   6281364312345
  +62x:  +6281364312345
  WA:    +62813-6431-234-5
  ```
- **Tarakan (Kalimantan Utara)**
  
  ```text
  08x:   081254012345
  62x:   6281254012345
  +62x:  +6281254012345
  WA:    +62812-5401-234-5
  ```
- **Tasikmalaya (Jawa Barat)**
  
  ```text
  08x:   081121112345
  62x:   6281121112345
  +62x:  +6281121112345
  WA:    +62811-2111-234-5
  ```
- **Tebingtinggi (Sumatra Utara)**
  
  ```text
  08x:   0811601112345
  62x:   62811601112345
  +62x:  +62811601112345
  WA:    +62811-6011-123-45
  ```
- **Tegal (Jawa Tengah)**
  
  ```text
  08x:   082133412345
  62x:   6282133412345
  +62x:  +6282133412345
  WA:    +62821-3341-234-5
  ```
- **Ternate (Maluku Utara)**
  
  ```text
  08x:   08124712345
  62x:   628124712345
  +62x:  +628124712345
  WA:    +62812-4712-345-
  ```
- **Timika (Papua)**
  
  ```text
  08x:   08114912345
  62x:   628114912345
  +62x:  +628114912345
  WA:    +62811-4912-345-
  ```
- **Tuban (Jawa Timur)**
  
  ```text
  08x:   08235612345
  62x:   628235612345
  +62x:  +628235612345
  WA:    +62823-5612-345-
  ```
- **Tulungagung (Jawa Timur)**
  
  ```text
  08x:   08235512345
  62x:   628235512345
  +62x:  +628235512345
  WA:    +62823-5512-345-
  ```
- **Wonosobo (Jawa Tengah)**
  
  ```text
  08x:   08228612345
  62x:   628228612345
  +62x:  +628228612345
  WA:    +62822-8612-345-
  ```
- **Yogyakarta (Di Yogyakarta)**
  
  ```text
  08x:   08112512345
  62x:   628112512345
  +62x:  +628112512345
  WA:    +62811-2512-345-
  ```

</details>

### Xl

<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>

- **Balikpapan (Kalimantan Timur)**
  
  ```text
  08x:   08195512345
  62x:   628195512345
  +62x:  +628195512345
  WA:    +62819-5512-345-
  ```
- **Bandarlampung (Lampung)**
  
  ```text
  08x:   08176912345
  62x:   628176912345
  +62x:  +628176912345
  WA:    +62817-6912-345-
  ```
- **Bandung (Jawa Barat)**
  
  ```text
  08x:   08170212345
  62x:   628170212345
  +62x:  +628170212345
  WA:    +62817-0212-345-
  ```
- **Banjarmasin (Kalimantan Selatan)**
  
  ```text
  08x:   08195112345
  62x:   628195112345
  +62x:  +628195112345
  WA:    +62819-5112-345-
  ```
- **Batam (Kepulauan Riau)**
  
  ```text
  08x:   08192212345
  62x:   628192212345
  +62x:  +628192212345
  WA:    +62819-2212-345-
  ```
- **Bengkulu (Bengkulu)**
  
  ```text
  08x:   081919212345
  62x:   6281919212345
  +62x:  +6281919212345
  WA:    +62819-1921-234-5
  ```
- **Bogor (Jawa Barat)**
  
  ```text
  08x:   08171012345
  62x:   628171012345
  +62x:  +628171012345
  WA:    +62817-1012-345-
  ```
- **Cirebon (Jawa Barat)**
  
  ```text
  08x:   081704612345
  62x:   6281704612345
  +62x:  +6281704612345
  WA:    +62817-0461-234-5
  ```
- **Denpasar (Bali)**
  
  ```text
  08x:   081705512345
  62x:   6281705512345
  +62x:  +6281705512345
  WA:    +62817-0551-234-5
  ```
- **Jakarta (Dki Jakarta)**
  
  ```text
  08x:   0817012345
  62x:   62817012345
  +62x:  +62817012345
  WA:    +62817-0123-45-
  ```
- **Jambi (Jambi)**
  
  ```text
  08x:   081925212345
  62x:   6281925212345
  +62x:  +6281925212345
  WA:    +62819-2521-234-5
  ```
- **Jember (Jawa Timur)**
  
  ```text
  08x:   081754312345
  62x:   6281754312345
  +62x:  +6281754312345
  WA:    +62817-5431-234-5
  ```
- **Madiun (Jawa Timur)**
  
  ```text
  08x:   08173412345
  62x:   628173412345
  +62x:  +628173412345
  WA:    +62817-3412-345-
  ```
- **Makassar (Sulawesi Selatan)**
  
  ```text
  08x:   08194112345
  62x:   628194112345
  +62x:  +628194112345
  WA:    +62819-4112-345-
  ```
- **Malang (Jawa Timur)**
  
  ```text
  08x:   081704712345
  62x:   6281704712345
  +62x:  +6281704712345
  WA:    +62817-0471-234-5
  ```
- **Manado (Sulawesi Utara)**
  
  ```text
  08x:   08194012345
  62x:   628194012345
  +62x:  +628194012345
  WA:    +62819-4012-345-
  ```
- **Mataram (Nusa Tenggara Barat)**
  
  ```text
  08x:   08173612345
  62x:   628173612345
  +62x:  +628173612345
  WA:    +62817-3612-345-
  ```
- **Medan (Sumatera Utara)**
  
  ```text
  08x:   081920012345
  62x:   6281920012345
  +62x:  +6281920012345
  WA:    +62819-2001-234-5
  ```
- **Muaraenim (Sumatera Selatan)**
  
  ```text
  08x:   081928812345
  62x:   6281928812345
  +62x:  +6281928812345
  WA:    +62819-2881-234-5
  ```
- **Padang (Sumatera Barat)**
  
  ```text
  08x:   08196512345
  62x:   628196512345
  +62x:  +628196512345
  WA:    +62819-6512-345-
  ```
- **Palembang (Sumatera Selatan)**
  
  ```text
  08x:   081928612345
  62x:   6281928612345
  +62x:  +6281928612345
  WA:    +62819-2861-234-5
  ```
- **Pangkalpinang (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   081918912345
  62x:   6281918912345
  +62x:  +6281918912345
  WA:    +62819-1891-234-5
  ```
- **Pekanbaru (Riau)**
  
  ```text
  08x:   08192712345
  62x:   628192712345
  +62x:  +628192712345
  WA:    +62819-2712-345-
  ```
- **Pematangsiantar (Sumatera Utara)**
  
  ```text
  08x:   081925112345
  62x:   6281925112345
  +62x:  +6281925112345
  WA:    +62819-2511-234-5
  ```
- **Pontianak (Kalimantan Barat)**
  
  ```text
  08x:   08195612345
  62x:   628195612345
  +62x:  +628195612345
  WA:    +62819-5612-345-
  ```
- **Purwokerto (Jawa Tengah)**
  
  ```text
  08x:   081706012345
  62x:   6281706012345
  +62x:  +6281706012345
  WA:    +62817-0601-234-5
  ```
- **Samarinda (Kalimantan Timur)**
  
  ```text
  08x:   08195012345
  62x:   628195012345
  +62x:  +628195012345
  WA:    +62819-5012-345-
  ```
- **Semarang (Jawa Tengah)**
  
  ```text
  08x:   081702412345
  62x:   6281702412345
  +62x:  +6281702412345
  WA:    +62817-0241-234-5
  ```
- **Solo (Jawa Tengah)**
  
  ```text
  08x:   081702512345
  62x:   6281702512345
  +62x:  +6281702512345
  WA:    +62817-0251-234-5
  ```
- **Surabaya (Jawa Timur)**
  
  ```text
  08x:   08173012345
  62x:   628173012345
  +62x:  +628173012345
  WA:    +62817-3012-345-
  ```
- **Tanjungpinang (Kepulauan Riau)**
  
  ```text
  08x:   081960012345
  62x:   6281960012345
  +62x:  +6281960012345
  WA:    +62819-6001-234-5
  ```
- **Tegal (Jawa Tengah)**
  
  ```text
  08x:   081702812345
  62x:   6281702812345
  +62x:  +6281702812345
  WA:    +62817-0281-234-5
  ```
- **Yogyakarta (Di Yogyakarta)**
  
  ```text
  08x:   081704012345
  62x:   6281704012345
  +62x:  +6281704012345
  WA:    +62817-0401-234-5
  ```

</details>

### Axis

<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>

- **Balikpapan (Kalimantan Timur)**
  
  ```text
  08x:   08315312345
  62x:   628315312345
  +62x:  +628315312345
  WA:    +62831-5312-345-
  ```
- **Banda Aceh (Aceh)**
  
  ```text
  08x:   08318912345
  62x:   628318912345
  +62x:  +628318912345
  WA:    +62831-8912-345-
  ```
- **Bandarlampung (Lampung)**
  
  ```text
  08x:   08316812345
  62x:   628316812345
  +62x:  +628316812345
  WA:    +62831-6812-345-
  ```
- **Bandung (Jawa Barat)**
  
  ```text
  08x:   08382012345
  62x:   628382012345
  +62x:  +628382012345
  WA:    +62838-2012-345-
  ```
- **Banjarmasin (Kalimantan Selatan)**
  
  ```text
  08x:   08315912345
  62x:   628315912345
  +62x:  +628315912345
  WA:    +62831-5912-345-
  ```
- **Batam (Kepulauan Riau)**
  
  ```text
  08x:   08318212345
  62x:   628318212345
  +62x:  +628318212345
  WA:    +62831-8212-345-
  ```
- **Baturaja (Sumatra Selatan)**
  
  ```text
  08x:   08317312345
  62x:   628317312345
  +62x:  +628317312345
  WA:    +62831-7312-345-
  ```
- **Bengkulu (Bengkulu)**
  
  ```text
  08x:   083172712345
  62x:   6283172712345
  +62x:  +6283172712345
  WA:    +62831-7271-234-5
  ```
- **Blitar (Jawa Timur)**
  
  ```text
  08x:   08385112345
  62x:   628385112345
  +62x:  +628385112345
  WA:    +62838-5112-345-
  ```
- **Bogor (Jawa Barat)**
  
  ```text
  08x:   08381012345
  62x:   628381012345
  +62x:  +628381012345
  WA:    +62838-1012-345-
  ```
- **Bukittinggi (Sumatra Barat)**
  
  ```text
  08x:   08318012345
  62x:   628318012345
  +62x:  +628318012345
  WA:    +62831-8012-345-
  ```
- **Cianjur (Jawa Barat)**
  
  ```text
  08x:   08381712345
  62x:   628381712345
  +62x:  +628381712345
  WA:    +62838-1712-345-
  ```
- **Cirebon (Jawa Barat)**
  
  ```text
  08x:   08382312345
  62x:   628382312345
  +62x:  +628382312345
  WA:    +62838-2312-345-
  ```
- **Denpasar (Bali)**
  
  ```text
  08x:   08311412345
  62x:   628311412345
  +62x:  +628311412345
  WA:    +62831-1412-345-
  ```
- **Dumai (Riau)**
  
  ```text
  08x:   08318512345
  62x:   628318512345
  +62x:  +628318512345
  WA:    +62831-8512-345-
  ```
- **Jakarta (Dki Jakarta)**
  
  ```text
  08x:   0838812345
  62x:   62838812345
  +62x:  +62838812345
  WA:    +62838-8123-45-
  ```
- **Jambi (Jambi)**
  
  ```text
  08x:   08317112345
  62x:   628317112345
  +62x:  +628317112345
  WA:    +62831-7112-345-
  ```
- **Jember (Jawa Timur)**
  
  ```text
  08x:   08384712345
  62x:   628384712345
  +62x:  +628384712345
  WA:    +62838-4712-345-
  ```
- **Kabanjahe (Sumatra Utara)**
  
  ```text
  08x:   08319112345
  62x:   628319112345
  +62x:  +628319112345
  WA:    +62831-9112-345-
  ```
- **Karawang (Jawa Barat)**
  
  ```text
  08x:   08381412345
  62x:   628381412345
  +62x:  +628381412345
  WA:    +62838-1412-345-
  ```
- **Kendari (Sulawesi Tenggara)**
  
  ```text
  08x:   08313512345
  62x:   628313512345
  +62x:  +628313512345
  WA:    +62831-3512-345-
  ```
- **Kotabumi (Lampung)**
  
  ```text
  08x:   08316912345
  62x:   628316912345
  +62x:  +628316912345
  WA:    +62831-6912-345-
  ```
- **Lhokseumawe (Aceh)**
  
  ```text
  08x:   08318812345
  62x:   628318812345
  +62x:  +628318812345
  WA:    +62831-8812-345-
  ```
- **Madiun (Jawa Timur)**
  
  ```text
  08x:   08383212345
  62x:   628383212345
  +62x:  +628383212345
  WA:    +62838-3212-345-
  ```
- **Makassar (Sulawesi Selatan)**
  
  ```text
  08x:   08313912345
  62x:   628313912345
  +62x:  +628313912345
  WA:    +62831-3912-345-
  ```
- **Malang (Jawa Timur)**
  
  ```text
  08x:   08315612345
  62x:   628315612345
  +62x:  +628315612345
  WA:    +62831-5612-345-
  ```
- **Manado (Sulawesi Utara)**
  
  ```text
  08x:   08313112345
  62x:   628313112345
  +62x:  +628313112345
  WA:    +62831-3112-345-
  ```
- **Mataram (Nusa Tenggara Barat)**
  
  ```text
  08x:   08312912345
  62x:   628312912345
  +62x:  +628312912345
  WA:    +62831-2912-345-
  ```
- **Medan (Sumatra Utara)**
  
  ```text
  08x:   08319412345
  62x:   628319412345
  +62x:  +628319412345
  WA:    +62831-9412-345-
  ```
- **Muaraenim (Sumatra Selatan)**
  
  ```text
  08x:   08317612345
  62x:   628317612345
  +62x:  +628317612345
  WA:    +62831-7612-345-
  ```
- **Padang (Sumatra Barat)**
  
  ```text
  08x:   08318112345
  62x:   628318112345
  +62x:  +628318112345
  WA:    +62831-8112-345-
  ```
- **Palangkaraya (Kalimantan Tengah)**
  
  ```text
  08x:   08315012345
  62x:   628315012345
  +62x:  +628315012345
  WA:    +62831-5012-345-
  ```
- **Palembang (Sumatra Selatan)**
  
  ```text
  08x:   08317712345
  62x:   628317712345
  +62x:  +628317712345
  WA:    +62831-7712-345-
  ```
- **Palu (Sulawesi Tengah)**
  
  ```text
  08x:   08313312345
  62x:   628313312345
  +62x:  +628313312345
  WA:    +62831-3312-345-
  ```
- **Pangkalpinang (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   08317512345
  62x:   628317512345
  +62x:  +628317512345
  WA:    +62831-7512-345-
  ```
- **Parepare (Sulawesi Selatan)**
  
  ```text
  08x:   08313612345
  62x:   628313612345
  +62x:  +628313612345
  WA:    +62831-3612-345-
  ```
- **Pasuruan (Jawa Timur)**
  
  ```text
  08x:   08383712345
  62x:   628383712345
  +62x:  +628383712345
  WA:    +62838-3712-345-
  ```
- **Pekalongan (Jawa Tengah)**
  
  ```text
  08x:   083861712345
  62x:   6283861712345
  +62x:  +6283861712345
  WA:    +62838-6171-234-5
  ```
- **Pekanbaru (Riau)**
  
  ```text
  08x:   08318612345
  62x:   628318612345
  +62x:  +628318612345
  WA:    +62831-8612-345-
  ```
- **Pematangsiantar (Sumatra Utara)**
  
  ```text
  08x:   08319612345
  62x:   628319612345
  +62x:  +628319612345
  WA:    +62831-9612-345-
  ```
- **Pontianak (Kalimantan Barat)**
  
  ```text
  08x:   08315112345
  62x:   628315112345
  +62x:  +628315112345
  WA:    +62831-5112-345-
  ```
- **Purwakarta (Jawa Barat)**
  
  ```text
  08x:   08381612345
  62x:   628381612345
  +62x:  +628381612345
  WA:    +62838-1612-345-
  ```
- **Purwokerto (Jawa Tengah)**
  
  ```text
  08x:   08386112345
  62x:   628386112345
  +62x:  +628386112345
  WA:    +62838-6112-345-
  ```
- **Rantauprapat (Sumatra Utara)**
  
  ```text
  08x:   08319312345
  62x:   628319312345
  +62x:  +628319312345
  WA:    +62831-9312-345-
  ```
- **Rantepao (Sulawesi Selatan)**
  
  ```text
  08x:   08313412345
  62x:   628313412345
  +62x:  +628313412345
  WA:    +62831-3412-345-
  ```
- **Samarinda (Kalimantan Timur)**
  
  ```text
  08x:   08315212345
  62x:   628315212345
  +62x:  +628315212345
  WA:    +62831-5212-345-
  ```
- **Semarang (Jawa Tengah)**
  
  ```text
  08x:   08383812345
  62x:   628383812345
  +62x:  +628383812345
  WA:    +62838-3812-345-
  ```
- **Serang (Banten)**
  
  ```text
  08x:   08381212345
  62x:   628381212345
  +62x:  +628381212345
  WA:    +62838-1212-345-
  ```
- **Sibolga (Sumatra Utara)**
  
  ```text
  08x:   08319012345
  62x:   628319012345
  +62x:  +628319012345
  WA:    +62831-9012-345-
  ```
- **Solo (Jawa Tengah)**
  
  ```text
  08x:   08386412345
  62x:   628386412345
  +62x:  +628386412345
  WA:    +62838-6412-345-
  ```
- **Sukabumi (Jawa Barat)**
  
  ```text
  08x:   08381812345
  62x:   628381812345
  +62x:  +628381812345
  WA:    +62838-1812-345-
  ```
- **Sumedang (Jawa Barat)**
  
  ```text
  08x:   08382512345
  62x:   628382512345
  +62x:  +628382512345
  WA:    +62838-2512-345-
  ```
- **Sumenep (Jawa Timur)**
  
  ```text
  08x:   083852812345
  62x:   6283852812345
  +62x:  +6283852812345
  WA:    +62838-5281-234-5
  ```
- **Surabaya (Jawa Timur)**
  
  ```text
  08x:   0831012345
  62x:   62831012345
  +62x:  +62831012345
  WA:    +62831-0123-45-
  ```
- **Tanjungbalaikarimun (Kepulauan Riau)**
  
  ```text
  08x:   083372012345
  62x:   6283372012345
  +62x:  +6283372012345
  WA:    +62833-7201-234-5
  ```
- **Tanjungpinang (Kepulauan Riau)**
  
  ```text
  08x:   08337212345
  62x:   628337212345
  +62x:  +628337212345
  WA:    +62833-7212-345-
  ```
- **Tasikmalaya (Jawa Barat)**
  
  ```text
  08x:   08382612345
  62x:   628382612345
  +62x:  +628382612345
  WA:    +62838-2612-345-
  ```
- **Yogyakarta (Di Yogyakarta)**
  
  ```text
  08x:   08384412345
  62x:   628384412345
  +62x:  +628384412345
  WA:    +62838-4412-345-
  ```

</details>

### Indosat

<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>

- **Ambon (Maluku)**
  
  ```text
  08x:   08142612345
  62x:   628142612345
  +62x:  +628142612345
  WA:    +62814-2612-345-
  ```
- **Amuntai (Kalimantan Selatan)**
  
  ```text
  08x:   081621812345
  62x:   6281621812345
  +62x:  +6281621812345
  WA:    +62816-2181-234-5
  ```
- **Balikpapan (Kalimantan Timur)**
  
  ```text
  08x:   08142012345
  62x:   628142012345
  +62x:  +628142012345
  WA:    +62814-2012-345-
  ```
- **Banda Aceh (Aceh)**
  
  ```text
  08x:   08143412345
  62x:   628143412345
  +62x:  +628143412345
  WA:    +62814-3412-345-
  ```
- **Bandarlampung (Lampung)**
  
  ```text
  08x:   08144012345
  62x:   628144012345
  +62x:  +628144012345
  WA:    +62814-4012-345-
  ```
- **Bandung (Jawa Barat)**
  
  ```text
  08x:   08146012345
  62x:   628146012345
  +62x:  +628146012345
  WA:    +62814-6012-345-
  ```
- **Banjarmasin (Kalimantan Selatan)**
  
  ```text
  08x:   08142112345
  62x:   628142112345
  +62x:  +628142112345
  WA:    +62814-2112-345-
  ```
- **Batam (Kepulauan Riau)**
  
  ```text
  08x:   08143612345
  62x:   628143612345
  +62x:  +628143612345
  WA:    +62814-3612-345-
  ```
- **Baturaja (Sumatra Selatan)**
  
  ```text
  08x:   081541912345
  62x:   6281541912345
  +62x:  +6281541912345
  WA:    +62815-4191-234-5
  ```
- **Belitung (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   081632612345
  62x:   6281632612345
  +62x:  +6281632612345
  WA:    +62816-3261-234-5
  ```
- **Bengkulu (Bengkulu)**
  
  ```text
  08x:   08143912345
  62x:   628143912345
  +62x:  +628143912345
  WA:    +62814-3912-345-
  ```
- **Biak (Papua)**
  
  ```text
  08x:   085559412345
  62x:   6285559412345
  +62x:  +6285559412345
  WA:    +62855-5941-234-5
  ```
- **Bitung (Sulawesi Utara)**
  
  ```text
  08x:   0815268112345
  62x:   62815268112345
  +62x:  +62815268112345
  WA:    +62815-2681-123-45
  ```
- **Bogor (Jawa Barat)**
  
  ```text
  08x:   081546012345
  62x:   6281546012345
  +62x:  +6281546012345
  WA:    +62815-4601-234-5
  ```
- **Bontang (Kalimantan Timur)**
  
  ```text
  08x:   081520812345
  62x:   6281520812345
  +62x:  +6281520812345
  WA:    +62815-2081-234-5
  ```
- **Brastagi (Sumatra Utara)**
  
  ```text
  08x:   081534312345
  62x:   6281534312345
  +62x:  +6281534312345
  WA:    +62815-3431-234-5
  ```
- **Bukittinggi (Sumatra Barat)**
  
  ```text
  08x:   081535412345
  62x:   6281535412345
  +62x:  +6281535412345
  WA:    +62815-3541-234-5
  ```
- **Cianjur (Jawa Barat)**
  
  ```text
  08x:   081549412345
  62x:   6281549412345
  +62x:  +6281549412345
  WA:    +62815-4941-234-5
  ```
- **Cirebon (Jawa Barat)**
  
  ```text
  08x:   08146412345
  62x:   628146412345
  +62x:  +628146412345
  WA:    +62814-6412-345-
  ```
- **Denpasar (Bali)**
  
  ```text
  08x:   08145712345
  62x:   628145712345
  +62x:  +628145712345
  WA:    +62814-5712-345-
  ```
- **Donggala (Sulawesi Tengah)**
  
  ```text
  08x:   0815259412345
  62x:   62815259412345
  +62x:  +62815259412345
  WA:    +62815-2594-123-45
  ```
- **Dumai (Riau)**
  
  ```text
  08x:   081534112345
  62x:   6281534112345
  +62x:  +6281534112345
  WA:    +62815-3411-234-5
  ```
- **Garut (Jawa Barat)**
  
  ```text
  08x:   0855234512345
  62x:   62855234512345
  +62x:  +62855234512345
  WA:    +62855-2345-123-45
  ```
- **Gorontalo (Gorontalo)**
  
  ```text
  08x:   081523912345
  62x:   6281523912345
  +62x:  +6281523912345
  WA:    +62815-2391-234-5
  ```
- **Jakarta (Dki Jakarta)**
  
  ```text
  08x:   0814012345
  62x:   62814012345
  +62x:  +62814012345
  WA:    +62814-0123-45-
  ```
- **Jambi (Jambi)**
  
  ```text
  08x:   081439512345
  62x:   6281439512345
  +62x:  +6281439512345
  WA:    +62814-3951-234-5
  ```
- **Jayapura (Papua)**
  
  ```text
  08x:   08142712345
  62x:   628142712345
  +62x:  +628142712345
  WA:    +62814-2712-345-
  ```
- **Jember (Jawa Timur)**
  
  ```text
  08x:   08145912345
  62x:   628145912345
  +62x:  +628145912345
  WA:    +62814-5912-345-
  ```
- **Jombang (Jawa Timur)**
  
  ```text
  08x:   0856462112345
  62x:   62856462112345
  +62x:  +62856462112345
  WA:    +62856-4621-123-45
  ```
- **Kabanjahe (Sumatra Utara)**
  
  ```text
  08x:   081533512345
  62x:   6281533512345
  +62x:  +6281533512345
  WA:    +62815-3351-234-5
  ```
- **Kandangan (Kalimantan Selatan)**
  
  ```text
  08x:   081621712345
  62x:   6281621712345
  +62x:  +6281621712345
  WA:    +62816-2171-234-5
  ```
- **Karawang (Jawa Barat)**
  
  ```text
  08x:   081546212345
  62x:   6281546212345
  +62x:  +6281546212345
  WA:    +62815-4621-234-5
  ```
- **Kendari (Sulawesi Tenggara)**
  
  ```text
  08x:   081424512345
  62x:   6281424512345
  +62x:  +6281424512345
  WA:    +62814-2451-234-5
  ```
- **Ketapang (Kalimantan Barat)**
  
  ```text
  08x:   081522812345
  62x:   6281522812345
  +62x:  +6281522812345
  WA:    +62815-2281-234-5
  ```
- **Kisaran (Sumatra Utara)**
  
  ```text
  08x:   085560512345
  62x:   6285560512345
  +62x:  +6285560512345
  WA:    +62855-6051-234-5
  ```
- **Klaten (Jawa Tengah)**
  
  ```text
  08x:   081578312345
  62x:   6281578312345
  +62x:  +6281578312345
  WA:    +62815-7831-234-5
  ```
- **Kolaka (Sulawesi Tenggara)**
  
  ```text
  08x:   0815246012345
  62x:   62815246012345
  +62x:  +62815246012345
  WA:    +62815-2460-123-45
  ```
- **Kotabaru (Kalimantan Selatan)**
  
  ```text
  08x:   081521912345
  62x:   6281521912345
  +62x:  +6281521912345
  WA:    +62815-2191-234-5
  ```
- **Kotabumi (Lampung)**
  
  ```text
  08x:   081541012345
  62x:   6281541012345
  +62x:  +6281541012345
  WA:    +62815-4101-234-5
  ```
- **Kualakapuas (Kalimantan Tengah)**
  
  ```text
  08x:   081628912345
  62x:   6281628912345
  +62x:  +6281628912345
  WA:    +62816-2891-234-5
  ```
- **Kudus (Jawa Tengah)**
  
  ```text
  08x:   081542412345
  62x:   6281542412345
  +62x:  +6281542412345
  WA:    +62815-4241-234-5
  ```
- **Kupang (Nusa Tenggara Timur)**
  
  ```text
  08x:   08152912345
  62x:   628152912345
  +62x:  +628152912345
  WA:    +62815-2912-345-
  ```
- **Lahat (Sumatra Selatan)**
  
  ```text
  08x:   081532412345
  62x:   6281532412345
  +62x:  +6281532412345
  WA:    +62815-3241-234-5
  ```
- **Lhokseumawe (Aceh)**
  
  ```text
  08x:   081534212345
  62x:   6281534212345
  +62x:  +6281534212345
  WA:    +62815-3421-234-5
  ```
- **Lubuklinggau (Sumatra Selatan)**
  
  ```text
  08x:   081532112345
  62x:   6281532112345
  +62x:  +6281532112345
  WA:    +62815-3211-234-5
  ```
- **Madiun (Jawa Timur)**
  
  ```text
  08x:   08145612345
  62x:   628145612345
  +62x:  +628145612345
  WA:    +62814-5612-345-
  ```
- **Makassar (Sulawesi Selatan)**
  
  ```text
  08x:   08142512345
  62x:   628142512345
  +62x:  +628142512345
  WA:    +62814-2512-345-
  ```
- **Malang (Jawa Timur)**
  
  ```text
  08x:   08145512345
  62x:   628145512345
  +62x:  +628145512345
  WA:    +62814-5512-345-
  ```
- **Manado (Sulawesi Utara)**
  
  ```text
  08x:   08142312345
  62x:   628142312345
  +62x:  +628142312345
  WA:    +62814-2312-345-
  ```
- **Martapura (Kalimantan Selatan)**
  
  ```text
  08x:   0815324512345
  62x:   62815324512345
  +62x:  +62815324512345
  WA:    +62815-3245-123-45
  ```
- **Mataram (Nusa Tenggara Barat)**
  
  ```text
  08x:   08145812345
  62x:   628145812345
  +62x:  +628145812345
  WA:    +62814-5812-345-
  ```
- **Medan (Sumatra Utara)**
  
  ```text
  08x:   08143012345
  62x:   628143012345
  +62x:  +628143012345
  WA:    +62814-3012-345-
  ```
- **Merauke (Papua)**
  
  ```text
  08x:   0815275012345
  62x:   62815275012345
  +62x:  +62815275012345
  WA:    +62815-2750-123-45
  ```
- **Metro (Lampung)**
  
  ```text
  08x:   081541512345
  62x:   6281541512345
  +62x:  +6281541512345
  WA:    +62815-4151-234-5
  ```
- **Mojokerto (Jawa Timur)**
  
  ```text
  08x:   0816546012345
  62x:   62816546012345
  +62x:  +62816546012345
  WA:    +62816-5460-123-45
  ```
- **Muarateweh (Kalimantan Tengah)**
  
  ```text
  08x:   081528812345
  62x:   6281528812345
  +62x:  +6281528812345
  WA:    +62815-2881-234-5
  ```
- **Padang (Sumatra Barat)**
  
  ```text
  08x:   08143512345
  62x:   628143512345
  +62x:  +628143512345
  WA:    +62814-3512-345-
  ```
- **Padangsidempuan (Sumatra Utara)**
  
  ```text
  08x:   0855608012345
  62x:   62855608012345
  +62x:  +62855608012345
  WA:    +62855-6080-123-45
  ```
- **Palangkaraya (Kalimantan Tengah)**
  
  ```text
  08x:   08142812345
  62x:   628142812345
  +62x:  +628142812345
  WA:    +62814-2812-345-
  ```
- **Palembang (Sumatra Selatan)**
  
  ```text
  08x:   08143812345
  62x:   628143812345
  +62x:  +628143812345
  WA:    +62814-3812-345-
  ```
- **Palu (Sulawesi Tengah)**
  
  ```text
  08x:   08142412345
  62x:   628142412345
  +62x:  +628142412345
  WA:    +62814-2412-345-
  ```
- **Pangkalanbrandan (Sumatra Utara)**
  
  ```text
  08x:   081533812345
  62x:   6281533812345
  +62x:  +6281533812345
  WA:    +62815-3381-234-5
  ```
- **Pangkalanbun (Kalimantan Tengah)**
  
  ```text
  08x:   081628712345
  62x:   6281628712345
  +62x:  +6281628712345
  WA:    +62816-2871-234-5
  ```
- **Pangkalpinang (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   081532612345
  62x:   6281532612345
  +62x:  +6281532612345
  WA:    +62815-3261-234-5
  ```
- **Parepare (Sulawesi Selatan)**
  
  ```text
  08x:   0815246712345
  62x:   62815246712345
  +62x:  +62815246712345
  WA:    +62815-2467-123-45
  ```
- **Pekalongan (Jawa Tengah)**
  
  ```text
  08x:   08146912345
  62x:   628146912345
  +62x:  +628146912345
  WA:    +62814-6912-345-
  ```
- **Pekanbaru (Riau)**
  
  ```text
  08x:   08143712345
  62x:   628143712345
  +62x:  +628143712345
  WA:    +62814-3712-345-
  ```
- **Pematangsiantar (Sumatra Utara)**
  
  ```text
  08x:   081533412345
  62x:   6281533412345
  +62x:  +6281533412345
  WA:    +62815-3341-234-5
  ```
- **Pleihari (Kalimantan Selatan)**
  
  ```text
  08x:   081621612345
  62x:   6281621612345
  +62x:  +6281621612345
  WA:    +62816-2161-234-5
  ```
- **Pontianak (Kalimantan Barat)**
  
  ```text
  08x:   08142212345
  62x:   628142212345
  +62x:  +628142212345
  WA:    +62814-2212-345-
  ```
- **Prabumulih (Sumatra Selatan)**
  
  ```text
  08x:   081532012345
  62x:   6281532012345
  +62x:  +6281532012345
  WA:    +62815-3201-234-5
  ```
- **Purwakarta (Jawa Barat)**
  
  ```text
  08x:   081546512345
  62x:   6281546512345
  +62x:  +6281546512345
  WA:    +62815-4651-234-5
  ```
- **Purwodadi (Jawa Tengah)**
  
  ```text
  08x:   085527812345
  62x:   6285527812345
  +62x:  +6285527812345
  WA:    +62855-2781-234-5
  ```
- **Purwokerto (Jawa Tengah)**
  
  ```text
  08x:   081469712345
  62x:   6281469712345
  +62x:  +6281469712345
  WA:    +62814-6971-234-5
  ```
- **Rantauprapat (Sumatra Utara)**
  
  ```text
  08x:   085560812345
  62x:   6285560812345
  +62x:  +6285560812345
  WA:    +62855-6081-234-5
  ```
- **Rantepao (Sulawesi Selatan)**
  
  ```text
  08x:   0815259012345
  62x:   62815259012345
  +62x:  +62815259012345
  WA:    +62815-2590-123-45
  ```
- **Salatiga (Jawa Tengah)**
  
  ```text
  08x:   081666412345
  62x:   6281666412345
  +62x:  +6281666412345
  WA:    +62816-6641-234-5
  ```
- **Samarinda (Kalimantan Timur)**
  
  ```text
  08x:   081420512345
  62x:   6281420512345
  +62x:  +6281420512345
  WA:    +62814-2051-234-5
  ```
- **Sambas (Kalimantan Barat)**
  
  ```text
  08x:   081522912345
  62x:   6281522912345
  +62x:  +6281522912345
  WA:    +62815-2291-234-5
  ```
- **Sampit (Kalimantan Tengah)**
  
  ```text
  08x:   0815288712345
  62x:   62815288712345
  +62x:  +62815288712345
  WA:    +62815-2887-123-45
  ```
- **Semarang (Jawa Tengah)**
  
  ```text
  08x:   08146512345
  62x:   628146512345
  +62x:  +628146512345
  WA:    +62814-6512-345-
  ```
- **Serang (Banten)**
  
  ```text
  08x:   08154612345
  62x:   628154612345
  +62x:  +628154612345
  WA:    +62815-4612-345-
  ```
- **Sibolga (Sumatra Utara)**
  
  ```text
  08x:   0815334712345
  62x:   62815334712345
  +62x:  +62815334712345
  WA:    +62815-3347-123-45
  ```
- **Singaraja (Bali)**
  
  ```text
  08x:   081558412345
  62x:   6281558412345
  +62x:  +6281558412345
  WA:    +62815-5841-234-5
  ```
- **Singkawang (Kalimantan Barat)**
  
  ```text
  08x:   081522712345
  62x:   6281522712345
  +62x:  +6281522712345
  WA:    +62815-2271-234-5
  ```
- **Solo (Jawa Tengah)**
  
  ```text
  08x:   08146712345
  62x:   628146712345
  +62x:  +628146712345
  WA:    +62814-6712-345-
  ```
- **Soroako (Sulawesi Selatan)**
  
  ```text
  08x:   0815246412345
  62x:   62815246412345
  +62x:  +62815246412345
  WA:    +62815-2464-123-45
  ```
- **Sorong (Papua Barat)**
  
  ```text
  08x:   0815273012345
  62x:   62815273012345
  +62x:  +62815273012345
  WA:    +62815-2730-123-45
  ```
- **Sukabumi (Jawa Barat)**
  
  ```text
  08x:   08146312345
  62x:   628146312345
  +62x:  +628146312345
  WA:    +62814-6312-345-
  ```
- **Sumedang (Jawa Barat)**
  
  ```text
  08x:   081646712345
  62x:   6281646712345
  +62x:  +6281646712345
  WA:    +62816-4671-234-5
  ```
- **Surabaya (Jawa Timur)**
  
  ```text
  08x:   08145012345
  62x:   628145012345
  +62x:  +628145012345
  WA:    +62814-5012-345-
  ```
- **Tanjung Tabalong**
  
  ```text
  08x:   081521712345
  62x:   6281521712345
  +62x:  +6281521712345
  WA:    +62815-2171-234-5
  ```
- **Tanjung (Kalimantan Selatan)**
  
  ```text
  08x:   081621512345
  62x:   6281621512345
  +62x:  +6281621512345
  WA:    +62816-2151-234-5
  ```
- **Tanjungbalai (Sumatra Utara)**
  
  ```text
  08x:   081533012345
  62x:   6281533012345
  +62x:  +6281533012345
  WA:    +62815-3301-234-5
  ```
- **Tanjungbalaikarimun (Kepulauan Riau)**
  
  ```text
  08x:   081536912345
  62x:   6281536912345
  +62x:  +6281536912345
  WA:    +62815-3691-234-5
  ```
- **Tanjungenim (Sumatra Selatan)**
  
  ```text
  08x:   0815324812345
  62x:   62815324812345
  +62x:  +62815324812345
  WA:    +62815-3248-123-45
  ```
- **Tanjungpinang (Kepulauan Riau)**
  
  ```text
  08x:   0815363012345
  62x:   62815363012345
  +62x:  +62815363012345
  WA:    +62815-3630-123-45
  ```
- **Tarakan (Kalimantan Utara)**
  
  ```text
  08x:   081545212345
  62x:   6281545212345
  +62x:  +6281545212345
  WA:    +62815-4521-234-5
  ```
- **Tasikmalaya (Jawa Barat)**
  
  ```text
  08x:   081546612345
  62x:   6281546612345
  +62x:  +6281546612345
  WA:    +62815-4661-234-5
  ```
- **Tebingtinggi (Sumatra Utara)**
  
  ```text
  08x:   081533612345
  62x:   6281533612345
  +62x:  +6281533612345
  WA:    +62815-3361-234-5
  ```
- **Tegal (Jawa Tengah)**
  
  ```text
  08x:   081542012345
  62x:   6281542012345
  +62x:  +6281542012345
  WA:    +62815-4201-234-5
  ```
- **Tembilahan (Riau)**
  
  ```text
  08x:   081537612345
  62x:   6281537612345
  +62x:  +6281537612345
  WA:    +62815-3761-234-5
  ```
- **Ternate (Maluku Utara)**
  
  ```text
  08x:   081527812345
  62x:   6281527812345
  +62x:  +6281527812345
  WA:    +62815-2781-234-5
  ```
- **Timika (Papua)**
  
  ```text
  08x:   081527412345
  62x:   6281527412345
  +62x:  +6281527412345
  WA:    +62815-2741-234-5
  ```
- **Tuban (Jawa Timur)**
  
  ```text
  08x:   081554712345
  62x:   6281554712345
  +62x:  +6281554712345
  WA:    +62815-5471-234-5
  ```
- **Yogyakarta (Di Yogyakarta)**
  
  ```text
  08x:   08146812345
  62x:   628146812345
  +62x:  +628146812345
  WA:    +62814-6812-345-
  ```

</details>

### Tri

<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>

- **Balikpapan (Kalimantan Timur)**
  
  ```text
  08x:   08970812345
  62x:   628970812345
  +62x:  +628970812345
  WA:    +62897-0812-345-
  ```
- **Banda Aceh (Aceh)**
  
  ```text
  08x:   08984112345
  62x:   628984112345
  +62x:  +628984112345
  WA:    +62898-4112-345-
  ```
- **Bandar Lampung (Lampung)**
  
  ```text
  08x:   08984212345
  62x:   628984212345
  +62x:  +628984212345
  WA:    +62898-4212-345-
  ```
- **Bandung (Jawa Barat)**
  
  ```text
  08x:   08965512345
  62x:   628965512345
  +62x:  +628965512345
  WA:    +62896-5512-345-
  ```
- **Banjarmasin (Kalimantan Selatan)**
  
  ```text
  08x:   08986112345
  62x:   628986112345
  +62x:  +628986112345
  WA:    +62898-6112-345-
  ```
- **Batam (Kepulauan Riau)**
  
  ```text
  08x:   08976612345
  62x:   628976612345
  +62x:  +628976612345
  WA:    +62897-6612-345-
  ```
- **Bogor (Jawa Barat)**
  
  ```text
  08x:   089995512345
  62x:   6289995512345
  +62x:  +6289995512345
  WA:    +62899-9551-234-5
  ```
- **Cirebon (Jawa Barat)**
  
  ```text
  08x:   08987312345
  62x:   628987312345
  +62x:  +628987312345
  WA:    +62898-7312-345-
  ```
- **Denpasar (Bali)**
  
  ```text
  08x:   08972212345
  62x:   628972212345
  +62x:  +628972212345
  WA:    +62897-2212-345-
  ```
- **Dki Jakarta (Dki Jakarta)**
  
  ```text
  08x:   0899812345
  62x:   62899812345
  +62x:  +62899812345
  WA:    +62899-8123-45-
  ```
- **Jambi (Jambi)**
  
  ```text
  08x:   089988012345
  62x:   6289988012345
  +62x:  +6289988012345
  WA:    +62899-8801-234-5
  ```
- **Jember (Jawa Timur)**
  
  ```text
  08x:   08967012345
  62x:   628967012345
  +62x:  +628967012345
  WA:    +62896-7012-345-
  ```
- **Kudus (Jawa Tengah)**
  
  ```text
  08x:   08995512345
  62x:   628995512345
  +62x:  +628995512345
  WA:    +62899-5512-345-
  ```
- **Makassar (Sulawesi Selatan)**
  
  ```text
  08x:   08981812345
  62x:   628981812345
  +62x:  +628981812345
  WA:    +62898-1812-345-
  ```
- **Malang (Jawa Timur)**
  
  ```text
  08x:   08993512345
  62x:   628993512345
  +62x:  +628993512345
  WA:    +62899-3512-345-
  ```
- **Medan (Sumatera Utara)**
  
  ```text
  08x:   08982812345
  62x:   628982812345
  +62x:  +628982812345
  WA:    +62898-2812-345-
  ```
- **Palangkaraya (Kalimantan Tengah)**
  
  ```text
  08x:   08985012345
  62x:   628985012345
  +62x:  +628985012345
  WA:    +62898-5012-345-
  ```
- **Palembang (Sumatera Selatan)**
  
  ```text
  08x:   08982212345
  62x:   628982212345
  +62x:  +628982212345
  WA:    +62898-2212-345-
  ```
- **Pontianak (Kalimantan Barat)**
  
  ```text
  08x:   08985112345
  62x:   628985112345
  +62x:  +628985112345
  WA:    +62898-5112-345-
  ```
- **Purwokerto (Jawa Tengah)**
  
  ```text
  08x:   089996112345
  62x:   6289996112345
  +62x:  +6289996112345
  WA:    +62899-9611-234-5
  ```
- **Semarang (Jawa Tengah)**
  
  ```text
  08x:   08976812345
  62x:   628976812345
  +62x:  +628976812345
  WA:    +62897-6812-345-
  ```
- **Solo (Jawa Tengah)**
  
  ```text
  08x:   08995612345
  62x:   628995612345
  +62x:  +628995612345
  WA:    +62899-5612-345-
  ```
- **Surabaya (Jawa Timur)**
  
  ```text
  08x:   08967612345
  62x:   628967612345
  +62x:  +628967612345
  WA:    +62896-7612-345-
  ```
- **Tanjung Pinang (Kepulauan Riau)**
  
  ```text
  08x:   089920012345
  62x:   6289920012345
  +62x:  +6289920012345
  WA:    +62899-2001-234-5
  ```
- **Yogyakarta (Di Yogyakarta)**
  
  ```text
  08x:   08988012345
  62x:   628988012345
  +62x:  +628988012345
  WA:    +62898-8012-345-
  ```

</details>

### Smartfren

<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>

- **All Poc (###)**
  
  ```text
  08x:   08810212345
  62x:   628810212345
  +62x:  +628810212345
  WA:    +62881-0212-345-
  ```
- **Amlapura (Bali)**
  
  ```text
  08x:   03633012345
  62x:   623633012345
  +62x:  +623633012345
  WA:    +62363-3012-345-
  ```
- **Balikpapan (Kalimantan Timur)**
  
  ```text
  08x:   088253012345
  62x:   6288253012345
  +62x:  +6288253012345
  WA:    +62882-5301-234-5
  ```
- **Banda Aceh (Aceh)**
  
  ```text
  08x:   088260012345
  62x:   6288260012345
  +62x:  +6288260012345
  WA:    +62882-6001-234-5
  ```
- **Bandar Lampung (Lampung)**
  
  ```text
  08x:   088268012345
  62x:   6288268012345
  +62x:  +6288268012345
  WA:    +62882-6801-234-5
  ```
- **Bandung-2 (Jawa Barat)**
  
  ```text
  08x:   088218412345
  62x:   6288218412345
  +62x:  +6288218412345
  WA:    +62882-1841-234-5
  ```
- **Bandung-3 (Jawa Barat)**
  
  ```text
  08x:   088218512345
  62x:   6288218512345
  +62x:  +6288218512345
  WA:    +62882-1851-234-5
  ```
- **Bandung-4 (Jawa Barat)**
  
  ```text
  08x:   088218612345
  62x:   6288218612345
  +62x:  +6288218612345
  WA:    +62882-1861-234-5
  ```
- **Bandung-5 (Jawa Barat)**
  
  ```text
  08x:   088218712345
  62x:   6288218712345
  +62x:  +6288218712345
  WA:    +62882-1871-234-5
  ```
- **Bandung-6 (Jawa Barat)**
  
  ```text
  08x:   088218812345
  62x:   6288218812345
  +62x:  +6288218812345
  WA:    +62882-1881-234-5
  ```
- **Bandung-7 (Jawa Barat)**
  
  ```text
  08x:   088218912345
  62x:   6288218912345
  +62x:  +6288218912345
  WA:    +62882-1891-234-5
  ```
- **Bandung-8 (Jawa Barat)**
  
  ```text
  08x:   088219812345
  62x:   6288219812345
  +62x:  +6288219812345
  WA:    +62882-1981-234-5
  ```
- **Bandung (Jawa Barat)**
  
  ```text
  08x:   08812012345
  62x:   628812012345
  +62x:  +628812012345
  WA:    +62881-2012-345-
  ```
- **Bangka Belitung (pangkal Pinang) (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   08892912345
  62x:   628892912345
  +62x:  +628892912345
  WA:    +62889-2912-345-
  ```
- **Banjarmasin (Kalimantan Selatan)**
  
  ```text
  08x:   088251012345
  62x:   6288251012345
  +62x:  +6288251012345
  WA:    +62882-5101-234-5
  ```
- **Banyuwangi (Jawa Timur)**
  
  ```text
  08x:   088169512345
  62x:   6288169512345
  +62x:  +6288169512345
  WA:    +62881-6951-234-5
  ```
- **Batam (Kepulauan Riau)**
  
  ```text
  08x:   088277012345
  62x:   6288277012345
  +62x:  +6288277012345
  WA:    +62882-7701-234-5
  ```
- **Batu Raja (Sumatera Selatan)**
  
  ```text
  08x:   088276212345
  62x:   6288276212345
  +62x:  +6288276212345
  WA:    +62882-7621-234-5
  ```
- **Baturiti (Bali)**
  
  ```text
  08x:   036833512345
  62x:   6236833512345
  +62x:  +6236833512345
  WA:    +62368-3351-234-5
  ```
- **Bitung (Sulawesi Utara)**
  
  ```text
  08x:   043856012345
  62x:   6243856012345
  +62x:  +6243856012345
  WA:    +62438-5601-234-5
  ```
- **Blora (Jawa Tengah)**
  
  ```text
  08x:   088138712345
  62x:   6288138712345
  +62x:  +6288138712345
  WA:    +62881-3871-234-5
  ```
- **Bogor (Jawa Barat)**
  
  ```text
  08x:   08812512345
  62x:   628812512345
  +62x:  +628812512345
  WA:    +62881-2512-345-
  ```
- **Bojonegoro (Jawa Timur)**
  
  ```text
  08x:   088163512345
  62x:   6288163512345
  +62x:  +6288163512345
  WA:    +62881-6351-234-5
  ```
- **Bontang (Kalimantan Timur)**
  
  ```text
  08x:   054880012345
  62x:   6254880012345
  +62x:  +6254880012345
  WA:    +62548-8001-234-5
  ```
- **Boyolali (Jawa Tengah)**
  
  ```text
  08x:   088141012345
  62x:   6288141012345
  +62x:  +6288141012345
  WA:    +62881-4101-234-5
  ```
- **Brastagi/kabanjahe (Sumatera Utara)**
  
  ```text
  08x:   088264612345
  62x:   6288264612345
  +62x:  +6288264612345
  WA:    +62882-6461-234-5
  ```
- **Brastagi (Sumatera Utara)**
  
  ```text
  08x:   06288812345
  62x:   626288812345
  +62x:  +626288812345
  WA:    +62628-8812-345-
  ```
- **Bukit Tinggi (Sumatera Barat)**
  
  ```text
  08x:   088281012345
  62x:   6288281012345
  +62x:  +6288281012345
  WA:    +62882-8101-234-5
  ```
- **Bukittinggi (Sumatera Barat)**
  
  ```text
  08x:   07528812345
  62x:   627528812345
  +62x:  +627528812345
  WA:    +62752-8812-345-
  ```
- **Cianjur (Jawa Barat)**
  
  ```text
  08x:   08815912345
  62x:   628815912345
  +62x:  +628815912345
  WA:    +62881-5912-345-
  ```
- **Cilacap (Jawa Tengah)**
  
  ```text
  08x:   088186512345
  62x:   6288186512345
  +62x:  +6288186512345
  WA:    +62881-8651-234-5
  ```
- **Cirebon (Jawa Barat)**
  
  ```text
  08x:   08815112345
  62x:   628815112345
  +62x:  +628815112345
  WA:    +62881-5112-345-
  ```
- **Denpasar-2 (Bali)**
  
  ```text
  08x:   088219012345
  62x:   6288219012345
  +62x:  +6288219012345
  WA:    +62882-1901-234-5
  ```
- **Denpasar-3 (Bali)**
  
  ```text
  08x:   088219112345
  62x:   6288219112345
  +62x:  +6288219112345
  WA:    +62882-1911-234-5
  ```
- **Denpasar (Bali)**
  
  ```text
  08x:   08813612345
  62x:   628813612345
  +62x:  +628813612345
  WA:    +62881-3612-345-
  ```
- **Dumai (Riau)**
  
  ```text
  08x:   088273012345
  62x:   6288273012345
  +62x:  +6288273012345
  WA:    +62882-7301-234-5
  ```
- **Garut (Jawa Barat)**
  
  ```text
  08x:   088140512345
  62x:   6288140512345
  +62x:  +6288140512345
  WA:    +62881-4051-234-5
  ```
- **Gorontalo (Gorontalo)**
  
  ```text
  08x:   04355112345
  62x:   624355112345
  +62x:  +624355112345
  WA:    +62435-5112-345-
  ```
- **Indramayu (Jawa Barat)**
  
  ```text
  08x:   088152512345
  62x:   6288152512345
  +62x:  +6288152512345
  WA:    +62881-5251-234-5
  ```
- **Jakarta-2 (Dki Jakarta)**
  
  ```text
  08x:   08821012345
  62x:   628821012345
  +62x:  +628821012345
  WA:    +62882-1012-345-
  ```
- **Jakarta-3 (Dki Jakarta)**
  
  ```text
  08x:   08821112345
  62x:   628821112345
  +62x:  +628821112345
  WA:    +62882-1112-345-
  ```
- **Jakarta-4 (Dki Jakarta)**
  
  ```text
  08x:   08821212345
  62x:   628821212345
  +62x:  +628821212345
  WA:    +62882-1212-345-
  ```
- **Jakarta-5 (Dki Jakarta)**
  
  ```text
  08x:   08821312345
  62x:   628821312345
  +62x:  +628821312345
  WA:    +62882-1312-345-
  ```
- **Jakarta (Dki Jakarta)**
  
  ```text
  08x:   08811012345
  62x:   628811012345
  +62x:  +628811012345
  WA:    +62881-1012-345-
  ```
- **Jambi (Jambi)**
  
  ```text
  08x:   088270012345
  62x:   6288270012345
  +62x:  +6288270012345
  WA:    +62882-7001-234-5
  ```
- **Janeponto (Sulawesi Selatan)**
  
  ```text
  08x:   04198012345
  62x:   624198012345
  +62x:  +624198012345
  WA:    +62419-8012-345-
  ```
- **Jember (Jawa Timur)**
  
  ```text
  08x:   088160012345
  62x:   6288160012345
  +62x:  +6288160012345
  WA:    +62881-6001-234-5
  ```
- **Karawang (Jawa Barat)**
  
  ```text
  08x:   088158012345
  62x:   6288158012345
  +62x:  +6288158012345
  WA:    +62881-5801-234-5
  ```
- **Kebumen (Jawa Tengah)**
  
  ```text
  08x:   088167012345
  62x:   6288167012345
  +62x:  +6288167012345
  WA:    +62881-6701-234-5
  ```
- **Kediri (Jawa Timur)**
  
  ```text
  08x:   088192512345
  62x:   6288192512345
  +62x:  +6288192512345
  WA:    +62881-9251-234-5
  ```
- **Kendal (Jawa Tengah)**
  
  ```text
  08x:   088137512345
  62x:   6288137512345
  +62x:  +6288137512345
  WA:    +62881-3751-234-5
  ```
- **Kendari (Sulawesi Tenggara)**
  
  ```text
  08x:   04018012345
  62x:   624018012345
  +62x:  +624018012345
  WA:    +62401-8012-345-
  ```
- **Kisaran/tj. Balai Asahan (Sumatera Utara)**
  
  ```text
  08x:   088264012345
  62x:   6288264012345
  +62x:  +6288264012345
  WA:    +62882-6401-234-5
  ```
- **Kisaran (Sumatera Utara)**
  
  ```text
  08x:   06232112345
  62x:   626232112345
  +62x:  +626232112345
  WA:    +62623-2112-345-
  ```
- **Klaten (Jawa Tengah)**
  
  ```text
  08x:   088141512345
  62x:   6288141512345
  +62x:  +6288141512345
  WA:    +62881-4151-234-5
  ```
- **Klungkung (Bali)**
  
  ```text
  08x:   036633012345
  62x:   6236633012345
  +62x:  +6236633012345
  WA:    +62366-3301-234-5
  ```
- **Kota Bumi (Lampung)**
  
  ```text
  08x:   088267012345
  62x:   6288267012345
  +62x:  +6288267012345
  WA:    +62882-6701-234-5
  ```
- **Kotamobagu (Sulawesi Utara)**
  
  ```text
  08x:   04345112345
  62x:   624345112345
  +62x:  +624345112345
  WA:    +62434-5112-345-
  ```
- **Kudus (Jawa Tengah)**
  
  ```text
  08x:   088139012345
  62x:   6288139012345
  +62x:  +6288139012345
  WA:    +62881-3901-234-5
  ```
- **Kuningan (Jawa Barat)**
  
  ```text
  08x:   02325112345
  62x:   622325112345
  +62x:  +622325112345
  WA:    +62232-5112-345-
  ```
- **Lombok (mataram) (Nusa Tenggara Barat)**
  
  ```text
  08x:   088732512345
  62x:   6288732512345
  +62x:  +6288732512345
  WA:    +62887-3251-234-5
  ```
- **Lubuk Linggau (Sumatera Selatan)**
  
  ```text
  08x:   088276312345
  62x:   6288276312345
  +62x:  +6288276312345
  WA:    +62882-7631-234-5
  ```
- **Lumajang (Jawa Timur)**
  
  ```text
  08x:   033480012345
  62x:   6233480012345
  +62x:  +6233480012345
  WA:    +62334-8001-234-5
  ```
- **Madiun (Jawa Timur)**
  
  ```text
  08x:   08819112345
  62x:   628819112345
  +62x:  +628819112345
  WA:    +62881-9112-345-
  ```
- **Magelang (Jawa Tengah)**
  
  ```text
  08x:   08814212345
  62x:   628814212345
  +62x:  +628814212345
  WA:    +62881-4212-345-
  ```
- **Majalengka (Jawa Barat)**
  
  ```text
  08x:   02335212345
  62x:   622335212345
  +62x:  +622335212345
  WA:    +62233-5212-345-
  ```
- **Makasar (Sulawesi Selatan)**
  
  ```text
  08x:   088242012345
  62x:   6288242012345
  +62x:  +6288242012345
  WA:    +62882-4201-234-5
  ```
- **Makassar (Sulawesi Selatan)**
  
  ```text
  08x:   08884212345
  62x:   628884212345
  +62x:  +628884212345
  WA:    +62888-4212-345-
  ```
- **Malang (Jawa Timur)**
  
  ```text
  08x:   08813312345
  62x:   628813312345
  +62x:  +628813312345
  WA:    +62881-3312-345-
  ```
- **Manado (Sulawesi Utara)**
  
  ```text
  08x:   088241012345
  62x:   6288241012345
  +62x:  +6288241012345
  WA:    +62882-4101-234-5
  ```
- **Mataram-2 (Nusa Tenggara Barat)**
  
  ```text
  08x:   088219512345
  62x:   6288219512345
  +62x:  +6288219512345
  WA:    +62882-1951-234-5
  ```
- **Mataram-nt (Nusa Tenggara Barat)**
  
  ```text
  08x:   08814712345
  62x:   628814712345
  +62x:  +628814712345
  WA:    +62881-4712-345-
  ```
- **Mataram (Nusa Tenggara Barat)**
  
  ```text
  08x:   037082012345
  62x:   6237082012345
  +62x:  +6237082012345
  WA:    +62370-8201-234-5
  ```
- **Medan-2 (Sumatera Utara)**
  
  ```text
  08x:   088262012345
  62x:   6288262012345
  +62x:  +6288262012345
  WA:    +62882-6201-234-5
  ```
- **Medan-3 (Sumatera Utara)**
  
  ```text
  08x:   088262112345
  62x:   6288262112345
  +62x:  +6288262112345
  WA:    +62882-6211-234-5
  ```
- **Medan-4 (Sumatera Utara)**
  
  ```text
  08x:   088262212345
  62x:   6288262212345
  +62x:  +6288262212345
  WA:    +62882-6221-234-5
  ```
- **Medan-5 (Sumatera Utara)**
  
  ```text
  08x:   088262312345
  62x:   6288262312345
  +62x:  +6288262312345
  WA:    +62882-6231-234-5
  ```
- **Medan-6 (Sumatera Utara)**
  
  ```text
  08x:   088262412345
  62x:   6288262412345
  +62x:  +6288262412345
  WA:    +62882-6241-234-5
  ```
- **Medan (Sumatera Utara)**
  
  ```text
  08x:   088261512345
  62x:   6288261512345
  +62x:  +6288261512345
  WA:    +62882-6151-234-5
  ```
- **Metro (Lampung)**
  
  ```text
  08x:   07258112345
  62x:   627258112345
  +62x:  +627258112345
  WA:    +62725-8112-345-
  ```
- **Mojokerto (Jawa Timur)**
  
  ```text
  08x:   08814312345
  62x:   628814312345
  +62x:  +628814312345
  WA:    +62881-4312-345-
  ```
- **Muara Enim (Sumatera Selatan)**
  
  ```text
  08x:   088276012345
  62x:   6288276012345
  +62x:  +6288276012345
  WA:    +62882-7601-234-5
  ```
- **Negara (Aceh)**
  
  ```text
  08x:   088737012345
  62x:   6288737012345
  +62x:  +6288737012345
  WA:    +62887-3701-234-5
  ```
- **Negara (Bali)**
  
  ```text
  08x:   03653012345
  62x:   623653012345
  +62x:  +623653012345
  WA:    +62365-3012-345-
  ```
- **Pacitan (Jawa Timur)**
  
  ```text
  08x:   088163012345
  62x:   6288163012345
  +62x:  +6288163012345
  WA:    +62881-6301-234-5
  ```
- **Padang (Sumatera Barat)**
  
  ```text
  08x:   088280112345
  62x:   6288280112345
  +62x:  +6288280112345
  WA:    +62882-8011-234-5
  ```
- **Padangsidempuan (Sumatera Utara)**
  
  ```text
  08x:   063480012345
  62x:   6263480012345
  +62x:  +6263480012345
  WA:    +62634-8001-234-5
  ```
- **Palangkaraya (Kalimantan Tengah)**
  
  ```text
  08x:   053680012345
  62x:   6253680012345
  +62x:  +6253680012345
  WA:    +62536-8001-234-5
  ```
- **Palembang (Sumatera Selatan)**
  
  ```text
  08x:   088274012345
  62x:   6288274012345
  +62x:  +6288274012345
  WA:    +62882-7401-234-5
  ```
- **Palopo (Sulawesi Selatan)**
  
  ```text
  08x:   047180012345
  62x:   6247180012345
  +62x:  +6247180012345
  WA:    +62471-8001-234-5
  ```
- **Palu (Sulawesi Tengah)**
  
  ```text
  08x:   04518012345
  62x:   624518012345
  +62x:  +624518012345
  WA:    +62451-8012-345-
  ```
- **Pangkal Pinang (bangka Belitung) (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   088276412345
  62x:   6288276412345
  +62x:  +6288276412345
  WA:    +62882-7641-234-5
  ```
- **Pangkal Pinang (Kepulauan Bangka Belitung)**
  
  ```text
  08x:   071781012345
  62x:   6271781012345
  +62x:  +6271781012345
  WA:    +62717-8101-234-5
  ```
- **Pangkalan Brandan (Sumatera Utara)**
  
  ```text
  08x:   088264212345
  62x:   6288264212345
  +62x:  +6288264212345
  WA:    +62882-6421-234-5
  ```
- **Pare-pare (Sulawesi Selatan)**
  
  ```text
  08x:   088243012345
  62x:   6288243012345
  +62x:  +6288243012345
  WA:    +62882-4301-234-5
  ```
- **Pasuruan (Jawa Timur)**
  
  ```text
  08x:   088198512345
  62x:   6288198512345
  +62x:  +6288198512345
  WA:    +62881-9851-234-5
  ```
- **Pekalongan (Jawa Tengah)**
  
  ```text
  08x:   088164312345
  62x:   6288164312345
  +62x:  +6288164312345
  WA:    +62881-6431-234-5
  ```
- **Pekanbaru (Riau)**
  
  ```text
  08x:   088271012345
  62x:   6288271012345
  +62x:  +6288271012345
  WA:    +62882-7101-234-5
  ```
- **Pemalang (Jawa Tengah)**
  
  ```text
  08x:   088164012345
  62x:   6288164012345
  +62x:  +6288164012345
  WA:    +62881-6401-234-5
  ```
- **Pematang Siantar (Sumatera Utara)**
  
  ```text
  08x:   088264312345
  62x:   6288264312345
  +62x:  +6288264312345
  WA:    +62882-6431-234-5
  ```
- **Ponorogo (Jawa Timur)**
  
  ```text
  08x:   088134012345
  62x:   6288134012345
  +62x:  +6288134012345
  WA:    +62881-3401-234-5
  ```
- **Pontianak (Kalimantan Barat)**
  
  ```text
  08x:   088257012345
  62x:   6288257012345
  +62x:  +6288257012345
  WA:    +62882-5701-234-5
  ```
- **Prabumulih (Sumatera Selatan)**
  
  ```text
  08x:   071320012345
  62x:   6271320012345
  +62x:  +6271320012345
  WA:    +62713-2001-234-5
  ```
- **Probolinggo (Jawa Timur)**
  
  ```text
  08x:   088169012345
  62x:   6288169012345
  +62x:  +6288169012345
  WA:    +62881-6901-234-5
  ```
- **Purwakarta (Jawa Barat)**
  
  ```text
  08x:   088158512345
  62x:   6288158512345
  +62x:  +6288158512345
  WA:    +62881-5851-234-5
  ```
- **Purwodadi (Jawa Tengah)**
  
  ```text
  08x:   088138312345
  62x:   6288138312345
  +62x:  +6288138312345
  WA:    +62881-3831-234-5
  ```
- **Purwokerto (Jawa Tengah)**
  
  ```text
  08x:   08816612345
  62x:   628816612345
  +62x:  +628816612345
  WA:    +62881-6612-345-
  ```
- **Purworejo (Jawa Tengah)**
  
  ```text
  08x:   088167512345
  62x:   6288167512345
  +62x:  +6288167512345
  WA:    +62881-6751-234-5
  ```
- **Rantau Prapat (Sumatera Utara)**
  
  ```text
  08x:   088264512345
  62x:   6288264512345
  +62x:  +6288264512345
  WA:    +62882-6451-234-5
  ```
- **Rembang (Jawa Tengah)**
  
  ```text
  08x:   088139712345
  62x:   6288139712345
  +62x:  +6288139712345
  WA:    +62881-3971-234-5
  ```
- **Salatiga/ambarawa (Jawa Tengah)**
  
  ```text
  08x:   029880012345
  62x:   6229880012345
  +62x:  +6229880012345
  WA:    +62298-8001-234-5
  ```
- **Salatiga (Jawa Tengah)**
  
  ```text
  08x:   088138012345
  62x:   6288138012345
  +62x:  +6288138012345
  WA:    +62881-3801-234-5
  ```
- **Samarinda (Kalimantan Timur)**
  
  ```text
  08x:   088255012345
  62x:   6288255012345
  +62x:  +6288255012345
  WA:    +62882-5501-234-5
  ```
- **Sampang (Jawa Timur)**
  
  ```text
  08x:   088197012345
  62x:   6288197012345
  +62x:  +6288197012345
  WA:    +62881-9701-234-5
  ```
- **Semarang-2 (Jawa Tengah)**
  
  ```text
  08x:   088215412345
  62x:   6288215412345
  +62x:  +6288215412345
  WA:    +62882-1541-234-5
  ```
- **Semarang-3 (Jawa Tengah)**
  
  ```text
  08x:   088215512345
  62x:   6288215512345
  +62x:  +6288215512345
  WA:    +62882-1551-234-5
  ```
- **Semarang (Jawa Tengah)**
  
  ```text
  08x:   08812412345
  62x:   628812412345
  +62x:  +628812412345
  WA:    +62881-2412-345-
  ```
- **Serang (Banten)**
  
  ```text
  08x:   08815612345
  62x:   628815612345
  +62x:  +628815612345
  WA:    +62881-5612-345-
  ```
- **Sibolga (Sumatera Utara)**
  
  ```text
  08x:   088264712345
  62x:   6288264712345
  +62x:  +6288264712345
  WA:    +62882-6471-234-5
  ```
- **Singaraja (Bali)**
  
  ```text
  08x:   03628012345
  62x:   623628012345
  +62x:  +623628012345
  WA:    +62362-8012-345-
  ```
- **Sinjai (Sulawesi Selatan)**
  
  ```text
  08x:   048280012345
  62x:   6248280012345
  +62x:  +6248280012345
  WA:    +62482-8001-234-5
  ```
- **Situbondo (Jawa Timur)**
  
  ```text
  08x:   088160512345
  62x:   6288160512345
  +62x:  +6288160512345
  WA:    +62881-6051-234-5
  ```
- **Solo-1 (Jawa Tengah)**
  
  ```text
  08x:   088216512345
  62x:   6288216512345
  +62x:  +6288216512345
  WA:    +62882-1651-234-5
  ```
- **Solo-2 (Jawa Tengah)**
  
  ```text
  08x:   088216612345
  62x:   6288216612345
  +62x:  +6288216612345
  WA:    +62882-1661-234-5
  ```
- **Solo (Jawa Tengah)**
  
  ```text
  08x:   08812812345
  62x:   628812812345
  +62x:  +628812812345
  WA:    +62881-2812-345-
  ```
- **Solok (Sumatera Barat)**
  
  ```text
  08x:   07558812345
  62x:   627558812345
  +62x:  +627558812345
  WA:    +62755-8812-345-
  ```
- **Subang (Jawa Barat)**
  
  ```text
  08x:   088130012345
  62x:   6288130012345
  +62x:  +6288130012345
  WA:    +62881-3001-234-5
  ```
- **Sukabumi (Jawa Barat)**
  
  ```text
  08x:   08815412345
  62x:   628815412345
  +62x:  +628815412345
  WA:    +62881-5412-345-
  ```
- **Sumedang (Jawa Barat)**
  
  ```text
  08x:   088130712345
  62x:   6288130712345
  +62x:  +6288130712345
  WA:    +62881-3071-234-5
  ```
- **Surabaya 1 (ex_pamekasan) (Jawa Timur)**
  
  ```text
  08x:   088197512345
  62x:   6288197512345
  +62x:  +6288197512345
  WA:    +62881-9751-234-5
  ```
- **Surabaya 2 (ex_pamekasan) (Jawa Timur)**
  
  ```text
  08x:   088197612345
  62x:   6288197612345
  +62x:  +6288197612345
  WA:    +62881-9761-234-5
  ```
- **Surabaya 3 (ex_pamekasan) (Jawa Timur)**
  
  ```text
  08x:   088197712345
  62x:   6288197712345
  +62x:  +6288197712345
  WA:    +62881-9771-234-5
  ```
- **Surabaya 4 (ex_pamekasan) (Jawa Timur)**
  
  ```text
  08x:   088197812345
  62x:   6288197812345
  +62x:  +6288197812345
  WA:    +62881-9781-234-5
  ```
- **Surabaya 4 (ex_sumenep) (Jawa Timur)**
  
  ```text
  08x:   088198012345
  62x:   6288198012345
  +62x:  +6288198012345
  WA:    +62881-9801-234-5
  ```
- **Surabaya 5 (ex_pamekasan) (Jawa Timur)**
  
  ```text
  08x:   088197912345
  62x:   6288197912345
  +62x:  +6288197912345
  WA:    +62881-9791-234-5
  ```
- **Surabaya 5 (ex_sumenep) (Jawa Timur)**
  
  ```text
  08x:   088198112345
  62x:   6288198112345
  +62x:  +6288198112345
  WA:    +62881-9811-234-5
  ```
- **Surabaya 6 (ex_sumenep) (Jawa Timur)**
  
  ```text
  08x:   088198412345
  62x:   6288198412345
  +62x:  +6288198412345
  WA:    +62881-9841-234-5
  ```
- **Surabaya-2 (Jawa Timur)**
  
  ```text
  08x:   08821712345
  62x:   628821712345
  +62x:  +628821712345
  WA:    +62882-1712-345-
  ```
- **Surabaya (Jawa Timur)**
  
  ```text
  08x:   08813112345
  62x:   628813112345
  +62x:  +628813112345
  WA:    +62881-3112-345-
  ```
- **Tanjung Karang (Lampung)**
  
  ```text
  08x:   072128012345
  62x:   6272128012345
  +62x:  +6272128012345
  WA:    +62721-2801-234-5
  ```
- **Tarakan (Kalimantan Utara)**
  
  ```text
  08x:   055180012345
  62x:   6255180012345
  +62x:  +6255180012345
  WA:    +62551-8001-234-5
  ```
- **Tasikmalaya (Jawa Barat)**
  
  ```text
  08x:   08815712345
  62x:   628815712345
  +62x:  +628815712345
  WA:    +62881-5712-345-
  ```
- **Tebingtinggi (Sumatera Utara)**
  
  ```text
  08x:   062180012345
  62x:   6262180012345
  +62x:  +6262180012345
  WA:    +62621-8001-234-5
  ```
- **Tegal (Jawa Tengah)**
  
  ```text
  08x:   08816512345
  62x:   628816512345
  +62x:  +628816512345
  WA:    +62881-6512-345-
  ```
- **Tuban (Jawa Timur)**
  
  ```text
  08x:   088163212345
  62x:   6288163212345
  +62x:  +6288163212345
  WA:    +62881-6321-234-5
  ```
- **Tulungagung (Jawa Timur)**
  
  ```text
  08x:   088134512345
  62x:   6288134512345
  +62x:  +6288134512345
  WA:    +62881-3451-234-5
  ```
- **Watangsoppeng (Sulawesi Selatan)**
  
  ```text
  08x:   048480012345
  62x:   6248480012345
  +62x:  +6248480012345
  WA:    +62484-8001-234-5
  ```
- **Yogyakarta-2 (Di Yogyakarta)**
  
  ```text
  08x:   088216412345
  62x:   6288216412345
  +62x:  +6288216412345
  WA:    +62882-1641-234-5
  ```
- **Yogyakarta-3 (Di Yogyakarta)**
  
  ```text
  08x:   088216712345
  62x:   6288216712345
  +62x:  +6288216712345
  WA:    +62882-1671-234-5
  ```
- **Yogyakarta (Di Yogyakarta)**
  
  ```text
  08x:   08812612345
  62x:   628812612345
  +62x:  +628812612345
  WA:    +62881-2612-345-
  ```

</details>

<!-- HLR_EXAMPLES_END -->
