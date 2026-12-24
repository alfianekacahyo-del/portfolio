# Latihan 6 — Integrasi Frontend & Backend dengan Asynchronous Fetch API

Studi Kasus: **Website Portofolio Mahasiswa**

## Identitas Mahasiswa
- **Nama:** Alfian Eka Cahyo
- **NIM/NPM:** 24312006
- **Kelas:** IF24Cx
- **Branch:** `Lat-6_FetchIntegrasi`

## Teknologi yang Digunakan
- **PHP:** `8.2.30`
- **Laravel:** `12.78.0`
- **Database:** MySQL (via XAMPP) — `portofolio_web`
- **Frontend:** Tailwind CSS, Vanilla JS (ES6+ Fetch API), & Chart.js
- **API Eksternal:** GitHub REST API (`https://api.github.com/users/alfianekacahyo-del`)

## Fitur Utama yang Diimplementasikan
1. **Dynamic Rendering (GET):** Menampilkan daftar *Skills*, *Projects*, dan *Certificates* dari database secara asinkron tanpa reload halaman.
2. **Loading Skeleton:** Animasi *shimmer* (`animate-pulse`) saat data sedang dimuat dari server.
3. **Debounced Live Search:** Pencarian proyek instan di sisi klien dengan jeda *debounce* 350ms.
4. **Contact Form (POST):** Pengiriman pesan ke `POST /api/portfolio/messages` dengan *loading spinner*, penanganan error validasi **422** secara *inline*, proteksi *rate limiting* (**429**), dan toast notifikasi sukses **201**.
5. **Integrasi Eksternal & Visualisasi:** Widget statistik profil GitHub dan *Doughnut Chart* sebaran keahlian dengan Chart.js.

## Cara Menjalankan Proyek (Untuk Penguji)
```powershell
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve