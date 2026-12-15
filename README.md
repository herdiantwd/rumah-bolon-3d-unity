# Rumah Bolon — Kelompok 2

Proyek visualisasi Rumah Bolon dalam bentuk aplikasi 3D berbasis Unity WebGL untuk mata kuliah Grafika Komputer.

## Cara Menjalankan

### Melalui Vercel

Buka [**rumah-bolon-3d-unity-50fsgispr-herdian.vercel.app**](https://rumah-bolon-3d-unity-50fsgispr-herdian.vercel.app) melalui browser, lalu tunggu hingga proses pemuatan selesai.

### Secara Lokal

Pastikan Node.js dan npm sudah terpasang, kemudian jalankan:

```bash
git clone https://github.com/herdiantwd/rumah-bolon-3d-unity.git
cd rumah-bolon-3d-unity
npm run dev
```

Buka **http://localhost:3000** melalui browser. Pada Windows PowerShell, gunakan `npm.cmd run dev` jika `npm` diblokir oleh kebijakan eksekusi skrip.

Proyek tidak memerlukan instalasi dependensi tambahan atau proses build untuk dijalankan dari hasil clone. Berkas siap pakai sudah tersedia di direktori `public/`. Jalankan melalui server lokal di atas; membuka `index.html` secara langsung tidak akan memuat aplikasi Unity dengan benar.

## Spesifikasi Proyek

| Komponen | Spesifikasi |
| --- | --- |
| Nama proyek | Rumah Bolon |
| Kelompok | Kelompok 2 |
| Jenis aplikasi | Visualisasi 3D berbasis web |
| Engine | Unity, dengan target WebGL |
| Teknologi halaman | HTML, CSS, dan JavaScript tanpa framework tambahan |
| Runtime server lokal | Node.js, menggunakan modul bawaan tanpa dependensi tambahan |
| Hosting | Vercel, dengan direktori keluaran `public/` |
| Format build | WebAssembly (`.wasm`), JavaScript, dan data Unity (`.data`) |
| Optimasi aset | Kompresi gzip dan pemisahan data menjadi tiga bagian berukuran di bawah 100 MB per berkas |
| Ukuran build terkompresi | Sekitar 175 MB |
| Fitur halaman | Indikator pemuatan, tombol layar penuh, dan watermark Kelompok 2 |
| Kebutuhan browser | Browser yang mendukung WebGL dan WebAssembly |

### Memperbarui Build Unity

Letakkan hasil ekspor Unity terbaru di direktori `Build/` dengan nama dasar `rumah-bolon-export`, lalu jalankan:

```bash
npm run build
```

Skrip akan mengompresi aset, memperbarui manifest, dan menyalin hasilnya ke `public/Build/`. Jika tersedia, direktori `StreamingAssets/` juga akan disalin ke `public/`. Build asli tidak disertakan dalam repositori; simpan hasil ekspor Unity secara lokal untuk melakukan pembaruan berikutnya.
