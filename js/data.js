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
      { judul: "Peternakan unggas di Lombok", lombok: true, teks: "Mendampingi peternak ayam KUB di Lombok Tengah menuju standar kesejahteraan hewan internasional, agar produk unggas lokal lebih bernilai dan berdaya saing." },
      { judul: "Swasembada pakan di Kabupaten Sleman", teks: "Memimpin program pemanfaatan limbah peternakan sebagai pupuk untuk menjamin ketersediaan hijauan pakan ternak." }
    ],
    relevansi: "Beliau sudah berpengalaman mendampingi peternak di Pulau Lombok. Keahlian beliau sejalan dengan arah program di Narmada: penguatan peternakan, pakan dari limbah pertanian, serta integrasi pertanian dan peternakan untuk kemandirian ekonomi desa."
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
    { unggulan: true, kode: "SIMPUL Desa", nama: "Sistem Memetakan Pasokan Usaha Lintas Desa Keru–Mekarsari", klaster: "Saintek", lintas: ["Agro", "Soshum"], desa: "Keru & Mekarsari", sdg: [1, 8],
      teks: "Menghubungkan hasil tani Keru dengan kebutuhan bahan baku usaha pangan Mekarsari lewat peta dan direktori pemasok.",
      kegiatan: ["Pendataan bahan baku dan hasil panen", "Peta alur pasokan", "Direktori pemasok dan pembeli", "Temu usaha lintas desa"],
      sasaran: "Pelaku usaha Mekarsari, petani dan peternak Keru" },

    // SOSHUM
    { unggulan: true, kode: "GEMPITA UMKM", nama: "Gerakan Ekonomi Maju, Produktif, Tangguh UMKM", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [8, 9],
      teks: "Pendampingan pelaku usaha dari pencatatan keuangan sampai QRIS, Google Maps, dan jejaring pemasaran.",
      kegiatan: ["Pendataan UMKM dan kendala usaha", "Pelatihan cashflow, HPP, SOP, dan media sosial", "Pendampingan PIRT dan halal", "QRIS dan Google Maps untuk usaha"],
      sasaran: "UMKM pangan Mekarsari, usaha potensial Keru, pemuda" },
    { unggulan: true, kode: "SEKAR", nama: "Sinergi Edukasi, Keaksaraan, dan Akses Ruang Belajar", klaster: "Soshum", lintas: [], desa: "Keru & Mekarsari", sdg: [4, 10, 17],
      teks: "Pojok literasi lintas usia yang dikelola karang taruna dan PKK setelah KKN selesai.",
      kegiatan: ["Pembangunan pojok literasi", "Pelatihan fasilitator lokal", "Pemulihan calistung", "Jadwal dan modul pengelolaan"],
      sasaran: "Warga dengan keterbatasan literasi, karang taruna, PKK" },

    // AGRO
    { unggulan: true, kode: "SEJATI", nama: "Pemanfaatan Limbah Pertanian menjadi Ecopot, Mulsa, dan Jerami Amoniasi", klaster: "Agro", lintas: [], desa: "Keru", sdg: [2, 12, 13, 15],
      teks: "Limbah pertanian diolah menjadi EcoPot dari sabut kelapa, mulsa jerami, dan jerami amoniasi untuk pakan.",
      kegiatan: ["Demonstrasi EcoPot sabut kelapa", "Pembuatan mulsa jerami", "Pelatihan jerami amoniasi (Jermon)", "Manajemen penyimpanan"],
      sasaran: "Petani dan warga Keru" },
    { unggulan: true, kode: "KELAPA BERDAYA", nama: "Dari Kebun Kelapa menjadi Produk Pangan dan Perawatan Diri", klaster: "Agro", lintas: ["Soshum"], desa: "Keru", sdg: [8, 9, 12],
      teks: "Kelapa yang biasa dijual mentah diolah menjadi Coco Crunch (camilan) dan Coco Lipbalm (perawatan diri).",
      kegiatan: ["Demonstrasi Coco Crunch", "Demonstrasi Coco Lipbalm", "Kemasan, label, dan harga jual"],
      sasaran: "Pemuda desa, UMKM, dan pengolah kelapa" },

    // MEDIKA
    { unggulan: true, kode: "CEKAT + SIGAP", nama: "Cek Kesehatan dan Tindak Lanjut + Sosialisasi Tindakan Tanggap Darurat", klaster: "Medika", lintas: [], desa: "Keru & Mekarsari", sdg: [3, 17],
      teks: "Skrining gula darah, asam urat, kolesterol, dan tekanan darah, ditambah pelatihan pertolongan pertama lima stasiun.",
      kegiatan: ["Skrining kesehatan", "Edukasi obat dan rokok", "Arahan Cek Kesehatan Gratis", "Pelatihan P3K untuk kader"],
      sasaran: "Masyarakat, lansia, kader, karang taruna" },
    { unggulan: true, kode: "AKSI HIDUP SEHAT", nama: "Aksi Hidup Sehat", klaster: "Medika", lintas: ["Agro"], desa: "Keru & Mekarsari", sdg: [2, 3, 17],
      teks: "Senam bersama, PHBS rumah tangga, Isi Piringku berbasis pangan lokal, dan pencegahan stunting.",
      kegiatan: ["Senam sehat", "Edukasi PHBS", "Gizi seimbang pangan lokal", "Diversifikasi pangan"],
      sasaran: "Warga, ibu PKK, karang taruna" }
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

/* DETAIL PROGRAM: dampak yang diharapkan. Kunci = kode program. */
window.NN.totalProgram = { Saintek: 8, Soshum: 6, Agro: 10, Medika: 6 }; /* jumlah program sebenarnya per klaster */
window.NN.detail = {
 "TUNTAS Sampah": {
  "target": "Rumah tangga terbiasa memilah sampah, tersedia jadwal angkut dan kesepakatan iuran yang dijalankan bersama pemerintah desa."
 },
 "SIMPUL Desa": {
  "target": "Terbangunnya basis data potensi produksi dan kebutuhan pasokan usaha lintas Desa Keru–Mekarsari sebagai dasar pengembangan jejaring perdagangan dan kolaborasi ekonomi antardesa."
 },
 "GEMPITA UMKM": {
  "target": "Meningkatnya kapasitas pelaku UMKM dalam pengelolaan usaha, pencatatan keuangan, pengembangan produk, pemasaran, dan pemanfaatan teknologi digital untuk memperluas akses pasar."
 },
 "SEKAR": {
  "target": "Terbangunnya akses ruang belajar yang inklusif dan berkelanjutan serta meningkatnya partisipasi masyarakat dalam kegiatan edukasi dan pengembangan literasi."
 },
 "SEJATI": {
  "target": "Dihasilkan produk olahan berbahan serabut dan jerami yang memiliki nilai tambah sebagai langkah reduksi dan pemanfaatan limbah pertanian."
 },
 "KELAPA BERDAYA": {
  "target": "Dihasilkannya produk pangan dan perawatan diri berbahan dasar kelapa serta meningkatnya keterampilan masyarakat dalam mengembangkan potensi kelapa menjadi produk bernilai tambah."
 },
 "CEKAT + SIGAP": {
  "target": "Meningkatnya kesadaran masyarakat terhadap pemeriksaan kesehatan berkala serta keterampilan dasar kader dan masyarakat dalam melakukan pertolongan pertama pada kondisi darurat."
 },
 "AKSI HIDUP SEHAT": {
  "target": "Meningkatnya kesadaran dan partisipasi masyarakat dalam menerapkan pola hidup sehat melalui aktivitas fisik, pemenuhan gizi seimbang, dan pemanfaatan pangan lokal."
 }
};
