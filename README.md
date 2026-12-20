# Kopi Lekoh — Artisan Coffee Landing Page

Landing page interaktif untuk **Kopi Lekoh**, kedai kopi dan minuman artisan asal Garut. Proyek ini dibuat sebagai studi kasus UMKM modern: bukan sekadar halaman profil, tetapi pengalaman memesan yang bisa dicoba langsung—mulai dari meracik minuman sendiri, menjelajah menu, sampai menyusun pesanan di keranjang.

Seluruh ilustrasi dibuat dengan **inline SVG**, tanpa aset gambar eksternal, sehingga halaman tetap ringan dan mudah di-deploy.

## Fitur Utama

- **Hero interaktif** dengan dua CTA, ilustrasi cangkir SVG, dan marquee infinite.
- **Racik Sendiri (drink customizer)**:
  - Pilihan base drink, ukuran, jenis susu, level gula, level es, dan topping.
  - Preview gelas SVG yang berubah real-time: warna minuman, jumlah es, cheese foam, boba, caramel drizzle, dan extra shot.
  - Harga total dihitung otomatis dalam Rupiah.
  - Tombol reset, feedback animasi saat masuk keranjang, dan live cart count.
- **Katalog menu**:
  - Filter kategori dengan animasi pill dan transisi kartu.
  - 11 menu contoh: coffee, non-coffee, dan pastry.
  - Quick add ke keranjang.
  - Tombol **Kustomisasi** memuat base drink terpilih langsung ke customizer.
- **Keranjang (cart drawer)**:
  - Slide-over panel dengan ringkasan item, detail racikan, kontrol jumlah, hapus item, dan subtotal.
  - Empty state interaktif yang mengarahkan kembali ke menu.
- **Checkout demo**:
  - Modal struk dengan kode pesanan dan tanggal.
  - Salin rincian pesanan ke clipboard.
  - Kirim ringkasan pesanan melalui WhatsApp.
- **Outlet interaktif**:
  - Tab dua cabang dengan detail alamat, jam buka, telepon, fasilitas, dan peta ilustratif.
- **Responsif penuh** dari mobile sampai desktop, termasuk navigasi mobile.
- **Aksesibilitas dasar**: label ARIA, focus state, dukungan `prefers-reduced-motion`, dan navigasi keyboard untuk modal (Esc).

## Live Deployment

