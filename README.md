# Website resmi NUSANTARA

Dua halaman statis: daftar tautan (`index.html`) dan profil komunitas (`tentang/index.html`). Dibuat dengan HTML, CSS, dan JavaScript murni. Tidak ada instalasi, proses build, atau layanan luar.

## Menjalankan di komputer

Cara tercepat: klik dua kali `index.html`. Untuk pratinjau yang sama dengan kondisi di internet, buka folder ini di terminal lalu jalankan:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000`. Di VS Code, ekstensi Live Server juga bisa dipakai.

## Mengisi URL

Semua tautan luar ada di `js/config.js`. Isi sekali, semua tombol yang memakai tautan itu ikut berubah.

```js
window.NUSANTARA_LINKS = {
  sandekala: "https://www.roblox.com/games/...",
  discord: "https://discord.gg/...",
  robloxCommunity: "https://www.roblox.com/communities/...",
  tiktok: "https://www.tiktok.com/@...",
  podcastRoblox: "https://www.roblox.com/games/..."
};
```

Alamat harus lengkap dan diawali `https://`. Tautan yang kosong atau tidak valid menampilkan pesan "belum tersedia" saat ditekan.

## Mengganti gambar

Timpa berkas dengan nama dan rasio yang sama. Kalau ukurannya berubah, sesuaikan juga `width` dan `height` di HTML.

| Berkas | Dipakai di | Ukuran |
| --- | --- | --- |
| `assets/brand/logo-gunungan-n-614.webp` | Logo besar halaman tautan | 614 × 1020, transparan |
| `assets/brand/logo-gunungan-n-160.webp` | Navbar, footer, tombol Tentang | 160 × 266, transparan |
| `assets/brand/logo-gunungan-n-master.png` | Arsip master, tidak dimuat situs | 1254 × 1254 |
| `assets/illustrations/panorama-hp-1048.webp`, `-1572.webp` | Panorama halaman tautan | 1048 × 660, 1572 × 990 |
| `assets/illustrations/panorama-2048.webp`, `-3072.webp` | Panorama halaman profil | 2048 × 572, 3072 × 858 |
| `assets/illustrations/kabut.svg` | Lapisan kabut yang bergerak | vektor |
| `assets/illustrations/podcast.webp`, `diskusi.webp` | Kartu Ruang komunitas | tinggi 365, transparan |
| `assets/illustrations/sandekala.webp`, `pasar-setan-lawu.webp` | Antologi game | rasio sekitar 2.25 : 1 |

## Menambah game

1. Simpan ilustrasi baru di `assets/illustrations/`, rasio sekitar 2.25 : 1.
2. Di `tentang/index.html`, cari komentar `Satu <article class="game">`.
3. Salin satu blok `<article class="game">…</article>` dan tempel setelah blok terakhir.
4. Ganti gambar, teks `alt`, nomor, judul, dan deskripsi.
5. Untuk tombol main, tambahkan kunci baru di `js/config.js` (misalnya `judulBaru: "https://..."`), pakai `data-link="judulBaru"` di tautannya, dan daftarkan namanya di `LABELS` pada `js/main.js`.
6. Untuk game yang belum rilis, hapus tautannya dan pakai `<span class="game__status">COMING SOON</span>` di judul.

Tata letak menyesuaikan sendiri, tidak perlu mengubah CSS.

## Mengunggah ke GitHub Pages

1. Unggah seluruh isi folder ini ke akar repositori. `index.html` harus berada di akar, bukan di dalam subfolder. Sertakan juga `.nojekyll`.
2. Buka **Settings → Pages**.
3. Pada **Source**, pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`. Simpan.
4. Tunggu beberapa menit. Situs tersedia di `https://<akun>.github.io/<repositori>/`.

Semua jalur bersifat relatif, jadi situs berjalan di subfolder maupun domain sendiri.

## Struktur

```text
index.html              Halaman daftar tautan
tentang/index.html      Halaman profil
css/base.css            Font, warna, fokus, pesan status
css/links.css           Tata letak halaman tautan
css/profile.css         Tata letak halaman profil
js/config.js            Semua URL luar
js/main.js              Tautan, menu HP, navigasi aktif, jeda kabut
assets/                 Logo, ilustrasi, ikon, font
```

## Font dan lisensi

Chakra Petch 700, Inter 400–700 (dipangkas ke huruf Latin), dan IBM Plex Mono 400 dan 500. Semuanya berlisensi SIL Open Font License 1.1, salinannya ada di `OFL.txt` pada tiap folder font. Bentuk ikon Discord, Roblox, dan TikTok berasal dari Simple Icons (CC0). Merek dan logonya milik perusahaan masing-masing.
