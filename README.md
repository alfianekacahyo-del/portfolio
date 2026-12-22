# Alfian Eka Cahyo — Portfolio (Vite + Tailwind CSS)

Portofolio responsif dengan tema dark navy dan aksen hijau neon. Struktur kode dipisah menjadi beberapa komponen agar mudah dirawat dan dikembangkan.

## Persyaratan
- Node.js versi 18 atau lebih baru (disarankan versi LTS)
- npm
- Koneksi internet saat instalasi dependency dan untuk memuat gambar/font eksternal

## Menjalankan di komputer
1. Ekstrak ZIP ini.
2. Buka folder proyek di VS Code.
3. Buka terminal di folder yang berisi `package.json`.
4. Jalankan:

   ```bash
   npm install
   npm run dev
   ```

5. Buka URL yang ditampilkan Vite, umumnya `http://localhost:5173`.

## Membuat build produksi

```bash
npm run build
npm run preview
```

Hasil produksi dibuat di folder `dist/`.

## Struktur folder

```text
portfolio-tailwind/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.js
    ├── style.css
    ├── data/
    │   └── projects.js
    ├── components/
    │   ├── sidebar.js
    │   ├── hero.js
    │   ├── about.js
    │   ├── projects.js
    │   ├── skills.js
    │   ├── education.js
    │   ├── contact.js
    │   └── footer.js
    └── utils/
        ├── navigation.js
        └── contact-form.js
```

## Mengedit konten
- Daftar proyek dan skill: `src/data/projects.js`
- Hero: `src/components/hero.js`
- Tentang saya dan statistik: `src/components/about.js`
- Sidebar dan menu: `src/components/sidebar.js`
- Pendidikan: `src/components/education.js`
- Kontak: `src/components/contact.js` dan `src/utils/contact-form.js`
- Tema, warna, komponen CSS: `src/style.css` dan `tailwind.config.js`

## Catatan penting
- Ganti alamat email di `src/utils/contact-form.js` dengan alamat email tujuan yang benar. Form saat ini membuka aplikasi email (`mailto:`), bukan mengirim ke server atau menyimpan pesan.
- Periksa semua tautan media sosial/proyek sebelum publikasi.
- Foto dan font diambil dari URL eksternal sehingga membutuhkan koneksi internet.
- Indikator tingkat skill adalah ilustrasi visual, bukan penilaian objektif. Sesuaikan dengan kemampuan sebenarnya.
