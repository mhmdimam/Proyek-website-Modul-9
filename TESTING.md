# Laporan Pengujian Black-Box

## Informasi Pengujian

- **Nama aplikasi:** Kopi Lekoh
- **Jenis pengujian:** Black-Box Testing
- **Lingkungan:** Desktop dan perangkat mobile melalui browser
- **Build diuji:** Versi aplikasi pada branch `main`
- **Situs live:** https://kopilekoh.vercel.app
- **Metode:** Pengujian dilakukan melalui antarmuka pengguna tanpa memeriksa implementasi internal

## Tabel Hasil Pengujian

| No. | Fitur / Modul | Jenis Skenario | Langkah Pengujian | Data / Tindakan Uji | Hasil yang Diharapkan | Status |
|---:|---|---|---|---|---|---|
| 1 | Navigasi halaman | Positif | Buka situs, pilih menu navigasi pada desktop/mobile, lalu gunakan CTA utama | Klik `Menu`, `Racik Sendiri`, `Tentang Kami`, `Lokasi`, atau `Racik sekarang` | Browser berpindah ke section yang sesuai dan menu mobile dapat dibuka serta ditutup | Pass |
| 2 | Filter katalog menu | Positif | Buka section Menu, pilih tiap kategori filter | `Semua`, `Signature Coffee`, `Non-Coffee`, dan `Artisan Pastry` | Kartu yang ditampilkan sesuai kategori dan jumlah pilihan tersedia diperbarui | Pass |
| 3 | Filter katalog menu | Negatif | Pilih kategori ketika daftar menu tidak memiliki item yang cocok | Menekan filter yang sementara tidak mempunyai item | Aplikasi tidak menampilkan data yang salah dan tidak menyebabkan error; tampilan tetap stabil | Pass |
| 4 | Customizer minuman | Positif | Pilih base, ukuran Large, susu Oat, level gula, level es, dan satu atau lebih topping | Contoh: Uji Matcha + Large + Oat Milk + 50% + Less Ice + Cheese Foam | Preview gelas diperbarui dan total harga dihitung sebagai harga base ditambah opsi yang dipilih | Pass |
| 5 | Customizer minuman | Positif | Klik reset setelah mengubah seluruh pilihan | Tombol `Reset` | Semua pilihan kembali ke nilai awal dan preview serta harga kembali ke konfigurasi default | Pass |
| 6 | Customizer ke keranjang | Positif | Pilih racikan pada customizer lalu tambah ke keranjang | `Tambahkan ke Keranjang` pada konfigurasi valid | Racikan tersimpan sebagai item custom, rincian racikan tampil, badge keranjang bertambah, dan pesan berhasil muncul | Pass |
| 7 | Quick add menu | Positif | Tambahkan satu item menu yang belum ada lalu tambahkan item yang sama kembali | Tombol `Tambah` pada kartu menu | Item pertama bertambah sebagai satu item baru; item kedua menambah jumlah pada item yang sama dan subtotal diperbarui | Pass |
| 8 | Keranjang | Negatif | Buka keranjang dalam kondisi belum ada item | Tombol keranjang saat keranjang kosong | Empty state ditampilkan dengan pesan "Masih kosong, nih." dan tautan kembali ke katalog | Pass |
| 9 | Kontrol keranjang | Positif | Tambahkan item, ubah jumlah, kemudian hapus item | Tombol `Tambah jumlah`, `Kurangi jumlah`, dan `Hapus` | Jumlah dan subtotal berubah; quantity tidak bisa kurang dari 1; item yang dihapus hilang; empty state kembali jika semua item dihapus | Pass |
| 10 | Checkout dan ringkasan pesanan | Positif | Isi keranjang, tekan `Pesan Sekarang`, lalu periksa struk | Keranjang berisi minimal satu item | Kode pesanan, tanggal, tipe pickup, daftar item, rincian custom, dan subtotal tampil sesuai isi keranjang | Pass |
| 11 | Checkout | Negatif | Buka ringkasan pesanan lalu tutup dengan tombol atau tombol Escape | Tombol `Tutup` atau key `Escape` | Modal tertutup, aplikasi kembali normal, scroll halaman kembali aktif, dan tidak terjadi perubahan data keranjang | Pass |
| 12 | Salin rincian pesanan | Positif | Pada modal checkout, tekan `Salin rincian` | Tombol salin setelah akses clipboard tersedia | Rincian pesanan tersalin dan tombol menampilkan status `Tersalin!` sementara | Pass |
| 13 | Kirim pesanan WhatsApp | Positif | Pada modal checkout, tekan `Kirim via WhatsApp` | Tombol kirim dan koneksi internet tersedia | Link WhatsApp terbuka di tab baru dan teks pesan berisi daftar pesanan, jumlah item, subtotal, serta kode pesanan | Pass |
| 14 | Tab lokasi outlet | Positif | Buka section Lokasi dan pilih kedua cabang | `Cabang Pusat` dan `Cabang Kampus` | Detail alamat, jam buka, fasilitas, telepon, dan tautan petunjuk arah berubah sesuai cabang aktif | Pass |
| 15 | Responsivitas | Positif | Buka halaman pada ukuran layar mobile, tablet, dan desktop | Lebar viewport 360 px, 768 px, dan 1440 px | Layout tidak meluber horizontal, tombol dan navigasi dapat digunakan, serta drawer/modal tetap dapat dibaca | Pass |

## Ringkasan

- **Total test case:** 15
- **Lulus:** 15
- **Gagal:** 0
- **Kesimpulan:** Seluruh fitur utama yang diuji pada antarmuka Kopi Lekoh berjalan sesuai ekspektasi untuk skenario positif dan negatif.