[Buka aplikasi Kopi Lekoh di Vercel](https://kopilekoh.vercel.app)

## Tech Stack

| Kategori | Teknologi |
| --- | --- |
| Framework | [Next.js 16.5](https://nextjs.org) — App Router + Turbopack |
| Bahasa | TypeScript 5 |
| UI | React 19.3, Tailwind CSS 4.3 |
| Animasi | [Framer Motion 15](https://motion.dev) |
| Ikon | [Lucide React](https://lucide.dev) |
| Font | Fraunces & Manrope via `next/font/google` |

## Menjalankan Proyek

### Prasyarat

- Node.js 20.9+ (disarankan Node.js 22 atau lebih baru)
- npm

### Instalasi

```bash
npm install
```

### Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Produksi

```bash
npm run build
npm run start
```

### Pemeriksaan Kode

```bash
npm run lint
npx tsc --noEmit
```

## Struktur Proyek

```text
src/
├── app/
│   ├── globals.css        # Design tokens, grain, marquee, scrollbar, reduced motion
│   ├── icon.svg           # Favicon
│   ├── layout.tsx         # Font, metadata, bahasa, theme color
│   └── page.tsx           # Entry point halaman
├── components/
│   ├── Navbar.tsx         # Sticky nav, active section, cart badge, mobile menu
│   ├── Hero.tsx           # Hero + CTA
│   ├── HeroArt.tsx        # Ilustrasi cangkir SVG
│   ├── Marquee.tsx        # Social proof marquee
│   ├── About.tsx          # Cerita brand
│   ├── Customizer.tsx     # Drink builder + kalkulasi harga
│   ├── DynamicCup.tsx     # Preview gelas SVG dinamis
│   ├── MenuCatalog.tsx    # Filter & kartu menu
│   ├── ProductArt.tsx     # Ilustrasi menu SVG
│   ├── CartDrawer.tsx     # Keranjang slide-over
│   ├── CheckoutModal.tsx  # Struk & salin/WhatsApp
│   ├── Outlets.tsx        # Tab lokasi + peta ilustratif
│   ├── Footer.tsx         # Footer & kontak
│   ├── HomePage.tsx       # Orkestrasi state halaman
│   ├── Toast.tsx          # Notifikasi add-to-cart
│   └── BrandLogo.tsx
├── data/
│   └── menu.ts            # Seluruh data menu, opsi racikan, outlet, marquee
├── lib/
│   ├── cart-context.tsx   # Global cart state via Context + useState
│   └── utils.ts           # cn(), formatRupiah(), calculatePrice()
└── types/
    └── index.ts           # Tipe data bersama
```

## Model Data

Data menu dan opsi racikan dipisahkan dari komponen agar mudah diganti dengan API atau CMS:

- `baseDrinks` — 4 base: signature espresso, Uji matcha, Belgian chocolate, cold brew.
- `sizes`, `milks`, `sugarLevels`, `iceLevels`, `toppings` — opsi customizer beserta harga tambahan.
- `menuItems` — 11 item katalog; item minuman dapat memiliki `baseId` untuk diarahkan ke customizer, pastry tidak.
- `outlets` — 2 cabang lengkap dengan jam buka, kontak, fasilitas, dan tautan Maps.

Harga racikan dihitung dengan:

```text
harga base + harga ukuran + harga susu + total harga topping
```

## Alur Pemesanan

1. Pengunjung memilih menu lalu **Tambah** untuk quick add, atau **Kustomisasi** untuk membuka drink builder dengan base yang sesuai.
2. Item masuk ke keranjang global dan muncul di badge navbar.
3. Dari cart drawer, pengunjung menekan **Pesan Sekarang**.
4. Modal checkout menampilkan struk, kode pesanan, dan total.
5. Pesanan dapat disalin atau dikirim via tautan WhatsApp.

> Proyek ini adalah demo front-end. Tidak ada backend, pembayaran, atau penyimpanan pesanan. Data keranjang hanya hidup di memori selama halaman terbuka, dan nomor WhatsApp masih berupa placeholder.

## Design System

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| Cream | `#FAF7F2` | Background utama |
| Paper | `#FFFDF9` | Kartu & panel |
| Espresso | `#1C1917` | Teks utama, tombol gelap |
| Caramel | `#C26D3A` | Aksen utama |
| Matcha | `#4D7C5B` | Aksen sekunder, status sukses |
| Sand | `#EFE5D8` | Latar lembut |
| Muted | `#786C62` | Teks sekunder |

Tipografi: **Fraunces** untuk heading, **Manrope** untuk body. Animasi memakai easing `[0.22, 1, 0.36, 1]` agar terasa lembut dan konsisten.

## Catatan Pengembangan

- Proyek menggunakan Next.js 16 dengan `cacheComponents` dan React Compiler; halaman saat ini sepenuhnya statis dan di-prerender.
- Tahun footer dihitung sekali saat build (module scope) agar aman terhadap aturan prerender Next.js.
- Framer Motion dipakai untuk transisi filter, drawer, modal, dan feedback tombol. Semua animasi dinonaktifkan atau dipersingkat saat `prefers-reduced-motion: reduce`.
- Untuk mengganti nomor WhatsApp, ubah `whatsappUrl` di `src/components/CheckoutModal.tsx`.
- Untuk menambah menu atau outlet, cukup edit `src/data/menu.ts`; tipe akan membantu menjaga konsistensi.

## Lisensi

Dibuat untuk keperluan pembelajaran.