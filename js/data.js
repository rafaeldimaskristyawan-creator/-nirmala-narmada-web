/* =============================================================
   ISI WEBSITE NIRMALA NARMADA
   Semua teks, angka, program, dan anggota diatur dari file ini.
   Sumber angka desa: Bapperida Kab. Lombok Barat (2026), diolah
   dari Profil Desa 2025 (lihat proposal tim).
   ============================================================= */

/* Foto anggota diambil dari folder Drive "Foto Diri Proper Formal".
   Folder harus tetap "siapa saja yang memiliki link dapat melihat".
   Cara menambah foto: salin ID file Drive (bagian setelah /d/ di link)
   lalu isi kolom `drive` di daftar tim. Atau taruh file di
   assets/img/tim/ dan isi kolom `foto` dengan path-nya. */
const drive = id => id ? `https://lh3.googleusercontent.com/d/${id}=w600` : "";

window.NN = {
  unit: {
    nama: "Nirmala Narmada",
    periode: "KKN-PPM UGM Periode II 2027",
    tanggal: "19 Juni – 7 Agustus 2027",
    mulai: "2027-06-19T07:00:00+08:00",
    festival: "2027-07-31T07:00:00+08:00",
    lokasi: "Kecamatan Narmada, Kabupaten Lombok Barat, NTB",
    email: "kknugm.nirmalanarmada@gmail.com",
    instagram: { handle: "@nirmala.narmada", url: "https://www.instagram.com/nirmala.narmada/" },
    tiktok: { handle: "@nirmala.narmada", url: "https://www.tiktok.com/@nirmala.narmada" },
    humas: { nama: "Stefy", telp: "+62 813-2993-7189", wa: "https://wa.me/6281329937189" },
    sponsor: { nama: "Shallom Gracia Natali Anantya", peran: "Divisi Sponsorship", email: "shallomgracianatalianantya@mail.ugm.ac.id", telp: "+62 858-6055-0566", wa: "https://wa.me/6285860550566" },
    proposal: {
      judul: "Proposal Sponsorship Nirmala Narmada 2027",
      lihat: "https://drive.google.com/file/d/1YWB4Kv33kVoV90DTqS7Biv-Q3MYEpLkK/view",
      unduh: "assets/proposal-nirmala-narmada-2027.pdf",
      ukuran: "PDF · 12 MB · 41 halaman"
    },
    kecamatan: [
      ["10–11 km", "di timur Kota Mataram"],
      ["112,77 km²", "luas Kecamatan Narmada"],
      ["21 desa", "dalam satu kecamatan"],
      ["110.426 jiwa", "penduduk (Lombok Barat Dalam Angka 2026)"]
    ],
    kknppm: "KKN-PPM (Kuliah Kerja Nyata – Pembelajaran Pemberdayaan Masyarakat) adalah mata kuliah wajib Universitas Gadjah Mada. Mahasiswa dari berbagai fakultas tinggal bersama warga selama sekitar 50 hari, belajar dari desa, dan menjalankan program yang dirancang bersama pemerintah daerah serta masyarakat.",
    misi: [
      "Mengoptimalkan potensi lokal lewat agribisnis padi, kelapa, dan ternak kecil.",
      "Memperkuat UMKM pangan: mutu, izin PIRT dan halal, kemasan, dan pemasaran digital.",
      "Meningkatkan kualitas SDM lewat keaksaraan, literasi keuangan dan digital, serta keterampilan kerja.",
      "Mendukung keluarga sehat lewat gizi seimbang pangan lokal, posyandu, dan PHBS.",
      "Menguatkan kelembagaan desa dan memastikan program berlanjut setelah KKN."
    ],
    tema: "Penguatan Ekonomi Desa Peri-Urban Berbasis Rantai Nilai Agribisnis dan Industri Pangan Rumah Tangga yang Inklusif dan Berkelanjutan di Koridor Mataram–Narmada",
    visi: "Mendorong penguatan ekonomi Desa Keru dan Desa Mekarsari melalui rantai nilai agribisnis dan industri pangan rumah tangga yang terhubung, didukung sumber daya manusia yang berdaya, keluarga yang sehat, serta lingkungan dan tata kelola desa yang baik."
  },

  dpl: {
    nama: "Dr. Ir. Aji Praba Baskara, S.Pt., IPM",
    peran: "Dosen Pembimbing Lapangan",
    asal: "Fakultas Peternakan UGM · Departemen Nutrisi dan Makanan Ternak",
    foto: "https://lh3.googleusercontent.com/d/1xLx3wvURdaf4SFYHmiMHrQX5ZY7GW1aa=w600",
    bio: "Dosen Fakultas Peternakan UGM dengan keahlian nutrisi dan makanan ternak (Animal Nutrition and Feed Science). Penelitiannya berfokus pada peningkatan kualitas nutrisi, efisiensi pakan, dan pemanfaatan bahan baku lokal untuk produktivitas ternak.",
    fokus: ["Pakan alternatif", "Bahan alami sebagai imbuhan pakan", "Efisiensi nutrisi unggas", "Kemandirian pakan berbasis potensi lokal"],
    pengabdian: [
      { judul: "Swasembada pakan di Kabupaten Sleman", teks: "Memimpin program pemanfaatan limbah peternakan sebagai pupuk untuk menjamin ketersediaan hijauan pakan ternak." }
      // Tambahkan penelitian atau pengabdian di Lombok di sini, contoh:
      // { judul: "Judul penelitian di Lombok", teks: "Ringkasan satu kalimat." }
    ],
    relevansi: "Keahlian beliau sejalan dengan arah program di Narmada: penguatan peternakan, pakan dari limbah pertanian, serta integrasi pertanian dan peternakan untuk kemandirian ekonomi desa."
  },

  // Tiga simpul rantai nilai: hulu, olahan, pasar
  rantai: [
    {
      id: "keru", tahap: "Hulu", nama: "Keru", sub: "Basis produksi",
      teks: "Padi, kelapa, dan ternak kecil. Hasil panen dan limbahnya (jerami, sabut kelapa) diolah menjadi pakan, pupuk, dan produk bernilai.",
      angka: [["106,42 ha", "sawah"], ["97,59 ha", "kebun kelapa"], ["680", "keluarga peternak"]]
    },
    {
      id: "mekarsari", tahap: "Olahan", nama: "Mekarsari", sub: "Sentra pangan rumah tangga",
      teks: "Desa terkecil dengan industri pangan rumah tangga terbesar. Bahan dari Keru bisa diolah di sini, lalu diperkuat lewat izin edar, kemasan, dan pemasaran.",
      angka: [["50", "jenis usaha pangan"], ["Rp10,87 M", "nilai produksi"], ["9", "kelompok tani"]]
    },
    {
      id: "mataram", tahap: "Pasar", nama: "Kota Mataram", sub: "Pasar terdekat",
      teks: "Narmada adalah penyangga Kota Mataram. Kedekatan ini membuka pasar bagi hasil tani dan olahan pangan, dari toko, restoran, sampai sektor wisata.",
      angka: [["Koridor", "Mataram–Narmada"], ["Toko & resto", "calon pembeli"], ["Wisata", "Lombok Barat"]]
    }
  ],

  desa: [
    {
      id: "keru", nama: "Keru", koordinat: [-8.586, 116.262],
      peran: "Basis produksi padi, kelapa, dan ternak kecil",
      penduduk: "5.694 jiwa · 1.809 KK",
      luas: null,
      potensi: ["Sawah 106,42 ha", "Kebun kelapa 97,59 ha", "680 keluarga memelihara ternak kecil", "10 kelompok tani"],
      isu: ["1.416 keluarga (78%) prasejahtera", "901 warga bekerja sebagai pekerja migran", "240 warga belum melek aksara", "Sebagian besar warga hanya punya lahan 0,1–0,2 ha"],
      arah: "Meningkatkan nilai hasil tani dan ternak, memanfaatkan limbah jerami dan sabut kelapa, serta memperkuat keluarga prasejahtera dan keluarga pekerja migran.",
      maps: "https://www.google.com/maps/search/Desa+Keru+Narmada+Lombok+Barat"
    },
    {
      id: "mekarsari", nama: "Mekarsari", koordinat: [-8.6025, 116.152],
      peran: "Sentra industri pangan rumah tangga",
      penduduk: "2.252 jiwa",
      luas: "97,53 ha",
      potensi: ["50 jenis usaha pangan rumah tangga", "Nilai produksi sekitar Rp10,87 miliar", "9 kelompok tani", "Peternakan sapi dan itik"],
      isu: ["106 balita gizi lebih dan 17 gizi kurang dari 192 balita", "120 anak dan remaja belum bekerja", "84 warga belum melek aksara"],
      arah: "Memperkuat daya saing usaha pangan lewat standar mutu, izin PIRT dan halal, kemasan, dan pemasaran, sambil menangani gizi balita dan kesiapan kerja pemuda.",
      maps: "https://www.google.com/maps/search/Desa+Mekarsari+Narmada+Lombok+Barat"
    }
  ],

  // Empat tahap pelaksanaan (7 minggu)
  tahap: [
    { nama: "Educate", minggu: "Minggu 1–2", tgl: "19 Jun – 2 Jul", teks: "Edukasi, sosialisasi, skrining kesehatan, dan pemetaan awal bersama warga." },
    { nama: "Empower", minggu: "Minggu 3–4", tgl: "3 – 16 Jul", teks: "Pelatihan, demonstrasi, praktik langsung, dan pendampingan kelompok." },
    { nama: "Advocate", minggu: "Minggu 5–6", tgl: "17 – 30 Jul", teks: "Penguatan kelembagaan, pemasaran, publikasi, dan serah terima hasil." },
    { nama: "Fest", minggu: "Minggu 7", tgl: "31 Jul – 7 Agu", teks: "Narmada Festival sebagai puncak kegiatan dan ruang apresiasi mitra." }
  ],

  klaster: {
    Saintek: "Sains dan Teknologi",
    Soshum: "Sosial Humaniora",
    Agro: "Agro",
    Medika: "Medika"
  },

  /* PROGRAM KERJA (TENTATIF) — dari proposal dan draf klaster.
     desa: "Keru" | "Mekarsari" | "Keru & Mekarsari"
     lintas: klaster lain yang ikut terlibat */
  program: [
    // SAINTEK
    { unggulan: true, kode: "TUNTAS Sampah", nama: "Tertib Urunan dan Angkutan Sampah", klaster: "Saintek", lintas: ["Soshum"], desa: "Keru & Mekarsari", sdg: [11, 12],
      teks: "Merapikan cara warga mengelola sampah rumah tangga, dari pemilahan di rumah sampai jadwal angkut dan iuran yang disepakati bersama.",
      kegiatan: ["Pendataan timbulan dan titik sampah", "Edukasi pemilahan sampah rumah tangga", "Penyusunan jadwal angkut dan skema iuran", "Percontohan tong terpilah dan media sosialisasi"],
      sasaran: "Rumah tangga, pemerintah desa, pengelola sampah dusun" },
    { kode: "PELITA Desa", nama: "Penerangan Lintasan Tangguh", klaster: "Saintek", lintas: [], desa: "Keru & Mekarsari", sdg: [7, 11],
      teks: "Mengkaji ruas jalan desa yang gelap pada malam hari, lalu membuat percontohan lampu jalan tenaga surya di titik prioritas.",
      kegiatan: ["Pemetaan ruas jalan gelap", "Pengukuran intensitas cahaya", "Percontohan penerangan tenaga surya", "Panduan perawatan bersama warga"],
      sasaran: "Pengguna jalan desa dan pemerintah desa" },
    { kode: "JENDELA Narmada", nama: "Etalase Karya dan Informasi Desa Keru–Mekarsari", klaster: "Saintek", lintas: ["Soshum"], desa: "Keru & Mekarsari", sdg: [9, 17],
      teks: "Platform informasi digital desa yang memuat potensi, produk, dan hasil program, sehingga bisa diteruskan oleh tim dan mitra berikutnya.",
      kegiatan: ["Pengumpulan data dan dokumentasi desa", "Pembuatan etalase digital", "Pelatihan pengelola dari desa", "Serah terima ke pemerintah desa"],
      sasaran: "Pemerintah desa, pelaku UMKM, karang taruna" },
    { kode: "WASPADA Desa", nama: "Warga Siaga Panduan Darurat", klaster: "Saintek", lintas: ["Medika"], desa: "Keru & Mekarsari", sdg: [11, 13],
      teks: "Meningkatkan kesiapsiagaan warga menghadapi kejadian darurat dan bencana terkait iklim lewat peta risiko dan panduan sederhana.",
      kegiatan: ["Identifikasi bahaya di lingkungan desa", "Peta risiko dan jalur evakuasi", "Panduan darurat yang mudah dipahami", "Simulasi bersama warga"],
      sasaran: "Warga, perangkat desa, relawan" },
    { kode: "PUGAR Desa", nama: "Pulih dan Ganti Rupa Fasilitas Desa", klaster: "Saintek", lintas: [], desa: "Keru & Mekarsari", sdg: [11, 17],
      teks: "Memperbaiki fasilitas publik desa agar layak dan aman dipakai, dikerjakan bersama warga dan pemerintah desa.",
      kegiatan: ["Inventarisasi fasilitas yang perlu dipulihkan", "Penentuan prioritas bersama desa", "Perbaikan dan pengecatan", "Serah terima dan perawatan"],
      sasaran: "Warga dan pemerintah desa" },
    { kode: "LENTERA PMI", nama: "Lensa Teritorial Keluarga Pekerja Migran Indonesia", klaster: "Saintek", lintas: ["Soshum"], desa: "Keru", sdg: [1, 10],
      teks: "Memetakan sebaran rumah tangga pekerja migran per dusun dan kondisi keluarga yang ditinggalkan, termasuk pemanfaatan remitansi.",
      kegiatan: ["Inventarisasi data PMI per dusun", "Survei 10–15 keluarga PMI", "Peta tematik dengan QGIS dan analisis deskriptif", "Validasi dan serah terima peta ke desa"],
      sasaran: "Keluarga PMI dan Pemerintah Desa Keru" },
    { unggulan: true, kode: "SIRAM", nama: "Sistem Informasi dan Riset Air Masyarakat", klaster: "Saintek", lintas: ["Medika"], desa: "Mekarsari", sdg: [3, 6],
      teks: "Mengukur kualitas air sumur warga, memetakannya, dan mengedukasi kaitan air dengan kesehatan.",
      kegiatan: ["Pengukuran parameter air sumur", "Peta persebaran kualitas air", "Edukasi air dan kesehatan", "Edukasi perlindungan sumber air"],
      sasaran: "Warga pengguna air sumur Mekarsari" },
    { unggulan: true, kode: "SIMPUL Desa", nama: "Sistem Memetakan Pasokan Usaha Lintas Desa Keru–Mekarsari", klaster: "Saintek", lintas: ["Agro", "Soshum"], desa: "Keru & Mekarsari", sdg: [1, 8],
      teks: "Menghubungkan hasil tani Keru dengan kebutuhan bahan baku usaha pangan Mekarsari lewat peta dan direktori pemasok.",
      kegiatan: ["Pendataan bahan baku dan hasil panen", "Peta alur pasokan", "Direktori pemasok dan pembeli", "Temu usaha lintas desa"],
      sasaran: "Pelaku usaha Mekarsari, petani dan peternak Keru" },

    // SOSHUM
    { unggulan: true, kode: "GEMPITA UMKM", nama: "Gerakan Ekonomi Maju, Produktif, Tangguh UMKM", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [8, 9],
      teks: "Pendampingan pelaku usaha dari pencatatan keuangan sampai QRIS, Google Maps, dan jejaring pemasaran.",
      kegiatan: ["Pendataan UMKM dan kendala usaha", "Pelatihan cashflow, HPP, SOP, dan media sosial", "Pendampingan PIRT dan halal", "QRIS dan Google Maps untuk usaha"],
      sasaran: "UMKM pangan Mekarsari, usaha potensial Keru, pemuda" },
    { kode: "SULUH", nama: "Sosialisasi Ilmu dan Literasi Universal Hidup", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 4, 8, 16],
      teks: "Kelas kecakapan hidup untuk pelajar: keamanan digital, literasi keuangan, kesehatan remaja, dan perencanaan masa depan.",
      kegiatan: ["Digital Safety", "Cinta, Bangga, Paham Rupiah", "Remaja Sehat", "Perencanaan masa depan", "Literasi keuangan digital"],
      sasaran: "Siswa SD, SMP, dan SMA" },
    { unggulan: true, kode: "SEKAR", nama: "Sinergi Edukasi, Keaksaraan, dan Akses Ruang Belajar", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [4, 10, 17],
      teks: "Pojok literasi lintas usia yang dikelola karang taruna dan PKK setelah KKN selesai.",
      kegiatan: ["Pembangunan pojok literasi", "Pelatihan fasilitator lokal", "Pemulihan calistung", "Jadwal dan modul pengelolaan"],
      sasaran: "Warga dengan keterbatasan literasi, karang taruna, PKK" },
    { kode: "PENDAR", nama: "Pemberdayaan Perempuan dan Ketahanan Keluarga", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 5, 16],
      teks: "Penguatan perempuan dan keluarga: kesehatan reproduksi, perlindungan dari kekerasan, kelas parenting, dan kemandirian ekonomi.",
      kegiatan: ["Literasi kesehatan reproduksi", "Hak dan perlindungan perempuan", "Parenting class", "Kemandirian ekonomi perempuan"],
      sasaran: "Perempuan, remaja, orang tua, kelompok PKK" },
    { kode: "LENTERA", nama: "Layanan Edukasi dan Fasilitasi Pendidikan Kesetaraan", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [4, 10],
      teks: "Membantu warga yang belum tuntas sekolah untuk mengakses Paket A, B, dan C lewat PKBM.",
      kegiatan: ["Pemetaan kebutuhan pendidikan", "Sosialisasi pendidikan kesetaraan", "Pendampingan dokumen", "Penghubungan ke PKBM"],
      sasaran: "Warga yang belum menyelesaikan pendidikan formal" },
    { unggulan: true, kode: "TANGKAS", nama: "Talenta dan Keterampilan Generasi Muda untuk Kesiapan Kerja", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [4, 8],
      teks: "Pemuda dilatih keterampilan praktis, menyusun CV, mencari kerja daring, dan simulasi wawancara.",
      kegiatan: ["Pemetaan minat dan keterampilan", "Pelatihan keterampilan bersama UMKM", "CV dan portofolio", "Simulasi wawancara kerja"],
      sasaran: "Pemuda yang belum bekerja dan pencari kerja" },

    // AGRO
    { unggulan: true, kode: "GEMATER", nama: "Edukasi dan Aksi Kesehatan Ternak (1.0 dan 2.0)", klaster: "Agro", lintas: [], desa: "Keru & Mekarsari", sdg: [2, 3, 6, 12],
      teks: "Dua tahap: Know to Prevent (edukasi kesehatan ternak dan biosekuriti) lalu Act to Improve (vaksinasi, vitamin, mineral block, disinfektan alami).",
      kegiatan: ["Pemeriksaan dan penyuluhan bersama puskeswan", "Edukasi bloat, scabies, dan Newcastle Disease", "Vaksinasi ND dan vitamin", "Mineral block dari cangkang telur"],
      sasaran: "Peternak kambing, domba, sapi, dan ayam" },
    { unggulan: true, kode: "SEJATI", nama: "Pemanfaatan Limbah Pertanian menjadi Ecopot, Mulsa, dan Jerami Amoniasi", klaster: "Agro", lintas: [], desa: "Keru", sdg: [2, 12, 13, 15],
      teks: "Limbah pertanian diolah menjadi EcoPot dari sabut kelapa, mulsa jerami, dan jerami amoniasi untuk pakan.",
      kegiatan: ["Demonstrasi EcoPot sabut kelapa", "Pembuatan mulsa jerami", "Pelatihan jerami amoniasi (Jermon)", "Manajemen penyimpanan"],
      sasaran: "Petani dan warga Keru" },
    { kode: "KompoSmart", nama: "Sistem Integrasi Pengolahan Limbah Organik", klaster: "Agro", lintas: [], desa: "Keru & Mekarsari", sdg: [6, 12, 13, 14, 15],
      teks: "Limbah organik diolah menjadi pupuk padat dan cair dengan stacked bucket composter dan agen hayati.",
      kegiatan: ["Perakitan stacked bucket composter", "Pembuatan POP dan POC", "Pemanfaatan Bacillus dan Trichoderma"],
      sasaran: "Petani dan peternak" },
    { kode: "TANI CILIK", nama: "Edukasi Pertanian dan Lingkungan untuk Anak", klaster: "Agro", lintas: [], desa: "Keru & Mekarsari", sdg: [4, 13, 15],
      teks: "Sekolah alam untuk anak: kenali limbah, serangga, tumbuhan, dan cara bertani sederhana.",
      kegiatan: ["Kenali limbah", "Jelajah serangga", "Kenal tumbuhan", "Praktik tani cilik"],
      sasaran: "Anak sekolah" },
    { kode: "VERTI GREEN HEROES", nama: "Edukasi Vertikultur Sayur Bergizi", klaster: "Agro", lintas: [], desa: "Keru & Mekarsari", sdg: [2, 3, 4, 12, 13],
      teks: "Anak sekolah menanam sayur di pot vertikultur dari botol bekas dan menata kebun gizi sekolah.",
      kegiatan: ["Literasi gizi sayuran hijau", "Pot vertikultur dari botol bekas", "Praktik bercocok tanam", "Green Corner sekolah"],
      sasaran: "Anak sekolah" },
    { kode: "TANAM CERDAS", nama: "Sekolah Lapang Pengendalian Hama Terpadu", klaster: "Agro", lintas: [], desa: "Keru & Mekarsari", sdg: [2, 3, 8, 12, 15],
      teks: "Sekolah lapang \"Kenali Kawan dan Lawan\", tanaman refugia, sanitasi lahan, dan pestisida 5 tepat.",
      kegiatan: ["Sekolah lapang PHT", "Tanaman refugia di pematang", "Sanitasi lahan", "Pelatihan 5 Tepat pestisida"],
      sasaran: "Petani" },
    { kode: "Pekarangan Pangan Bergizi", nama: "Pemanfaatan Lahan Pekarangan Berkelanjutan", klaster: "Agro", lintas: ["Medika"], desa: "Keru & Mekarsari", sdg: [1, 2, 3, 5, 12],
      teks: "Sayuran cepat panen, TOGA, dan budikdamber lele–kangkung di pekarangan, lalu dimasak jadi menu keluarga.",
      kegiatan: ["Budidaya sayur dan TOGA", "Budikdamber lele–kangkung", "Demo masak menu keluarga"],
      sasaran: "Keluarga prasejahtera dan istri pekerja migran" },
    { kode: "Rumput Gama Umami", nama: "Diversifikasi Pakan Unggul", klaster: "Agro", lintas: [], desa: "Keru & Mekarsari", sdg: [2, 8, 12, 15],
      teks: "Mengenalkan rumput Gama Umami sebagai hijauan pakan unggul, lengkap dengan bibit stek dan teknik tanam.",
      kegiatan: ["Sosialisasi diversifikasi hijauan", "Pembagian bibit stek", "Pelatihan teknik tanam"],
      sasaran: "Peternak dan petani" },
    { kode: "GIZTARA", nama: "Gizi Terpadu untuk Ibu dan Anak Sejahtera", klaster: "Agro", lintas: ["Medika"], desa: "Keru & Mekarsari", sdg: [2, 3, 4, 6, 12],
      teks: "GIZTA Moms untuk ibu dan balita (MPASI pangan lokal, Dapur Siaga) dan GIZTA Kids untuk anak SD (Isi Piringku, susu dan telur).",
      kegiatan: ["Sosialisasi pencegahan stunting", "Demo MPASI pangan lokal", "E-booklet resep", "Misi Selamatkan Susu dan Telur"],
      sasaran: "Ibu hamil, ibu menyusui, balita, anak SD" },
    { unggulan: true, kode: "KELAPA BERDAYA", nama: "Dari Kebun Kelapa menjadi Produk Pangan dan Perawatan Diri", klaster: "Agro", lintas: ["Soshum"], desa: "Keru", sdg: [8, 9, 12],
      teks: "Kelapa yang biasa dijual mentah diolah menjadi Coco Crunch (camilan) dan Coco Lipbalm (perawatan diri).",
      kegiatan: ["Demonstrasi Coco Crunch", "Demonstrasi Coco Lipbalm", "Kemasan, label, dan harga jual"],
      sasaran: "Pemuda desa, UMKM, dan pengolah kelapa" },

    // MEDIKA
    { unggulan: true, kode: "CEKAT + SIGAP", nama: "Cek Kesehatan dan Tindak Lanjut + Sosialisasi Tindakan Tanggap Darurat", klaster: "Medika", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 17],
      teks: "Skrining gula darah, asam urat, kolesterol, dan tekanan darah, ditambah pelatihan pertolongan pertama lima stasiun.",
      kegiatan: ["Skrining kesehatan", "Edukasi obat dan rokok", "Arahan Cek Kesehatan Gratis", "Pelatihan P3K untuk kader"],
      sasaran: "Masyarakat, lansia, kader, karang taruna" },
    { kode: "CERMAT", nama: "Cerdas Rasional Minum Obat Aman Tepat", klaster: "Medika", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 17],
      teks: "Edukasi membaca etiket obat, DAGUSIBU, TOGA, dan aturan aman minum obat bersama jamu.",
      kegiatan: ["Edukasi penggunaan obat", "Simulasi DAGUSIBU", "Pemanfaatan TOGA", "Waspada jamu ber-BKO"],
      sasaran: "Lansia, kader PKK, pengasuh anak keluarga pekerja migran" },
    { kode: "GIGI CERIA", nama: "Gerakan Gigi Sehat Anak Indonesia", klaster: "Medika", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 4],
      teks: "Skrining gigi bersama dokter gigi puskesmas dan praktik sikat gigi yang benar untuk anak SD.",
      kegiatan: ["Skrining gigi", "Edukasi kesehatan mulut", "Praktik sikat gigi", "Tindak lanjut puskesmas"],
      sasaran: "Anak SD" },
    { unggulan: true, kode: "AKSI HIDUP SEHAT", nama: "Aksi Hidup Sehat", klaster: "Medika", lintas: ["Agro"], desa: "Keru & Mekarsari", sdg: [2, 3, 17],
      teks: "Senam bersama, PHBS rumah tangga, Isi Piringku berbasis pangan lokal, dan pencegahan stunting.",
      kegiatan: ["Senam sehat", "Edukasi PHBS", "Gizi seimbang pangan lokal", "Diversifikasi pangan"],
      sasaran: "Warga, ibu PKK, karang taruna" },
    { kode: "SKINCARE DETECTIVE", nama: "Skincare Detective", klaster: "Medika", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 4, 12],
      teks: "Pelajar diajak memeriksa legalitas kosmetik di BPOM dan memahami kandungan skincare.",
      kegiatan: ["Edukasi kandungan kosmetik", "Cek legalitas BPOM", "Beauty Lab dan Quiz Battle", "Beauty Safety Corner"],
      sasaran: "Siswa SMP, SMA, SMK" },
    { unggulan: true, kode: "REMAJA SEHAT", nama: "Remaja Sehat", klaster: "Medika", lintas: [], desa: "Keru", sdg: [3, 4, 5],
      teks: "Edukasi pubertas, kesehatan reproduksi, dan risiko perkawinan anak dengan sesi tanya jawab anonim.",
      kegiatan: ["Edukasi pubertas", "Kesehatan reproduksi", "Risiko perkawinan anak", "Tanya jawab anonim"],
      sasaran: "Remaja SMP dan SMA Keru" }
  ],

  festival: {
    teks: "Puncak rangkaian KKN di minggu ketujuh: ruang kolaborasi, apresiasi, dan promosi potensi Desa Keru dan Mekarsari. Pemuda lokal ikut menyelenggarakan, UMKM menggerakkan ekonomi, dan kelompok seni menjaga identitas budaya.",
    segmen: [
      { nama: "Fun Run Eco Challenge", teks: "Lari santai sambil memungut sampah (plogging) bersama komunitas lari Lombok Barat." },
      { nama: "Bazaar UMKM", teks: "Kuliner, olahan pangan, hasil tani, dan produk kreatif dari Keru, Mekarsari, dan sekitarnya." },
      { nama: "Pertunjukan Budaya", teks: "Tari Gandrung, Gendang Beleq, gamelan Sasak, dan Peresean bersama sanggar lokal." },
      { nama: "Talkshow UMKM", teks: "Pelaku usaha lokal berbagi pengalaman dan strategi mengembangkan bisnis." },
      { nama: "Booth Interaktif", teks: "Pameran hasil program kerja, kuis, dan permainan edukatif untuk pengunjung." }
    ]
  },

  /* KEMITRAAN — dari proposal sponsorship tim */
  mitra: {
    manfaat: [
      { judul: "Citra positif", teks: "Terlibat langsung dalam pembangunan dan pemberdayaan masyarakat desa." },
      { judul: "Publikasi merek", teks: "Logo dan produk tampil di banner, booklet, poster, backdrop, slide, dan media sosial sampai Narmada Festival." },
      { judul: "Penyaluran CSR", teks: "Program tanggung jawab sosial tersalurkan ke kegiatan yang sesuai kebutuhan warga." },
      { judul: "Laporan terbuka", teks: "Perkembangan kegiatan dan penggunaan dana dilaporkan berkala dan di akhir program." }
    ],
    // alokasi per paket (rupiah) — urutan: Saintek, Soshum, Agro, Medika, Festival
    paket: [
      { nama: "Bronze", nilai: 5000000, alokasi: [1500000, 1000000, 1000000, 500000, 1000000],
        guna: ["Bahan survei, pendataan, dan cetak edukasi sampah, kualitas air, dan kebencanaan", "ATK, bahan belajar, modul literasi, bahan pendampingan UMKM", "Bibit, benih, dan bahan mineral block", "Bahan habis pakai pemeriksaan, P3K, media edukasi", "Perlengkapan dasar fun run, bazar, pertunjukan, booth"] },
      { nama: "Silver", nilai: 10000000, alokasi: [3000000, 2000000, 2000000, 1000000, 2000000],
        guna: ["Survei, cetak peta, tong dan media sosialisasi sampah, informasi wilayah", "Modul dan bahan pelatihan UMKM, ATK, kegiatan literasi dan kesetaraan", "Bahan produksi tani dan ternak, bibit, sarana budidaya, olah limbah", "Bahan skrining, edukasi obat, gizi, kespro, gigi, dan kosmetik aman", "Perlengkapan bazar, fun run, panggung budaya, publikasi"] },
      { nama: "Gold", nilai: 25000000, alokasi: [7500000, 4500000, 4500000, 2500000, 6000000],
        guna: ["Pemetaan, alat ukur kualitas air sumur dan intensitas cahaya, media kebencanaan, modul", "Modul dan media literasi, ATK pelatihan, pendampingan UMKM", "Sarana budidaya, obat dan vaksin ternak, olah limbah, pengendalian hama aman", "Alat dan bahan pemeriksaan, P3K, edukasi gigi, gizi, kosmetik aman", "Fun run, bazar, panggung dan tata suara, booth interaktif, dokumentasi"] },
      { nama: "Platinum", nilai: 45000000, alokasi: [14000000, 8000000, 8000000, 4500000, 10500000],
        guna: ["Pemetaan digital, basis data, pemeriksaan air, kajian lampu jalan, sampah, kebencanaan", "Sarana belajar, modul literasi dan kesetaraan, pelatihan wirausaha", "Sarana tani dan ternak lengkap, olah limbah, kebun gizi, olahan kelapa, kemasan", "Skrining dan edukasi kesehatan, P3K, obat, gigi, gizi, PHBS, kespro remaja", "Penyelenggaraan festival, panggung, booth, dokumentasi, publikasi"] },
      { nama: "Diamond", nilai: 84000000, plus: true, alokasi: [26000000, 15000000, 15000000, 8000000, 20000000],
        guna: ["Seluruh program Saintek: pemetaan digital, air, sampah, lampu tenaga surya, kebencanaan", "Fasilitas belajar, modul, pelatihan UMKM, literasi, kesetaraan, pendampingan", "Seluruh program Agro: sarana produksi, olah hasil dan limbah, penyuluhan", "Seluruh program Medika: pemeriksaan, P3K, gigi, gizi, PHBS, obat, kosmetik, kespro", "Dukungan utama festival: fun run, bazar, panggung, budaya, booth, publikasi"] }
    ],
    // kontraprestasi: nilai per paket [Bronze, Silver, Gold, Platinum, Diamond]; "" = tidak dapat
    benefit: [
      ["Follow & subscribe", ["✓", "✓", "✓", "✓", "✓"]],
      ["Logo di poster", ["S", "M", "M", "L", "XL"]],
      ["Logo di banner/backdrop", ["S", "S", "M", "L", "XL"]],
      ["Live report harian", ["S", "S", "M", "L", "XL"]],
      ["After report", ["S", "S", "M", "L", "XL"]],
      ["Ucapan oleh MC", ["", "✓", "✓", "✓", "✓"]],
      ["Weekly report", ["", "M", "M", "L", "XL"]],
      ["Logo di ID card", ["", "", "M", "L", "XL"]],
      ["Logo di vest", ["", "", "M", "L", "XL"]],
      ["Brand content", ["", "", "1x", "2x", "5x"]],
      ["After movie", ["", "", "", "Credit", "Featured"]],
      ["Booth sponsor", ["", "", "", "✓", "✓"]],
      ["Ide program khusus", ["", "", "", "", "✓"]],
      ["Konten eksklusif", ["", "", "", "", "1x"]]
    ],
    inkind: ["Bantuan transportasi", "Dukungan logistik", "Peralatan dan fasilitas pendukung program", "Kolaborasi CSR: ide, pendampingan, dan pelatihan warga"],
    langkah: [
      { judul: "Hubungi kami", teks: "Kirim surel untuk meminta proposal lengkap dan berdiskusi." },
      { judul: "Pilih paket", teks: "Tentukan paket finansial atau bentuk dukungan non-tunai." },
      { judul: "Tanda tangan MoU", teks: "Pembayaran lunas, atau uang muka minimal 50% saat MoU." },
      { judul: "Pelunasan", teks: "Sisa pembayaran paling lambat Juli 2027, lalu publikasi berjalan." }
    ]
  },

  /* ANGGOTA — dari Mastersheet tab "Anggota".
     drive: ID foto di Google Drive. Kosong = tampil inisial. */
  tim: [
    { nama: "Rafael Dimas Kristyawan", prodi: "Teknik Geodesi", fak: "Fakultas Teknik", klaster: "Saintek", divisi: "Kormanit", drive: "1FjE5TNaLWqSqd5PUbup6Xt2QNB_mwUAV" },
    { nama: "Keisha Farella Mirakel", prodi: "Manajemen dan Kebijakan Publik", fak: "FISIPOL", klaster: "Soshum", divisi: "Sekretaris", drive: "1rlod5c_mxMCuWbBwqx2oH5yN-7Vl2loI" },
    { nama: "Thashvin Vishal Tharamarajah", prodi: "Kedokteran Hewan", fak: "FKH", klaster: "Agro", divisi: "Bendahara", drive: "1fgB42mOJKIUHNtgBEPJbhXWLTXXr62UG" },
    { nama: "Nadya Zhafira Cahya Putri", prodi: "Peternakan", fak: "Fakultas Peternakan", klaster: "Agro", divisi: "Kormater", drive: "1efxEFnp86ixXjNyw9_2njGsLP2H8693s" },
    { nama: "Tisha Rafa Amelia", prodi: "Farmasi", fak: "Fakultas Farmasi", klaster: "Medika", divisi: "Kormater", drive: "14YhpCy-2PME4zr2wQKHH2lQ4llnMerB9" },
    { nama: "Maria Ulfa Khoirina", prodi: "Psikologi", fak: "Fakultas Psikologi", klaster: "Soshum", divisi: "Kormater", drive: "11_LW_dyS9Le42juRORDl-I6-tjTK6P02" },
    { nama: "Muhammad Affandi Argya B.", prodi: "Teknologi Informasi", fak: "Fakultas Teknik", klaster: "Saintek", divisi: "Kormater", drive: "1ENXLW-LigSYBqG3UNhSHRD4mnb6Lbibw" },
    { nama: "Fitri Nursyafani Purnawan", prodi: "Manajemen dan Kebijakan Publik", fak: "FISIPOL", klaster: "Soshum", divisi: "Kormasit", drive: "1-Cxmca1bPtNLVhLQ2AFoDZsmyu_Q5Ruw" },
    { nama: "Nur Irlin Alia", prodi: "Kedokteran Hewan", fak: "FKH", klaster: "Agro", divisi: "Kormasit", drive: "1sWR3nrXiPJIlrM0nDUOIOgU5noPb4vWp" },
    { nama: "Eduardo Noel Inderayana", prodi: "Kehutanan", fak: "Fakultas Kehutanan", klaster: "Agro", divisi: "Kormasit", drive: "1uHc0_8KRvU4sMtgKa0yEcQCfBPjMf10e" },
    { nama: "Farrel Ezra Hanan", prodi: "Proteksi Tanaman", fak: "Fakultas Pertanian", klaster: "Agro", divisi: "Kormasit", drive: "1zn5Yr-zelJhf6Q7LnuMdTjH-uYGZ19gt" },
    { nama: "Navika Putri Aprilia Najieb", prodi: "Geografi Lingkungan", fak: "Fakultas Geografi", klaster: "Saintek", divisi: "KormaSHE", drive: "13NAdKKJu1gRfAiPelho0PJ5uXrKYNCVI" },
    { nama: "Anela Lailani", prodi: "Teknik Pertanian", fak: "FTP", klaster: "Saintek", divisi: "PSDM", drive: "1tr_-cEn0M8Xn7UIZVazL5x0nK41XD3xH" },
    { nama: "Akna Mumtaza", prodi: "Farmasi", fak: "Fakultas Farmasi", klaster: "Medika", divisi: "PSDM", drive: "135Z3b8JJ6XgQyD-CdYcI31p400x27lcI" },
    { nama: "Stefy Mesyananda Adritia", prodi: "Biologi", fak: "Fakultas Biologi", klaster: "Saintek", divisi: "Humpub", drive: "1Sogd5jvXBue9qsfoZ2D2U8fhii21C1hL" },
    { nama: "Dinda Ashilah Putri Kusnan", prodi: "Kedokteran", fak: "FKKMK", klaster: "Medika", divisi: "Humpub", drive: "1Yi17-ekrewXKrx40dcf4YBXLFDi3bfT0" },
    { nama: "Bayu Rahmat Kurnia", prodi: "Teknologi Informasi", fak: "Fakultas Teknik", klaster: "Saintek", divisi: "DDD", drive: "13nvkge91dR9W_MnTBvIcAblnLW3b-99h" },
    { nama: "Rayhan Ahmad Darmawan", prodi: "Teknik Fisika", fak: "Fakultas Teknik", klaster: "Saintek", divisi: "DDD", drive: "18nU0Aqm1DepTfYq8ZLYGjAfklx-kfCMl" },
    { nama: "Rafi Pradipa", prodi: "Kartografi dan Penginderaan Jauh", fak: "Fakultas Geografi", klaster: "Saintek", divisi: "Perlogtrans", drive: "12FRGU2WKY2zlQwfp8-590vL3PFovOweP" },
    { nama: "Shallom Gracia Natali Anantya", prodi: "Psikologi", fak: "Fakultas Psikologi", klaster: "Soshum", divisi: "Sponsorship", drive: "1xhWoEK3NDs4OHJpZmMJOPushmfkc7bFX" }
  ],
  targetAnggota: 20 // ubah kalau anggota bertambah; kotak "menyusul" muncul otomatis
};

