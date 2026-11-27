<div align="center">

# Saktah Space
### Clean Space, Clear Impact

Official landing page & company profile for **Saktah Space** — an Islamic Creative Agency & Digital Studio. Built with modern, high-performance web standards prioritizing visual clarity, honest communication, and calm aesthetics.

[![Next.js](https://img.shields.io/badge/Next.js-15_(App_Router)-black?logo=next.js&style=flat-square)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react&style=flat-square)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white&style=flat-square)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-black?logo=framer&style=flat-square)](https://www.framer.com/motion/)

[Demo Langsung](#) &bull; [Laporkan Bug](https://github.com/Boerhan06/saktah-space/issues) &bull; [Hubungi Kami](mailto:halo@saktah.space)

</div>

---

## ✦ Filosofi Desain

*Saktah* (سكتة) dalam kaidah tajwid berarti jeda sejenak tanpa bernapas untuk menyempurnakan makna bacaan. 

Di ruang digital yang penuh distraksi visual, kami menerapkan prinsip **"Quiet Confidence"**:
- **Kejujuran Narasi**: Tanpa klaim berlebih atau manipulasi statistik.
- **Kenyamanan Visual**: Ruang negatif lapang *(deliberate negative space)* dengan hierarki konten terarah.
- **Etika Syariah**: Komitmen 100% bebas dari promosi riba, judi, alkohol, maupun visual yang melanggar norma kesopanan.

---

## ⚡ Fitur Utama

- **Ultra-Fast Performance**: Arsitektur Next.js 15 App Router dengan Server Components dan skor Core Web Vitals optimal.
- **Clean Bento Grid UI**: Desain editorial terinspirasi antarmuka finansial modern bernuansa *Lime & Deep Forest Green*.
- **Smooth Micro-Interactions**: Transisi halus berbasis *Framer Motion* yang ramah aksesibilitas (*reduced motion support*).
- **Interactive Portfolio & Pricing**: Filter kategori instan (Website & Media Sosial) serta integrasi ringkas ke draf inquiry email.
- **Responsive & Accessible**: Desain Mobile-First dengan kontras warna memenuhi standar WCAG 2.1 AA.

---

## 🛠 Tech Stack

| Lapisan | Teknologi | Deskripsi |
| :--- | :--- | :--- |
| **Framework** | [Next.js 15](https://nextjs.org/) | React Server Components & App Router |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type-safety menyeluruh untuk data dan props |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Engine utility-first terbaru via `@tailwindcss/postcss` |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) | Animasi tata letak dan interaksi kartu |
| **Icons** | [Lucide React](https://lucide.dev/) | Koleksi ikon SVG modern, ringan, dan konsisten |

---

## 📁 Struktur Direktori

```text
saktah-space/
├── public/                  # Aset statis & logo vektor (logosaktah.svg)
├── src/
│   ├── app/
│   │   ├── globals.css      # Design tokens Tailwind v4 & base styles
│   │   ├── layout.tsx       # Root layout, Google Fonts (Plus Jakarta Sans), metadata SEO
│   │   └── page.tsx         # Komposisi halaman utama
│   ├── components/
│   │   ├── Navbar.tsx             # Header sticky & drawer navigasi mobile
│   │   ├── HeroSection.tsx        # Headline, kartu mengambang & metrik
│   │   ├── ServicesSection.tsx    # Bento cards pilar layanan
│   │   ├── StepsBannerSection.tsx # Banner alur kerja 3 langkah interaktif
│   │   ├── PortfolioSection.tsx   # Filter showcase proyek
│   │   ├── PricingSection.tsx     # Tabel paket harga terkurasi
│   │   ├── FaqAndContactSection.tsx # Accordion FAQ & form ringkas inquiry
│   │   ├── Footer.tsx             # Navigasi bawah & hak cipta
│   │   └── SaktahLogo.tsx         # Komponen vektor resmi Saktah Space
│   └── data/
│       └── content.ts       # Single source of truth untuk teks & konten web
├── next.config.ts           # Konfigurasi Next.js
├── postcss.config.mjs       # Konfigurasi PostCSS untuk Tailwind v4
├── tsconfig.json            # Konfigurasi compiler TypeScript
└── package.json
```

---

## 🚀 Memulai Proyek (Local Development)

### Prasyarat
- Node.js versi 18.18+ atau versi 20+
- npm, pnpm, atau yarn

### Langkah Instalasi

1. **Clone repository:**
   ```bash
   git clone https://github.com/Boerhan06/saktah-space.git
   cd saktah-space
   ```

2. **Pasang dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) pada browser Anda.

---

## 📦 Build Produksi

Untuk menghasilkan bundle produksi teroptimasi:

```bash
# Verifikasi tipe dan build
npm run build

# Menjalankan server lokal produksi
npm run start
```

---

## 📄 Lisensi & Hak Cipta

&copy; 2026 **Saktah Space**. Seluruh hak cipta dilindungi.  
Didesain dan dikembangkan dengan prinsip kejujuran, kejelasan fungsional, dan etika Islam.
