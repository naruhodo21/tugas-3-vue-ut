# SITTA — Sistem Pemesanan Bahan Ajar UT

Aplikasi web berbasis Vue.js untuk pemesanan dan distribusi bahan ajar Universitas Terbuka (SITTA).

## Fitur

- **Stok Bahan Ajar** — Lihat dan filter stok bahan ajar per UPBJJ
- **Pemesanan Baru** — Form pemesanan bahan ajar
- **Tracking DO** — Lacak status delivery order

## Demo / Rekaman

<video src="Recording.mp4" controls width="100%">
  Browser Anda tidak mendukung tag video. Unduh file <a href="Recording.mp4">Recording.mp4</a>.
</video>

## Struktur Proyek

```
tugas-3/
├── index.html
├── assets/css/style.css
├── data/dataBahanAjar.json
├── js/
│   ├── app.js
│   ├── filters.js
│   ├── components/
│   └── services/api.js
└── templates/
```

## Menjalankan

Buka `index.html` di browser (disarankan menggunakan live server agar fetch JSON berjalan).