window.NN.tim.forEach(m => { m.foto = m.foto || drive(m.drive); });

/* DETAIL PROGRAM: target, indikator, dan cara monitoring (dari proposal, Bab IV). Kunci = kode program. */
window.NN.detail = {
 "TUNTAS Sampah": {
  "target": "Rumah tangga terbiasa memilah sampah, tersedia jadwal angkut dan kesepakatan iuran yang dijalankan bersama pemerintah desa.",
  "indikator": "Jumlah rumah tangga yang memilah sampah dan tersusunnya jadwal angkut serta skema iuran.",
  "monitoring": "Pendataan rumah tangga peserta, observasi titik sampah sebelum dan sesudah, serta catatan iuran dan pengangkutan."
 },
 "PELITA Desa": {
  "target": "Tersedia kajian ruas jalan gelap dan percontohan lampu jalan tenaga surya di titik prioritas yang dirawat warga.",
  "indikator": "Jumlah titik prioritas yang terpetakan dan lampu percontohan yang terpasang dan berfungsi.",
  "monitoring": "Pengukuran intensitas cahaya sebelum dan sesudah, dokumentasi pemasangan, dan pengecekan fungsi lampu berkala."
 },
 "JENDELA Narmada": {
  "target": "Tersedia etalase digital potensi, produk, dan hasil program yang dikelola desa dan dapat diteruskan oleh tim berikutnya.",
  "indikator": "Platform aktif, jumlah konten desa dan produk yang termuat, serta adanya pengelola dari desa.",
  "monitoring": "Pengecekan konten dan pembaruan platform, serta serah terima akses kepada pemerintah desa."
 },
 "WASPADA Desa": {
  "target": "Warga mengenali bahaya di sekitar dan memiliki panduan darurat serta peta jalur evakuasi sederhana.",
  "indikator": "Tersusunnya peta risiko dan panduan darurat, serta jumlah warga yang mengikuti sosialisasi atau simulasi.",
  "monitoring": "Pre-test dan post-test, daftar hadir, dan dokumentasi simulasi."
 },
 "PUGAR Desa": {
  "target": "Fasilitas publik prioritas kembali layak dan aman dipakai, dengan rencana perawatan bersama warga.",
  "indikator": "Jumlah fasilitas yang dipulihkan dan keterlibatan warga dalam pengerjaan.",
  "monitoring": "Dokumentasi sebelum dan sesudah, daftar hadir kerja bakti, dan berita acara serah terima."
 },
 "LENTERA PMI": {
  "indikator": "Tersedianya data dasar keluarga pekerja migran Indonesia yang terpetakan berdasarkan wilayah, kondisi keluarga, serta kebutuhan pendampingan.",
  "monitoring": "Pengecekan formulir pendataan, validasi informasi bersama perangkat desa atau kader setempat, dan dokumentasi hasil pemetaan.",
  "target": "Tersedianya basis data keluarga pekerja migran Indonesia yang memuat informasi dasar kondisi keluarga, persebaran wilayah, dan kebutuhan pendampingan sebagai bahan pertimbangan pemerintah desa dalam menyusun program pemberdayaan."
 },
 "SIRAM": {
  "indikator": "Tersedianya informasi dasar mengenai kondisi dan akses sumber air masyarakat serta rekomendasi pengelolaan air berdasarkan hasil identifikasi lapangan.",
  "monitoring": "Pemeriksaan formulir survei, observasi titik sumber air, dokumentasi kondisi lapangan, dan validasi hasil pemetaan bersama masyarakat.",
  "target": "Tersedianya pemetaan kondisi dan akses sumber air masyarakat serta dokumen rekomendasi pengelolaan sumber daya air sebagai bahan pertimbangan pemerintah desa dan masyarakat."
 },
 "SIMPUL Desa": {
  "indikator": "Tersusunnya basis data potensi produksi, kebutuhan pasokan, dan hubungan usaha lintas Desa Keru–Mekarsari sebagai dasar pengembangan kerja sama ekonomi.",
  "monitoring": "Pengecekan data pelaku usaha dan komoditas, validasi informasi pasokan dan permintaan, serta konfirmasi kesediaan pelaku usaha untuk menjalin kerja sama.",
  "target": "Terbangunnya basis data potensi produksi dan kebutuhan pasokan usaha lintas Desa Keru–Mekarsari sebagai dasar pengembangan jejaring perdagangan dan kolaborasi ekonomi antardesa."
 },
 "GEMPITA UMKM": {
  "indikator": "Terpetakannya UMKM lokal serta meningkatnya kapasitas pelaku usaha dalam pengelolaan keuangan, pengembangan produk, pemasaran, dan digitalisasi usaha.",
  "monitoring": "Formulir pendataan UMKM, absensi workshop, evaluasi pemahaman peserta, observasi praktik pengelolaan usaha, serta pengecekan pemanfaatan media digital.",
  "target": "Meningkatnya kapasitas pelaku UMKM dalam pengelolaan usaha, pencatatan keuangan, pengembangan produk, pemasaran, dan pemanfaatan teknologi digital untuk memperluas akses pasar."
 },
 "SULUH": {
  "indikator": "Meningkatnya pengetahuan dan pemahaman peserta mengenai materi edukasi yang diberikan serta kemampuan menerapkannya dalam kehidupan sehari-hari.",
  "monitoring": "Absensi peserta, perbandingan hasil pre-test dan post-test, observasi partisipasi, serta evaluasi melalui diskusi dan praktik sederhana.",
  "target": "Meningkatnya pengetahuan dan keterampilan masyarakat melalui kegiatan edukasi tematik serta tersedianya media pembelajaran yang dapat digunakan kembali oleh masyarakat."
 },
 "SEKAR": {
  "indikator": "Tersedianya ruang atau media belajar yang dapat dimanfaatkan masyarakat serta meningkatnya partisipasi dan kemampuan peserta dalam kegiatan pembelajaran.",
  "monitoring": "Rekapitulasi kehadiran, dokumentasi kegiatan belajar, evaluasi hasil pembelajaran, dan konfirmasi pemanfaatan ruang belajar oleh masyarakat.",
  "target": "Terbangunnya akses ruang belajar yang inklusif dan berkelanjutan serta meningkatnya partisipasi masyarakat dalam kegiatan edukasi dan pengembangan literasi."
 },
 "PENDAR": {
  "indikator": "Meningkatnya pengetahuan dan keterampilan perempuan dalam pengembangan kapasitas diri, pengelolaan keluarga, serta pemberdayaan ekonomi dan sosial.",
  "monitoring": "Absensi kegiatan, pre-test dan post-test, observasi praktik keterampilan, dokumentasi hasil kegiatan, serta wawancara dengan peserta dan pengurus kelompok perempuan.",
  "target": "Meningkatnya kapasitas perempuan dalam pengembangan keterampilan, penguatan ketahanan keluarga, dan partisipasi dalam kegiatan sosial maupun ekonomi masyarakat."
 },
 "LENTERA": {
  "indikator": "Teridentifikasinya kebutuhan pendidikan kesetaraan masyarakat serta meningkatnya akses informasi dan pemahaman mengenai jalur pendidikan nonformal.",
  "monitoring": "Formulir identifikasi calon peserta, dokumentasi sosialisasi, rekapitulasi peserta yang berminat, dan konfirmasi tindak lanjut dengan PKBM atau lembaga pendidikan terkait.",
  "target": "Teridentifikasinya masyarakat yang membutuhkan akses pendidikan kesetaraan serta tersedianya informasi dan fasilitasi untuk menghubungkan calon peserta dengan lembaga pendidikan nonformal."
 },
 "TANGKAS": {
  "indikator": "Meningkatnya kesiapan generasi muda dalam memasuki dunia kerja melalui pengembangan keterampilan, penyusunan CV, pemahaman proses rekrutmen, dan simulasi wawancara.",
  "monitoring": "Pre-test dan post-test, pemeriksaan hasil penyusunan CV, observasi simulasi wawancara, serta pendataan peserta yang mengakses informasi lowongan kerja.",
  "target": "Meningkatnya kesiapan generasi muda dalam memasuki dunia kerja melalui penguasaan keterampilan dasar, penyusunan CV, simulasi wawancara, dan akses informasi rekrutmen."
 },
 "GEMATER": {
  "indikator": "Peternak memahami prinsip dasar kesehatan ternak, pencegahan penyakit, sanitasi kandang, dan penanganan awal gangguan kesehatan hewan. Terbentuknya produk percontohan briket berbahan sabut kelapa dan media budidaya maggot BSF yang dapat dimanfaatkan untuk pengolahan limbah dan kegiatan produktif masyarakat.",
  "monitoring": "Absensi, perbandingan pre-test dan post-test, checklist observasi kondisi kandang, serta evaluasi praktik penanganan kesehatan ternak.",
  "target": "Meningkatnya pengetahuan dan keterampilan peternak dalam menjaga kesehatan ternak, menerapkan sanitasi kandang, dan melakukan penanganan awal terhadap gangguan kesehatan hewan. Tersedianya produk percontohan briket berbahan sabut kelapa dan media budidaya maggot BSF sebagai alternatif pemanfaatan limbah dan pengembangan kegiatan produktif masyarakat."
 },
 "SEJATI": {
  "indikator": "Terlaksananya kegiatan edukasi dan praktik pemanfaatan serabut serta jerami menjadi produk yang memiliki nilai guna dan berpotensi mengurangi limbah pertanian.",
  "monitoring": "Pendataan peserta kegiatan, observasi proses pengolahan serabut dan jerami, identifikasi hasil produk yang dihasilkan, serta dokumentasi praktik dan hasil kegiatan.",
  "target": "Dihasilkan produk olahan berbahan serabut dan jerami yang memiliki nilai tambah sebagai langkah reduksi dan pemanfaatan limbah pertanian."
 },
 "KompoSmart": {
  "indikator": "Terpasangnya unit pengolahan limbah organik dan dihasilkannya pupuk organik padat maupun cair yang dapat dimanfaatkan oleh masyarakat.",
  "monitoring": "Pengecekan kondisi unit, pencatatan bahan baku dan hasil pengolahan, observasi proses pengomposan, serta uji praktik pengoperasian oleh peserta.",
  "target": "Tersedianya unit pengolahan limbah organik berbasis stacked bucket composter yang mampu menghasilkan pupuk organik padat dan cair serta dapat dioperasikan secara mandiri oleh masyarakat."
 },
 "TANI CILIK": {
  "indikator": "Meningkatnya pengetahuan dan kepedulian anak terhadap pertanian, peternakan, dan lingkungan melalui kegiatan pembelajaran berbasis praktik.",
  "monitoring": "Absensi siswa, perbandingan pre-test dan post-test, observasi keaktifan dalam praktik, dokumentasi kegiatan, serta evaluasi bersama guru pendamping.",
  "target": "Meningkatnya pengetahuan, kreativitas, dan kepedulian anak terhadap pertanian, peternakan, dan lingkungan melalui kegiatan pembelajaran yang interaktif dan berbasis praktik."
 },
 "VERTI GREEN HEROES": {
  "indikator": "Terlaksananya edukasi dan praktik budidaya sayuran dengan teknik vertikultur sebagai alternatif pemanfaatan lahan terbatas sekaligus upaya meningkatkan kesadaran konsumsi sayuran bergizi.",
  "monitoring": "Pendataan jumlah peserta, observasi pelaksanaan edukasi dan praktik vertikultur, pengecekan ketersediaan instalasi serta media tanam, dan pemantauan pertumbuhan tanaman.",
  "target": "Tersedianya media percontohan vertikultur dan meningkatnya pengetahuan serta keterampilan peserta dalam membudidayakan sayuran dengan memanfaatkan lahan terbatas."
 },
 "TANAM CERDAS": {
  "indikator": "Meningkatnya pengetahuan dan keterampilan petani dalam menerapkan teknik budidaya tanaman, pengelolaan lahan, serta pengendalian hama dan penyakit tanaman.",
  "monitoring": "Absensi, pre-test dan post-test, observasi praktik di lahan, serta wawancara tindak lanjut dengan petani mengenai penerapan materi.",
  "target": "Meningkatnya pengetahuan dan keterampilan petani dalam menerapkan teknik budidaya, pengendalian hama terpadu, serta pencegahan penyakit tanaman guna mendukung produktivitas pertanian."
 },
 "Pekarangan Pangan Bergizi": {
  "indikator": "Terlaksananya kegiatan pemanfaatan pekarangan sebagai lahan budidaya tanaman pangan untuk mendukung ketersediaan pangan bergizi dan berkelanjutan di tingkat rumah tangga.",
  "monitoring": "Observasi ketersediaan dan kondisi lahan percontohan, pendataan peserta, dokumentasi kegiatan penanaman, serta pemantauan pertumbuhan dan pemeliharaan tanaman.",
  "target": "Terbentuknya lahan percontohan pekarangan pangan bergizi dan meningkatnya keterampilan masyarakat dalam melakukan penanaman serta pemeliharaan tanaman pangan secara mandiri."
 },
 "Rumput Gama Umami": {
  "indikator": "Tersedianya tanaman percontohan Rumput Gama Umami dan meningkatnya keterampilan petani serta peternak dalam pembibitan, penanaman, dan pemanfaatannya sebagai hijauan pakan.",
  "monitoring": "Pendataan penerima bibit, observasi pertumbuhan tanaman, dokumentasi proses penanaman, serta evaluasi praktik budidaya oleh peserta.",
  "target": "Tersedianya tanaman percontohan Rumput Gama Umami serta meningkatnya pemahaman dan keterampilan petani dan peternak dalam membudidayakan hijauan pakan unggul."
 },
 "GIZTARA": {
  "indikator": "Meningkatnya pemahaman ibu dan anak mengenai gizi seimbang, pemanfaatan pangan lokal bergizi, serta pencegahan permasalahan gizi melalui edukasi dan praktik pengolahan pangan.",
  "monitoring": "Absensi, pre-test dan post-test, observasi praktik pengolahan pangan, dokumentasi kegiatan, serta evaluasi bersama kader posyandu.",
  "target": "Meningkatnya pemahaman ibu dan anak mengenai gizi seimbang, pencegahan stunting, dan pemanfaatan pangan lokal serta tersedianya media edukasi dan praktik pengolahan pangan bergizi."
 },
 "KELAPA BERDAYA": {
  "indikator": "Terlaksananya kegiatan edukasi dan praktik diversifikasi olahan kelapa menjadi produk pangan dan perawatan diri untuk meningkatkan keterampilan masyarakat serta nilai tambah komoditas lokal.",
  "monitoring": "Pendataan peserta pelatihan, observasi proses pengolahan kelapa, rekapitulasi jenis dan jumlah produk yang dihasilkan, serta dokumentasi praktik dan hasil kegiatan.",
  "target": "Dihasilkannya produk pangan dan perawatan diri berbahan dasar kelapa serta meningkatnya keterampilan masyarakat dalam mengembangkan potensi kelapa menjadi produk bernilai tambah."
 },
 "CEKAT + SIGAP": {
  "indikator": "Terlaksananya pemeriksaan kesehatan masyarakat, terdokumentasinya hasil skrining, serta meningkatnya kemampuan peserta dalam memahami dan mempraktikkan pertolongan pertama pada kondisi darurat.",
  "monitoring": "Rekap hasil skrining, absensi, evaluasi pemahaman peserta, observasi simulasi pertolongan pertama, dan pendataan tindak lanjut rujukan apabila diperlukan.",
  "target": "Meningkatnya kesadaran masyarakat terhadap pemeriksaan kesehatan berkala serta keterampilan dasar kader dan masyarakat dalam melakukan pertolongan pertama pada kondisi darurat."
 },
 "CERMAT": {
  "indikator": "Meningkatnya pemahaman masyarakat mengenai penggunaan obat secara rasional, keamanan obat, serta prinsip DAGUSIBU.",
  "monitoring": "Perbandingan hasil pre-test dan post-test, observasi simulasi DAGUSIBU, dan evaluasi kemampuan peserta dalam mengenali informasi pada kemasan obat.",
  "target": "Meningkatnya literasi kesehatan masyarakat mengenai penggunaan obat secara rasional, pengenalan informasi obat, dan penerapan prinsip DAGUSIBU dalam kehidupan sehari-hari."
 },
 "GIGI CERIA": {
  "indikator": "Meningkatnya pengetahuan dan keterampilan anak dalam menjaga kesehatan gigi dan mulut serta memahami pentingnya pemeriksaan gigi secara berkala.",
  "monitoring": "Rekap hasil pemeriksaan gigi, pre-test dan post-test, observasi praktik menyikat gigi, serta evaluasi bersama guru dan tenaga kesehatan.",
  "target": "Meningkatnya pengetahuan dan keterampilan anak dalam menjaga kesehatan gigi dan mulut melalui edukasi, skrining, serta pembiasaan menyikat gigi dengan cara yang benar."
 },
 "AKSI HIDUP SEHAT": {
  "indikator": "Meningkatnya kesadaran masyarakat mengenai penerapan pola hidup sehat, aktivitas fisik, kebersihan diri, dan pemenuhan kebutuhan gizi seimbang.",
  "monitoring": "Absensi, evaluasi pemahaman melalui diskusi dan tanya jawab, observasi praktik, serta dokumentasi kegiatan dan umpan balik peserta.",
  "target": "Meningkatnya kesadaran dan partisipasi masyarakat dalam menerapkan pola hidup sehat melalui aktivitas fisik, pemenuhan gizi seimbang, dan pemanfaatan pangan lokal."
 },
 "SKINCARE DETECTIVE": {
  "indikator": "Meningkatnya literasi masyarakat, khususnya remaja, mengenai keamanan kosmetik, pengenalan kandungan produk, dan pemeriksaan legalitas produk melalui BPOM.",
  "monitoring": "Perbandingan pre-test dan post-test, observasi praktik pengecekan legalitas produk, serta evaluasi kemampuan peserta dalam mengidentifikasi informasi kosmetik.",
  "target": "Meningkatnya literasi remaja mengenai keamanan kosmetik, pengenalan kandungan produk, dan kemampuan memeriksa legalitas kosmetik melalui layanan BPOM."
 },
 "REMAJA SEHAT": {
  "indikator": "Meningkatnya pengetahuan dan kesadaran remaja mengenai kesehatan diri, kesehatan reproduksi, pola hidup sehat, serta kemampuan mengambil keputusan yang bertanggung jawab.",
  "monitoring": "Absensi peserta, pre-test dan post-test, observasi partisipasi diskusi, evaluasi pemahaman melalui kuis, serta umpan balik peserta.",
  "target": "Meningkatnya pengetahuan dan kesadaran remaja mengenai kesehatan diri, kesehatan reproduksi, dan pola hidup sehat serta terbentuknya lingkungan edukasi remaja yang suportif."
 }
};
