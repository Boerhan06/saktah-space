export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  bgClass: string;
  watermark: "bolt" | "ring" | "grid";
}

export interface StepItem {
  title: string;
  description: string;
  icon: "compass" | "sparkles" | "shield";
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "web" | "social";
  categoryLabel: string;
  status: "Klien" | "Konsep";
  summary: string;
  metric: string;
  accent: string;
}

export interface PricingTier {
  id: string;
  tag: string;
  name: string;
  price: string;
  period: string;
  summary: string;
  features: string[];
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Layanan", href: "#layanan" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Karya", href: "#karya" },
  { label: "Harga", href: "#harga" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export const HERO_PILLS_ROW_1 = [
  "Company Profile",
  "Landing Page",
  "Katalog Digital",
];

export const HERO_PILLS_ROW_2 = [
  "Feeds IG",
  "Video Reels",
  "Etika Syariah",
];

export const STANDARDS_STRIP = [
  { name: "CLEAN UI", detail: "Bebas distraksi" },
  { name: "MOBILE-FIRST", detail: "Optimal di HP" },
  { name: "SEO READY", detail: "Mudah ditemukan" },
  { name: "SYARIAH ETHICS", detail: "100% Konten Halal" },
  { name: "FULL OWNERSHIP", detail: "Hak milik penuh" },
];

export const SERVICE_CARDS: FeatureCardItem[] = [
  {
    id: "web-presence",
    title: "Website & Landing Page",
    description:
      "Halaman profil dan penawaran super cepat yang langsung mengarahkan pengunjung ke transaksi.",
    bgClass: "bg-[#58C314] text-[#0D2106]",
    watermark: "bolt",
  },
  {
    id: "social-management",
    title: "Manajemen & Grid Sosmed",
    description:
      "Tata letak feed Instagram rapi, carousel edukatif, dan jadwal publikasi konsisten terima beres.",
    bgClass: "bg-[#9AE81E] text-[#111511]",
    watermark: "ring",
  },
  {
    id: "short-video",
    title: "Reels & Katalog Digital",
    description:
      "Video vertikal jujur tanpa efek berlebihan serta etalase produk interaktif yang mudah dijelajahi.",
    bgClass: "bg-[#BDFA52] text-[#111511]",
    watermark: "grid",
  },
];

export const WORKFLOW_STEPS: StepItem[] = [
  {
    title: "Diskusi & Kesepakatan",
    description:
      "Pemetaan target bisnis. Ruang lingkup, jadwal, dan biaya disepakati transparan di awal.",
    icon: "compass",
  },
  {
    title: "Desain & Produksi",
    description:
      "Pengerjaan kode website bersih atau aset konten visual yang selaras karakter brand.",
    icon: "sparkles",
  },
  {
    title: "Rilis & Serah Terima",
    description:
      "Uji kelayakan di semua perangkat, peluncuran, dan penyerahan penuh seluruh file master & akses.",
    icon: "shield",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "retail-halal",
    title: "Web Profil Brand Retail Halal",
    category: "web",
    categoryLabel: "Website • Branding",
    status: "Klien",
    summary: "Navigasi bersih & responsif untuk kredibilitas mitra bisnis.",
    metric: "99/100 Speed",
    accent: "from-[#0F532A] to-[#47AE19]",
  },
  {
    id: "grid-edukasi",
    title: "Sistem Grid Konten Edukasi",
    category: "social",
    categoryLabel: "Instagram • Tipografi",
    status: "Konsep",
    summary: "Tata letak carousel dengan jeda visual yang nyaman dibaca.",
    metric: "3x3 Modular Grid",
    accent: "from-[#58C314] to-[#9EE815]",
  },
  {
    id: "reels-umkm",
    title: "Serial Reels Naratif UMKM",
    category: "social",
    categoryLabel: "Reels • Storytelling",
    status: "Konsep",
    summary: "Cerita produk jujur dengan audio halal tanpa efek berlebihan.",
    metric: "9:16 Vertical",
    accent: "from-[#15636D] to-[#58C314]",
  },
  {
    id: "landing-edukasi",
    title: "Landing Page Program Mentoring",
    category: "web",
    categoryLabel: "Landing Page • Konversi",
    status: "Klien",
    summary: "Alur pendaftaran ringkas dengan CTA langsung ke WhatsApp.",
    metric: "Direct Checkout",
    accent: "from-[#171A17] to-[#0F532A]",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    tag: "Sosmed Dasar",
    name: "Saktah Starter",
    price: "Rp500rb",
    period: "/paket",
    summary: "Rapikan 3 baris grid Instagram siap tayang.",
    features: [
      "9 Desain Feeds IG",
      "4 Video Reels (maks. 30 dtk)",
      "Caption & riset hashtag",
      "Termasuk jasa admin upload",
    ],
  },
  {
    id: "momentum",
    tag: "Sosmed Pro",
    name: "Saktah Momentum",
    price: "Rp1jt",
    period: "/bulan",
    summary: "Konten rutin terarah lengkap dengan laporan bulanan.",
    features: [
      "15 Feeds (termasuk 2 Carousel)",
      "8 Video Reels (audio halal)",
      "Optimasi Bio & Cover Highlight",
      "Upload terjadwal & laporan insight",
    ],
  },
  {
    id: "kanvas",
    tag: "Website Kilat",
    name: "Saktah Kanvas",
    price: "Rp1,5jt",
    period: "/proyek",
    summary: "Website modern cepat dengan navigasi transaksi langsung.",
    features: [
      "1 Landing Page super cepat",
      "Desain Mobile-First & SEO",
      "Tombol order WA / QRIS",
      "Gratis Domain (.com/.id) 1 thn",
    ],
  },
  {
    id: "kaffah",
    tag: "Terlengkap",
    name: "Saktah Kaffah",
    price: "Rp2,25jt",
    period: "/bundling",
    summary: "Gabungan penuh sosmed bulanan plus website mandiri.",
    features: [
      "Seluruh fitur Momentum + Kanvas",
      "15 Feeds + 8 Reels siap upload",
      "1 Landing Page + Checkout WA",
      "Gratis Domain (.com/.id) 1 thn",
    ],
    featured: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Proyek apa saja yang tidak diterima Saktah Space?",
    answer:
      "Kami tidak menerima proyek terkait riba, perjudian, alkohol, produk non-halal, atau visual yang melanggar norma kesopanan dan syariat Islam.",
  },
  {
    question: "Apakah paket website sudah termasuk domain dan hosting?",
    answer:
      "Ya. Paket Kanvas dan Kaffah sudah termasuk gratis domain (.com / .id) tahun pertama dan hosting cepat siap pakai.",
  },
  {
    question: "Belum punya foto produk atau teks yang rapi, apakah dibantu?",
    answer:
      "Kami bantu menyusun copywriting ringkas dan mengurasi aset visual berlisensi resmi agar brand Anda tetap tampil rapi.",
  },
  {
    question: "Berapa lama pengerjaan website hingga tayang?",
    answer:
      "Landing page selesai dalam 3–7 hari kerja, sedangkan company profile multi-halaman berkisar 2–3 minggu kerja.",
  },
  {
    question: "Apakah hak milik dan akses diserahkan penuh?",
    answer:
      "100% milik Anda. Setelah lunas, seluruh file master, akses domain, dan kredensial hosting diserahkan sepenuhnya.",
  },
];

export const OFFICIAL_EMAIL = "halo@saktah.space";
