# AI Rules untuk Proyek AlatLacak

Dokumen ini menjelaskan aturan penggunaan AI dalam pengembangan, penulisan konten, dan pemeliharaan proyek `AlatLacak`.

## 1. Ruang Lingkup
- AI digunakan hanya untuk mendukung produktivitas pengembangan, seperti pembuatan kode, dokumentasi, atau otomasi tugas ringan.
- AI tidak digunakan untuk menggantikan review manusia pada fitur utama, logika bisnis, keamanan, atau kualitas konten akhir.

## 2. Prinsip Umum
- Selalu validasi hasil AI dengan pengetahuan domain dan review manual.
- Jangan langsung menerima kode AI tanpa memastikan kompatibilitas dengan `Next.js 15`, `TypeScript`, `Tailwind CSS 4`, dan struktur proyek.
- Jangan gunakan AI untuk memasukkan data sensitif, API key, atau credential ke dalam repositori.

## 3. AI untuk Kode dan Arsitektur
- Pakai AI sebagai asisten untuk:
  - Menulis snippet fungsi kecil.
  - Menyederhanakan logika yang sudah ada.
  - Menyarankan refactor yang sesuai dengan gaya proyek.
- Pastikan:
  - Semua perubahan diuji secara manual atau lewat tes unit bila tersedia.
  - Tidak ada perubahan yang merusak mekanisme routing `app/`, MDX, atau asset publik.
  - Semua linting dan build masih berjalan setelah perbaikan.

## 4. AI untuk Konten dan MDX
- AI dapat membantu membuat struktur atau draft konten artikel, tetapi:
  - Konten akhir harus ditinjau dan disesuaikan secara manual.
  - Pastikan informasi yang ditampilkan valid dan tidak menyesatkan.
  - Hindari penggunaan AI untuk menghasilkan data pribadi atau informasi pengguna.

## 5. AI untuk Dokumentasi
- AI bisa digunakan untuk:
  - Menyusun README, instruksi, atau dokumentasi internal.
  - Merangkum fitur dan struktur proyek.
- Dokumentasi yang dibuat AI harus diperiksa oleh contributor sebelum di-commit.

## 6. Keamanan dan Privasi
- AI tidak boleh digunakan untuk menyimpan, mengolah, atau menyebarkan informasi pribadi pengguna.
- Jangan mengirimkan informasi rahasia proyek ke layanan AI publik tanpa izin.
- Jika AI menyarankan dependensi baru, tinjau lisensi dan keamanan terlebih dahulu.

## 7. Praktik Commit dan Review
- Tambahkan komentar commit yang jelas jika perubahan dibuat dengan bantuan AI.
- Cantumkan catatan bahwa AI dipakai hanya untuk referensi atau draft bila relevan.
- Lakukan review kode biasa oleh developer tim sebelum merge.

## 8. Batasan AI
- AI tidak boleh mengubah tujuan aplikasi: `AlatLacak` adalah landing page dan blog dengan informasi digital, daftar tools, dan article content.
- AI tidak boleh menambahkan fitur kompleks baru tanpa persetujuan developer.
- AI tidak boleh menggantikan achievability check atau user experience testing.

## 9. Contoh Rules Singkat
- `YES`: Minta bantuan membuat komponen UI sederhana atau dokumentasi fitur.
- `NO`: Meminta AI menulis seluruh modul backend tanpa review atau menambahkan API key ke kode.

---

Dokumen ini dapat diperbarui seiring proyek berkembang.
