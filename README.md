# Website Nirmala Narmada

Website unit KKN-PPM UGM Periode 2 Nirmala Narmada (Desa Keru dan Mekarsari, Kecamatan Narmada, Lombok Barat).

Situs statis: HTML, CSS, dan JavaScript biasa. Tidak perlu `npm install` atau proses build, jadi bisa langsung di-deploy ke Vercel.

## Struktur

```
index.html        kerangka halaman
css/style.css     semua gaya (palet, font, animasi, responsif)
js/data.js        SEMUA ISI WEB: teks, desa, program, galeri, tim, sosmed
js/main.js        interaksi (peta, filter, overlay, lightbox, kalkulator)
assets/img/       foto (lihat README di dalamnya)
assets/video/     video latar beranda, hero.mp4 (opsional)
vercel.json       pengaturan Vercel
```

Untuk mengganti isi, cukup edit `js/data.js`. Angka desa yang bernilai `null` tampil sebagai "menunggu data PMD".

## Coba di laptop

Buka folder ini di VS Code, lalu jalankan salah satu:

```
npx serve .
# atau
python -m http.server 8000
```

Lalu buka http://localhost:3000 (serve) atau http://localhost:8000 (python).
Jangan dibuka dengan klik dua kali file index.html, karena beberapa fitur butuh server.

## Deploy ke Vercel

Cara 1, lewat GitHub (disarankan, otomatis update tiap push):
1. Buat repo baru di GitHub, misalnya `nirmala-narmada-web`, lalu upload isi folder ini.
2. Masuk ke vercel.com dengan akun GitHub, klik **Add New → Project**, pilih repo tadi.
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan.
4. Klik **Deploy**. Alamat web akan seperti `nirmala-narmada-web.vercel.app`.

Cara 2, lewat terminal:
```
npm i -g vercel
vercel        # deploy pratinjau
vercel --prod # deploy produksi
```

## Sebelum tayang

- Ganti handle media sosial dan surel di `js/data.js` (masih contoh).
- Ganti koordinat desa dengan titik kantor desa dari Google Maps.
- Isi data luas wilayah, dusun, dan penduduk dari PMD.
- Ganti program contoh dengan proker final per klaster.
- Isi daftar tim dan foto.
- Tambahkan foto galeri (`foto: "assets/img/nama.webp"`) dan, kalau ada, `assets/video/hero.mp4`.
- Buat gambar pratinjau 1200×630 lalu aktifkan baris `og:image` di `index.html`.

## Catatan teknis

- Peta memakai Leaflet 1.9.4 dengan basemap CARTO Voyager (gratis, wajib mencantumkan atribusi, sudah terpasang).
- Font: Fraunces (judul) dan Plus Jakarta Sans (isi) dari Google Fonts.
- Profil desa dan detail program memakai URL `?desa=keru` dan `?program=kalkulator-hpp`, jadi bisa dibagikan langsung.
- Animasi otomatis mati untuk pengguna yang mengaktifkan "kurangi gerak" di perangkatnya.
