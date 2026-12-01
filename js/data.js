/* =========================================================
   DATA WEBSITE NIRMALA NARMADA
   Semua isi web diatur dari file ini. Tim cukup mengedit
   teks di sini tanpa menyentuh main.js.
   Angka bertanda null = belum ada data (tampil "menunggu data PMD").
   ========================================================= */

window.NN = {
  unit: {
    nama: "Nirmala Narmada",
    periode: "KKN-PPM UGM Periode 2",
    lokasi: "Kecamatan Narmada, Lombok Barat",
    tagline: ["Rooted Villages,", "Growing Value,", "Connected Corridor"],
    lead: "Dari sawah Keru hingga gerbang Mataram di Mekarsari, kami belajar dari yang sudah tumbuh, lalu merancang langkah kecil yang bisa dirawat warga setelah KKN selesai.",
    email: "", // isi surel resmi tim, contoh: "namatim@gmail.com"
    // Handle di bawah masih contoh. Ganti dengan akun resmi tim sebelum tayang.
    sosmed: [
      { nama: "Instagram", handle: "@nirmalanarmada", url: "https://instagram.com/nirmalanarmada" },
      { nama: "TikTok", handle: "@nirmalanarmada", url: "https://tiktok.com/@nirmalanarmada" },
      { nama: "YouTube", handle: "@nirmalanarmada", url: "https://youtube.com/@nirmalanarmada" }
    ]
  },

  angka: [
    { n: 2, label: "desa lokasi", ket: "Keru dan Mekarsari di Kecamatan Narmada." },
    { n: 4, label: "klaster keilmuan", ket: "Saintek, Soshum, Agro, dan Medika bekerja lintas disiplin." },
    { n: 30, label: "mahasiswa", ket: "Tinggal dan bekerja bersama warga." },
    { n: 50, label: "hari di lapangan", ket: "Juni sampai Agustus 2027." }
  ],

  pilar: [
    { en: "Rooted Villages", id: "Akar Desa", teks: "Sawah, kebun aren, dan kehidupan warga Sasak menjadi titik berangkat setiap program, bukan sekadar latar." },
    { en: "Growing Value", id: "Nilai Tambah", teks: "Hasil tani dan olahan rumah tangga diberi nilai lebih lewat pengolahan, kemasan, dan pencatatan usaha yang rapi." },
    { en: "Connected Corridor", id: "Koridor Terhubung", teks: "Letak Narmada di antara Mataram dan Lombok Tengah dimanfaatkan untuk membuka pasar, wisata, dan layanan digital desa." }
  ],

  // Titik desa bersifat indikatif. Ganti dengan koordinat kantor desa dari Google Maps.
  desa: [
    {
      id: "keru",
      nama: "Keru",
      tagline: "Hamparan sawah dan pohon aren di timur Narmada",
      ringkas: "Desa pemekaran Sedau yang berbatasan dengan Lombok Tengah. Warganya sebagian besar suku Sasak dan bertani, dengan potensi aren, jamur, dan pasar tradisional.",
      koordinat: [-8.586, 116.262],
      statistik: { luas: null, dusun: 7, penduduk: null },
      gambaran: "Keru adalah desa hasil pemekaran Desa Sedau pada 1999 dan disahkan pada 2000. Wilayahnya berada di sisi timur Kecamatan Narmada dan berbatasan langsung dengan Kecamatan Pringgarata, Lombok Tengah, sementara di sebelah barat berbatasan dengan Desa Golong.",
      potensi: [
        { judul: "Sawah dan pertanian", teks: "Sebagian besar lahan dipakai untuk pertanian dan warganya bertani. Hamparan sawah menjadi wajah utama desa." },
        { judul: "Aren dan nira", teks: "Pohon aren banyak tumbuh di Keru, tetapi niranya belum diolah maksimal. Peluangnya ada pada gula aren, nata de pinnata, dan olahan lain." },
        { judul: "Jamur tiram dan merang", teks: "Budidaya jamur sudah berjalan. Tantangannya ada pada branding dan pemasaran digital." },
        { judul: "Pasar tradisional", teks: "Pasar desa menjadi simpul jual beli hasil tani dan olahan warga." }
      ],
      kebutuhan: ["Pengolahan dan kemasan produk aren dan jamur", "Pemasaran digital dan label produk", "Kesehatan keluarga dan pemanfaatan tanaman obat"],
      program: ["kalkulator-hpp", "jamur-digital", "toga-keluarga"],
      maps: "https://www.google.com/maps/search/Desa+Keru+Narmada+Lombok+Barat"
    },
    {
      id: "mekarsari",
      nama: "Mekarsari",
      tagline: "Desa wisata di gerbang Kota Mataram",
      ringkas: "Desa di ujung barat Narmada yang berbatasan dengan Kota Mataram. Sudah ditetapkan sebagai desa wisata, dengan warga petani dan peternak.",
      koordinat: [-8.6025, 116.152],
      statistik: { luas: "±97 ha", dusun: null, penduduk: null },
      gambaran: "Mekarsari terletak di ujung barat Kecamatan Narmada dan berbatasan langsung dengan Kelurahan Kertais, Kota Mataram. Posisi ini menjadikannya pintu masuk koridor Mataram–Narmada.",
      potensi: [
        { judul: "Desa wisata", teks: "Mekarsari termasuk desa wisata yang ditetapkan Pemerintah Kabupaten Lombok Barat. Taman Wisata Desa Mekarsari dibuka sejak pertengahan 2020 dan dikelola BUMDes." },
        { judul: "Pertanian dan peternakan", teks: "Banyak warga bekerja sebagai petani dan peternak, dengan lingkungan yang masih sejuk dan hijau." },
        { judul: "Olahan rumah tangga", teks: "Warga pernah mengembangkan kerupuk beras dan keripik pisang berbagai rasa." }
      ],
      kebutuhan: ["Pengelolaan dan promosi desa wisata", "Pemasaran digital produk olahan", "Pencatatan keuangan BUMDes dan usaha warga"],
      program: ["paket-wisata", "kalkulator-hpp", "keuangan-bumdes"],
      maps: "https://www.google.com/maps/search/Desa+Mekarsari+Narmada+Lombok+Barat"
    }
  ],

  // Titik bantu di peta (bukan lokasi KKN)
  penanda: [
    { nama: "Kota Mataram", koordinat: [-8.5833, 116.1167] },
    { nama: "Narmada", koordinat: [-8.5935, 116.2045] }
  ],

  // CONTOH program. Ganti dengan proker final per klaster.
  // status: direncanakan | pengembangan | prototipe | diuji | diterapkan
  program: [
    {
      id: "kalkulator-hpp", nama: "Hitung Harga Pokok Produk Desa", klaster: ["Soshum", "Agro"], status: "prototipe", alat: "hitung",
      ringkas: "Pisahkan uang usaha dan uang rumah tangga, lalu hitung harga jual yang adil.",
      masalah: "Banyak usaha olahan rumah tangga menentukan harga dengan menebak. Biaya bahan, tenaga, dan kemasan sering tidak dihitung, sehingga untung terasa ada padahal tipis.",
      pendekatan: ["Pendataan usaha olahan di kedua desa", "Pelatihan buku kas sederhana", "Kalkulator harga pokok yang bisa dipakai lewat HP", "Pendampingan penetapan harga dan kemasan"],
      luaran: ["Buku saku pencatatan usaha", "Kalkulator harga pokok", "Daftar harga yang disepakati kelompok usaha"]
    },
    {
      id: "jamur-digital", nama: "Jamur Keru Naik Kelas", klaster: ["Soshum", "Saintek"], status: "direncanakan", alat: "alur",
      ringkas: "Merek bersama, kemasan, dan toko daring untuk jamur tiram dan merang.",
      masalah: "Budidaya jamur sudah berjalan, tetapi penjualan masih bergantung pada pembeli langsung dan belum punya merek.",
      pendekatan: ["Pemetaan pembudidaya dan kapasitas panen", "Perancangan merek dan label", "Pembukaan toko daring dan katalog WhatsApp", "Pelatihan foto produk"],
      luaran: ["Identitas merek", "Katalog produk", "Akun penjualan daring yang dikelola pemuda"]
    },
    {
      id: "toga-keluarga", nama: "Apotek Hidup Keluarga", klaster: ["Medika", "Agro"], status: "direncanakan", alat: "kuis",
      ringkas: "Tanaman obat keluarga dan pemantauan tekanan darah di rumah.",
      masalah: "Penyakit seperti hipertensi dan diabetes masih banyak ditemui, sementara pemeriksaan rutin belum menjadi kebiasaan.",
      pendekatan: ["Skrining sederhana bersama kader posyandu", "Penanaman TOGA di pekarangan", "Kartu pantau tekanan darah keluarga"],
      luaran: ["Kebun TOGA percontohan", "Kartu pantau keluarga", "Kader pendamping"]
    },
    {
      id: "paket-wisata", nama: "Satu Hari di Mekarsari", klaster: ["Soshum"], status: "direncanakan", alat: "alur",
      ringkas: "Paket kunjungan yang merangkai taman wisata, kebun, dan kuliner warga.",
      masalah: "Pengunjung datang ke taman wisata lalu pulang. Kebun, ternak, dan olahan warga belum menjadi bagian dari perjalanan.",
      pendekatan: ["Pemetaan titik wisata dan pelaku usaha", "Penyusunan rute dan harga paket", "Pelatihan pemandu muda", "Promosi lewat media sosial desa"],
      luaran: ["Peta wisata desa", "Paket kunjungan", "Kelompok pemandu"]
    },
    {
      id: "keuangan-bumdes", nama: "Laporan BUMDes yang Rapi", klaster: ["Soshum"], status: "direncanakan", alat: "hitung",
      ringkas: "Format laporan keuangan sederhana yang mudah dibaca warga.",
      masalah: "Pencatatan unit usaha BUMDes belum seragam, sehingga sulit menilai unit mana yang untung.",
      pendekatan: ["Telaah pencatatan yang sudah ada", "Template laporan bulanan", "Pendampingan pengurus"],
      luaran: ["Template laporan", "Panduan singkat pengurus"]
    },
    {
      id: "peta-potensi", nama: "Peta Potensi Koridor Narmada", klaster: ["Saintek"], status: "pengembangan", alat: "peta",
      ringkas: "Peta digital usaha, wisata, dan sarana desa yang bisa diperbarui warga.",
      masalah: "Informasi usaha dan wisata desa tersebar dan sulit ditemukan oleh pembeli maupun pengunjung dari Mataram.",
      pendekatan: ["Survei titik usaha dan sarana dengan GPS", "Pembuatan peta web", "Pelatihan operator desa"],
      luaran: ["Peta web potensi desa", "Data titik usaha", "Operator desa terlatih"]
    }
  ],

  klaster: ["Saintek", "Soshum", "Agro", "Medika"],

  status: {
    direncanakan: "Direncanakan",
    pengembangan: "Dalam pengembangan",
    prototipe: "Prototipe tersedia",
    diuji: "Sudah diuji",
    diterapkan: "Sudah diterapkan"
  },

  // Galeri: isi `foto` dengan path gambar. Selama kosong, tampil ilustrasi.
  galeri: [
    { kat: "Alam", ket: "Sawah di kaki perbukitan Narmada.", foto: "", motif: "sawah" },
    { kat: "Pertanian", ket: "Pohon aren di kebun warga Keru.", foto: "", motif: "aren" },
    { kat: "Warga", ket: "Pasar pagi di desa.", foto: "", motif: "pasar" },
    { kat: "Alam", ket: "Rinjani terlihat dari arah barat.", foto: "", motif: "gunung" },
    { kat: "Budaya", ket: "Motif tenun Sasak.", foto: "", motif: "tenun" },
    { kat: "Pertanian", ket: "Panen jamur tiram.", foto: "", motif: "jamur" },
    { kat: "Warga", ket: "Taman Wisata Desa Mekarsari.", foto: "", motif: "taman" },
    { kat: "Budaya", ket: "Bale tradisional Sasak.", foto: "", motif: "bale" }
  ],

  prinsip: [
    { judul: "Mendengar dulu", teks: "Setiap rancangan dibahas bersama pemerintah desa, kader, pemuda, dan kelompok tani sebelum dijalankan." },
    { judul: "Mulai dari yang ada", teks: "Sawah, aren, jamur, dan desa wisata menjadi titik awal, bukan proyek baru dari nol." },
    { judul: "Terukur", teks: "Setiap program punya target yang bisa diperiksa di akhir KKN." },
    { judul: "Bisa dirawat", teks: "Program ditinggalkan bersama panduan, SOP, atau kader penerus." }
  ],

  // Isi dengan anggota tim. foto boleh kosong.
  tim: [
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Saintek", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Soshum", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Agro", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Medika", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Saintek", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Soshum", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Agro", foto: "" },
    { nama: "Nama Anggota", prodi: "Program Studi", klaster: "Medika", foto: "" }
  ]
};
