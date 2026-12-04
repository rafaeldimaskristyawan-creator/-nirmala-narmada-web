# Website Nirmala Narmada (versi 3)

Website tim KKN-PPM UGM Periode II 2027 Nirmala Narmada, Desa Keru dan Desa Mekarsari, Kecamatan Narmada, Lombok Barat.

Situs statis (HTML, CSS, JavaScript biasa). Tidak perlu install atau build, langsung jalan di Vercel.

## Isi folder

```
index.html            kerangka halaman
css/style.css         tampilan (warna, font, animasi, versi HP)
js/data.js            SEMUA ISI WEB: angka desa, rantai nilai, program, festival, anggota, kontak
js/main.js            interaksi (filter program, laci detail, hitung mundur, menu HP)
assets/img/           logo kupu-kupu, motif songket, ikon, gambar pratinjau link (og.jpg)
vercel.json           pengaturan Vercel
```

## Yang paling sering diubah (semua di js/data.js)

- **Anggota baru**: tambah satu baris di bagian `tim`. Kolom `drive` diisi ID foto di Google Drive (bagian setelah `/d/` pada link foto). Kosongkan kalau belum ada foto, nanti tampil inisial.
- **Target jumlah anggota**: ubah `targetAnggota` (sekarang 25). Kotak "Anggota baru menyusul" otomatis berkurang.
- **Program kerja**: masih tentatif. Ubah, tambah, atau hapus di bagian `program`.
- **Foto dan profil DPL**: isi `dpl.foto`, dan tambahkan penelitian/pengabdian di Lombok pada `dpl.pengabdian`.
- **Kemitraan**: paket, alokasi dana, dan benefit ada di bagian `mitra`.
- **Program unggulan per klaster**: program bertanda `unggulan: true` tampil sebagai kartu besar (3 per klaster), sisanya tampil sebagai tombol kecil.
- **Titik desa di peta**: ubah `koordinat` pada bagian `desa` dengan titik kantor desa dari Google Maps.

Hati-hati saat mengedit: jangan sampai tanda kutip `"`, koma `,`, atau kurung `{ }` terhapus.

## Foto anggota

Foto diambil langsung dari folder Drive "Foto Diri Proper Formal". Folder itu harus tetap bisa dilihat siapa saja yang punya link. Kalau suatu saat foto tidak muncul, cek pengaturan berbagi folder tersebut.

Alternatif yang lebih stabil: kecilkan foto (lebar 600 px, format .webp), upload ke `assets/img/tim/`, lalu isi kolom `foto: "assets/img/tim/nama.webp"`.

## Upload ke GitHub (penting)

Saat upload lewat GitHub, seret **folder** `css`, `js`, dan `assets`, bukan hanya file di dalamnya. Sebelum Commit, pastikan daftar file tertulis `css/style.css`, `js/main.js`, `js/data.js`, `assets/img/...`.

## Coba di laptop

```
npx serve .
```
lalu buka http://localhost:3000.

## Catatan v4
- Logo header/footer memakai gambar resmi: `assets/img/logo-navy.png` (atas) dan `logo-light.png` (bawah).
- Tema, misi, penjelasan KKN-PPM, angka kecamatan, Humas, narahubung sponsor, dan link proposal ada di `js/data.js` bagian `unit`.
- Ganti file proposal: ubah ID Drive di `unit.proposal.lihat` dan `unit.proposal.unduh`.

## Catatan v5
- Klik kartu program → halaman program sendiri (alamat `/?program=kode`, bisa dibagikan). Isinya: Masalah, Pendekatan, Coba sendiri, Dampak, Status, Pelaksanaan, Desa terkait, Sumber.
- Target, indikator, dan cara monitoring tiap program ada di `window.NN.detail` (paling bawah `js/data.js`).
- Demo "Coba sendiri" diatur di `js/program.js` bagian `DEMOS` (kunci = kode program). Program tanpa demo otomatis menampilkan alur kegiatan.
- Foto, ilustrasi, lambang paket diambil dari Figma tim: `assets/img/fig/`. Ikon SDGs: `assets/img/sdg/`.
- Paket sponsor mengikuti proposal final (Diamond Rp84.000.000+).

## Catatan v6
- Semua 30 program punya prototipe interaktif di halaman programnya (`js/program.js`, objek `DEMOS`).
- Animasi tambahan ada di `js/motion.js` (muncul saat digulir, angka berjalan, ornamen melayang, kartu miring, pita SDGs).
- Proposal dikompres jadi 12 MB dan disimpan di `assets/proposal-nirmala-narmada-2027.pdf`, jadi tombol unduh langsung mengunduh. Ganti file itu kalau proposal diperbarui (nama file sama).

## Catatan v7
- Situs hanya menampilkan 2 program per klaster (8 program). Daftar lengkap 30 program TIDAK ada di situs; arsipnya disimpan terpisah (di luar folder situs).
- Indikator dan cara monitoring tidak ditampilkan lagi. Gambar halaman proposal per klaster dihapus dari situs.
- Ganti program yang tampil: tambah atau hapus entri di `program` pada `js/data.js`, lalu sesuaikan `DEMOS` di `js/program.js`.

## Catatan v9
- DPL: ringkasan pengabdian di Lombok (hanya garis besar, tanpa anggaran/rincian) di `dpl.pengabdian` pada `js/data.js`.
- Interaksi tambahan di `js/fun.js`: gelembung angka di beranda, pop-up "Tahukah kamu?" (isi di array `facts`), konfeti saat lambang diklik dan paket dipilih, stiker per bagian, riak tombol, kilau kursor.

## Catatan v10
- Foto anggota latar putih ada di `assets/img/tim/` (dipakai lewat kolom `foto` di `js/data.js`). Akna dan Dinda masih memakai foto Drive.
- Kartu Alur 7 minggu punya ilustrasi bergerak (SVG + CSS) di `phaseArt` pada `js/main.js`.
- Musik gamelan & bunyi klik: `js/sound.js`. Musik dibuat langsung di browser, tanpa file lagu. Tombol bulat di kiri bawah: putar/hentikan musik, ikon lonceng untuk mematikan bunyi klik.
