# Latihan 7 — Panel Admin CRUD & Autentikasi Laravel Sanctum

Studi Kasus: **Website Portofolio Mahasiswa**

## Identitas Mahasiswa
- **Nama:** Alfian Eka Cahyo
- **NIM/NPM:** 24312006
- **Kelas:** IF24Cx
- **Branch:** `Lat-7_AdminCRUD`

## Teknologi yang Digunakan
- **PHP:** `8.2.30`
- **Laravel:** `12.78.0`
- **Autentikasi:** Laravel Sanctum (Bearer Token)
- **Database:** MySQL (via XAMPP) — `portofolio_web`
- **Frontend:** Tailwind CSS, Vanilla JS (ES6+ Fetch API), & Chart.js

## Fitur Utama yang Diimplementasikan
1. **Autentikasi API (Laravel Sanctum):** Login admin (`POST /api/login`) yang menghasilkan token `Bearer` dan disimpan di `localStorage`, dilengkapi `GET /api/me` dan `POST /api/logout`.
2. **Proteksi Rute & Keamanan:** Seluruh endpoint admin dilindungi middleware `auth:sanctum`, serta endpoint login diproteksi `throttle:5,1` (maksimal 5 percobaan per menit).
3. **Statistik & Visualisasi:** Kartu ringkasan (`COUNT(*)`) dan grafik distribusi proyek *Featured vs Regular* menggunakan SQL `GROUP BY` dan Chart.js.
4. **Admin CRUD Proyek:** Operasi Create, Read (ber-pagination), Update, dan Delete proyek secara asinkron tanpa reload halaman, dilengkapi modal form, modal konfirmasi hapus, dan notifikasi alert.

## Akun Demo Administrator
- **URL Login:** `/admin/login`
- **Email:** `admin@demo.com`
- **Password:** `password123`

## Cara Menjalankan Proyek (Untuk Penguji)
```powershell
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

## Bukti Pengujian Latihan 7

### 1. Login & Token Sanctum di Local Storage
![Login & Token Sanctum](docs/login-token.png)

### 2. Dashboard Admin & Statistik Grafik
![Dashboard Admin](docs/dashboard-admin.png)

### 3. Notifikasi Berhasil Hapus Proyek
![Hapus Proyek](docs/hapus-proyek.png)