# Latihan 4a — Setup Laravel & Konfigurasi Database MySQL

Studi Kasus: **Website Portofolio Mahasiswa**

## Identitas Mahasiswa
- **Nama:** Alfian Eka Cahyo
- **NIM/NPM:** 24312006
- **Kelas:** IF24Cx
- **Branch:** `Lat-4a_SetupLaravel`

## Bukti Tampilan Halaman Welcome & Koneksi Database
![Screenshot Halaman Welcome Laravel](screenshot-welcome.png)

## Versi Teknologi & Alasan Pemilihan
- **PHP `8.2.30`:** Dipilih karena stabil, didukung penuh oleh XAMPP yang terpasang, dan kompatibel dengan seluruh package Laravel.
- **Laravel `12.78.0`:** Dipilih sebagai versi modern dengan struktur folder yang ramping (`app/` lebih bersih) dan konfigurasi yang ringkas.
- **Database:** MySQL (via XAMPP) dengan nama database aktif `portofolio_web`.

## Struktur Folder Penting Laravel
1. **`app/`** — Menyimpan inti logika aplikasi, termasuk folder `Models/` (representasi tabel database) dan `Http/Controllers/` (pengatur logika request).
2. **`bootstrap/`** — Pusat inisialisasi (*bootstrapping*) aplikasi, termasuk konfigurasi routing, middleware, dan exception handling di `bootstrap/app.php`.
3. **`config/`** — Menyimpan seluruh file konfigurasi aplikasi (database, session, mail, cache, dll.).
4. **`database/`** — Berisi folder `migrations/` (skema tabel), `seeders/` (data awal), dan `factories/` (data dummy).
5. **`resources/views/`** — Tempat menyimpan file template tampilan Blade (seperti `welcome.blade.php`).
6. **`routes/`** — Tempat mendefinisikan rute URL aplikasi (`web.php` untuk halaman web).

## Perintah Artisan yang Digunakan
1. **`php artisan serve`** — Menjalankan server pengembangan lokal di `http://127.0.0.1:8000`.
2. **`php artisan migrate`** — Menjalankan file migrasi untuk membuat tabel di database MySQL.
3. **`php artisan migrate:status`** — Memeriksa status migrasi yang sudah dijalankan (`Ran`) atau belum (`Pending`).
4. **`php artisan config:clear`** — Membersihkan cache konfigurasi agar perubahan di file `.env` langsung terbaca.
5. **`php artisan route:list`** — Menampilkan daftar seluruh route yang terdaftar di aplikasi.
6. **`php artisan tinker`** — Masuk ke shell interaktif PHP/Laravel untuk menguji koneksi database atau kode secara cepat.