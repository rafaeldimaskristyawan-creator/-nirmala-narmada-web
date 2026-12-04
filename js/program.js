/* Nirmala Narmada — halaman detail program kerja (?program=kode).
   Isi program diambil dari js/data.js (program + detail). Demo "Coba sendiri" ada di bagian DEMOS. */
{
  const D = window.NN;
  const X = () => window.NNX;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = k => k.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pd = $("#pd"), body = $("#pdBody"), scroller = $("#pdScroll");
  const tahapNama = ["Educate", "Empower", "Advocate", "Advocate"];
  let cur = -1, lastFocus = null, tocIO = null;

  /* ================= DEMO "COBA SENDIRI" ================= */
  const DEMOS = {
    "TUNTAS Sampah": {
      judul: "Pilah sampah ini",
      ket: "Ketuk satu sampah, lalu pilih tong yang tepat. Begini latihan pemilahan yang akan kami bawa ke rumah tangga.",
      html: `<div class="dm-sort"><div class="dm-items" id="dmItems"></div>
        <div class="dm-bins"><button data-b="o" class="bin o">Organik<small>sisa makanan, daun</small></button><button data-b="a" class="bin a">Anorganik<small>plastik, kaleng, kertas</small></button><button data-b="r" class="bin r">Residu / B3<small>baterai, popok</small></button></div>
        <p class="dm-out" id="dmOut">Pilih satu sampah dulu.</p></div>`,
      init(root) {
        const items = [["Kulit pisang", "o"], ["Botol plastik", "a"], ["Baterai bekas", "r"], ["Daun kering", "o"], ["Kaleng minuman", "a"], ["Sisa nasi", "o"], ["Kardus", "a"], ["Popok sekali pakai", "r"]];
        let sel = null, skor = 0, sisa = items.length;
        $("#dmItems", root).innerHTML = items.map(([n, b], i) => `<button data-i="${i}" data-b="${b}">${n}</button>`).join("");
        root.addEventListener("click", e => {
          const it = e.target.closest(".dm-items button"), bin = e.target.closest(".bin");
          if (it && !it.disabled) { $$(".dm-items button", root).forEach(x => x.classList.toggle("sel", x === it)); sel = it; $("#dmOut", root).textContent = `“${it.textContent}” dipilih. Masuk ke tong mana?`; }
          if (bin && sel) {
            const ok = sel.dataset.b === bin.dataset.b; if (ok) skor++;
            sel.disabled = true; sel.classList.remove("sel"); sel.classList.add(ok ? "ok" : "no"); sisa--;
            $("#dmOut", root).textContent = (ok ? "Tepat! " : "Belum tepat. ") + (sisa ? `Sisa ${sisa} sampah.` : `Selesai: ${skor} dari ${items.length} benar.`);
            sel = null;
          }
        });
      }
    },
    "PELITA Desa": {
      judul: "Atur lampu jalan desa",
      ket: "Geser jumlah lampu tenaga surya di ruas jalan 300 meter dan lihat seberapa banyak bagian jalan yang terang. Ilustrasi sederhana, bukan hasil kajian.",
      html: `<div class="dm-road"><svg viewBox="0 0 600 120" id="dmRoad"><rect x="0" y="70" width="600" height="34" rx="6" fill="#2b3446"/><g id="dmGlow"></g><g id="dmPoles"></g><path d="M0 87 H600" stroke="#ffd46b" stroke-dasharray="14 12" stroke-width="2" opacity=".5"/></svg>
        <label>Jumlah lampu <input type="range" id="dmN" min="1" max="10" value="3"> <b id="dmNv">3</b></label><p class="dm-out" id="dmOut"></p></div>`,
      init(root) {
        const draw = () => {
          const n = +$("#dmN", root).value, gap = 600 / n, r = 38; let lit = 0;
          $("#dmNv", root).textContent = n;
          $("#dmPoles", root).innerHTML = Array.from({ length: n }, (_, i) => { const x = gap * (i + .5); return `<rect x="${x - 2}" y="18" width="4" height="52" fill="#9aa4b5"/><rect x="${x - 12}" y="12" width="24" height="7" rx="2" fill="#4a90d9"/><circle cx="${x}" cy="22" r="5" fill="#fff4c2"/>`; }).join("");
          $("#dmGlow", root).innerHTML = Array.from({ length: n }, (_, i) => { const x = gap * (i + .5); return `<ellipse cx="${x}" cy="88" rx="${r * 1.6}" ry="26" fill="url(#g)" />`; }).join("") + `<defs><radialGradient id="g"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>`;
          for (let x = 0; x < 600; x += 5) if (Array.from({ length: n }, (_, i) => Math.abs(x - gap * (i + .5)) < r * 1.6).some(Boolean)) lit += 5;
          $("#dmOut", root).textContent = `Sekitar ${Math.round(lit / 6)}% ruas terang. Jarak antarlampu ±${Math.round(300 / n)} m.`;
        };
        $("#dmN", root).addEventListener("input", draw); draw();
      }
    },
    "SIRAM": {
      judul: "Cek tanda air sumur",
      ket: "Centang yang kamu temui pada air sumur di rumah. Hasilnya hanya pengingat awal; kepastian kualitas air butuh uji laboratorium.",
      html: `<div class="dm-check"><label><input type="checkbox" data-w="2"> Air keruh atau berwarna</label><label><input type="checkbox" data-w="2"> Berbau</label><label><input type="checkbox" data-w="2"> Berasa aneh</label><label><input type="checkbox" data-w="2"> Jarak sumur ke septic tank kurang dari 10 meter</label><label><input type="checkbox" data-w="1"> Sumur tidak bertutup atau dindingnya retak</label><label><input type="checkbox" data-w="1"> Ada warga sering diare setelah memakai air ini</label>
        <div class="dm-meter"><i id="dmBar"></i></div><p class="dm-out" id="dmOut">Belum ada tanda yang dicentang.</p></div>`,
      init(root) {
        const upd = () => {
          const w = $$("input:checked", root).reduce((a, b) => a + +b.dataset.w, 0);
          $("#dmBar", root).style.width = Math.min(100, w * 12.5) + "%";
          $("#dmBar", root).style.background = w >= 4 ? "#C8203F" : w >= 2 ? "#E89C66" : "#3F8C83";
          $("#dmOut", root).textContent = w === 0 ? "Belum ada tanda yang dicentang." : w >= 4 ? "Banyak tanda risiko. Air sebaiknya diuji dan dimasak matang sebelum diminum." : "Ada tanda yang perlu diperhatikan. Tim SIRAM akan membantu mengukur air sumur warga.";
        };
        root.addEventListener("change", upd);
      }
    },
    "SIMPUL Desa": {
      judul: "Ikuti jalur pasokan",
      ket: "Pilih hasil dari Keru dan lihat ke mana ia bisa mengalir: diolah di Mekarsari, lalu dijual ke Mataram.",
      html: `<div class="dm-flow"><div class="dm-pick" id="dmPick"></div><div class="dm-lane"><div><small>Keru · hulu</small><b id="f1"></b></div><span>→</span><div><small>Mekarsari · olahan</small><b id="f2"></b></div><span>→</span><div><small>Mataram · pasar</small><b id="f3"></b></div></div></div>`,
      init(root) {
        const d = { Padi: ["Beras dan tepung", "Kue tradisional, kerupuk", "Toko oleh-oleh, warung"], Kelapa: ["Daging dan minyak kelapa", "Camilan kelapa, olahan pangan", "Pasar dan toko kue"], "Ternak kecil": ["Telur dan daging", "Lauk olahan, abon", "Rumah makan, pasar"], "Sabut kelapa": ["Serat sabut", "Pot sabut (EcoPot), media tanam", "Toko tanaman"] };
        $("#dmPick", root).innerHTML = Object.keys(d).map((k, i) => `<button aria-pressed="${i === 0}" data-k="${k}">${k}</button>`).join("");
        const show = k => { [1, 2, 3].forEach(i => { const b = $("#f" + i, root); b.classList.remove("fade"); void b.offsetWidth; b.textContent = d[k][i - 1]; b.classList.add("fade"); b.style.animationDelay = (i - 1) * .15 + "s"; }); $$("#dmPick button", root).forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k)); };
        root.addEventListener("click", e => { const b = e.target.closest("#dmPick button"); if (b) show(b.dataset.k); }); show("Padi");
      }
    },
    "KELAPA BERDAYA": {
      judul: "Satu kelapa, banyak produk",
      ket: "Ketuk bagian kelapa untuk melihat olahan yang dikembangkan bersama klaster lain.",
      html: `<div class="dm-coco"><img src="assets/img/fig/kelapa.webp" alt="" class="dm-cimg"><div class="dm-parts" id="dmParts"></div><p class="dm-out" id="dmOut">Pilih salah satu bagian.</p></div>`,
      init(root) {
        const parts = { "Daging buah": "Coco Crunch, camilan renyah untuk usaha PKK dan pemuda.", "Minyak": "Coco Lipbalm, produk perawatan diri dari minyak kelapa.", "Sabut": "EcoPot dan media tanam (program SEJATI).", "Tempurung & sabut": "Briket untuk bahan bakar (GEMATER 2.0)." };
        $("#dmParts", root).innerHTML = Object.keys(parts).map(k => `<button data-k="${k}">${k}</button>`).join("");
        root.addEventListener("click", e => { const b = e.target.closest("#dmParts button"); if (!b) return; $$("#dmParts button", root).forEach(x => x.classList.toggle("on", x === b)); $("#dmOut", root).textContent = parts[b.dataset.k]; });
      }
    },
    "CEKAT + SIGAP": {
      judul: "Hitung IMT",
      ket: "Indeks Massa Tubuh untuk orang dewasa, dengan kategori Kementerian Kesehatan RI. Bukan diagnosis; konsultasikan hasilnya dengan tenaga kesehatan.",
      html: `<div class="dm-imt"><label>Berat badan (kg)<input type="number" id="dmBB" min="20" max="250" value="60"></label><label>Tinggi badan (cm)<input type="number" id="dmTB" min="100" max="230" value="160"></label>
        <div class="dm-scale"><span style="--c:#4a90d9">Kurus</span><span style="--c:#3F8C83">Normal</span><span style="--c:#E89C66">Gemuk</span><span style="--c:#C8203F">Obesitas</span><i id="dmPin"></i></div><p class="dm-out" id="dmOut"></p></div>`,
      init(root) {
        const upd = () => {
          const bb = +$("#dmBB", root).value, tb = +$("#dmTB", root).value / 100;
          if (!bb || !tb) return; const imt = bb / (tb * tb);
          const kat = imt < 18.5 ? "kurus" : imt <= 25 ? "normal" : imt <= 27 ? "gemuk" : "obesitas";
          const pos = Math.max(2, Math.min(98, (imt - 14) / (32 - 14) * 100));
          $("#dmPin", root).style.left = pos + "%";
          $("#dmOut", root).textContent = `IMT ${imt.toFixed(1)}, kategori ${kat}.`;
        };
        root.addEventListener("input", upd); upd();
      }
    },
    "GIGI CERIA": {
      judul: "Sikat gigi dua menit",
      ket: "Tekan mulai dan ikuti bagian gigi yang menyala, masing-masing 30 detik.",
      html: `<div class="dm-brush"><div class="dm-mouth"><span>Atas kiri</span><span>Atas kanan</span><span>Bawah kiri</span><span>Bawah kanan</span></div><b id="dmT">2:00</b><button class="btn btn-jingga sm" id="dmGo">Mulai</button></div>`,
      init(root) {
        let t = null, left = 120;
        const q = $$(".dm-mouth span", root), fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
        $("#dmGo", root).onclick = () => {
          clearInterval(t); left = 120; $("#dmGo", root).textContent = "Ulang";
          const tick = () => { $("#dmT", root).textContent = fmt(left); const k = Math.min(3, Math.floor((120 - left) / 30)); q.forEach((x, i) => x.classList.toggle("on", i === k && left > 0)); if (left <= 0) { clearInterval(t); $("#dmT", root).textContent = "Selesai!"; } left--; };
          tick(); t = setInterval(tick, 1000);
        };
      }
    },
    "CERMAT": {
      judul: "DAGUSIBU",
      ket: "Empat langkah mengelola obat di rumah. Ketuk tiap kartu.",
      html: `<div class="dm-flip">${[["DApatkan", "Beli obat di apotek atau fasilitas kesehatan resmi."], ["GUnakan", "Ikuti aturan pakai, dosis, dan waktu minum sesuai petunjuk."], ["SImpan", "Simpan di tempat sejuk, kering, terhindar dari sinar matahari dan jangkauan anak."], ["BUang", "Rusak dan pisahkan dari kemasan sebelum dibuang; jangan dibuang utuh."]].map(([a, b]) => `<button><span class="f">${a}</span><span class="b">${b}</span></button>`).join("")}</div>`,
      init(root) { root.addEventListener("click", e => { const b = e.target.closest(".dm-flip button"); if (b) b.classList.toggle("on"); }); }
    },
    "GIZTARA": { ref: "isi-piringku" },
    "isi-piringku": {
      judul: "Isi Piringku",
      ket: "Ketuk bagian piring untuk melihat porsi anjuran sekali makan dari Kementerian Kesehatan RI.",
      html: `<div class="dm-plate"><svg viewBox="0 0 200 200" id="dmPlate"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#e7dcc0" stroke-width="4"/>
        <path data-p="0" d="M100 100 L100 8 A92 92 0 0 1 192 100 Z" fill="#5DBB8E"/><path data-p="1" d="M100 100 L192 100 A92 92 0 0 1 100 192 Z" fill="#E8607C"/>
        <path data-p="2" d="M100 100 L100 192 A92 92 0 0 1 8 100 Z" fill="#E6C35C"/><path data-p="3" d="M100 100 L8 100 A92 92 0 0 1 100 8 Z" fill="#E89C66"/></svg>
        <p class="dm-out" id="dmOut">Ketuk salah satu bagian piring.</p></div>`,
      init(root) {
        const t = ["Sayur: porsi terbesar di separuh piring.", "Buah: melengkapi separuh piring bersama sayur.", "Makanan pokok: nasi, jagung, atau ubi, sekitar sepertiga piring.", "Lauk pauk: protein hewani dan nabati seperti telur, ikan, tahu."];
        root.addEventListener("click", e => { const p = e.target.closest("path"); if (!p) return; $$("path", root).forEach(x => x.style.opacity = x === p ? 1 : .45); $("#dmOut", root).textContent = t[+p.dataset.p]; });
      }
    },
    "GEMATER": {
      judul: "Benar atau salah?",
      ket: "Kuis singkat biosekuriti kandang.",
      html: `<div class="dm-quiz" id="dmQ"></div>`,
      init(root) {
        const qs = [["Kandang perlu dibersihkan dan didisinfeksi secara rutin.", true], ["Ayam yang sakit sebaiknya tetap dicampur dengan ayam sehat.", false], ["Vaksin ND membantu mencegah penyakit tetelo pada ayam.", true], ["Bangkai ternak boleh dibuang ke sungai.", false]];
        let i = 0, s = 0;
        const show = () => { $("#dmQ", root).innerHTML = i < qs.length ? `<p>${i + 1}/${qs.length} · ${qs[i][0]}</p><div><button data-a="1">Benar</button><button data-a="0">Salah</button></div>` : `<p>Skor ${s}/${qs.length}. ${s === qs.length ? "Mantap!" : "Ayo ikut penyuluhan GEMATER."}</p><div><button data-r>Ulang</button></div>`; };
        root.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.r != null) { i = s = 0; return show(); } if ((b.dataset.a === "1") === qs[i][1]) s++; i++; show(); });
        show();
      }
    }
  };
  /* ---- prototipe tambahan: semua program punya gambaran ---- */
  const chips = (arr, cls = "") => arr.map((t, i) => `<button class="${cls}" data-i="${i}">${t}</button>`).join("");
  const quiz = (root, qs, okText = ["Benar", "Salah"]) => {
    let i = 0, s = 0; const box = $(".dm-quiz", root);
    const show = () => { box.innerHTML = i < qs.length ? `<p><span class="qn">${i + 1}/${qs.length}</span> ${qs[i][0]}</p><div><button data-a="1">${okText[0]}</button><button data-a="0">${okText[1]}</button></div><p class="dm-out" id="qf"></p>` : `<p class="pop">Skor ${s}/${qs.length} ${s === qs.length ? "🎉" : ""}</p><div><button data-r>Ulang</button></div>`; };
    box.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.r != null) { i = s = 0; return show(); }
      const ok = (b.dataset.a === "1") === qs[i][1]; if (ok) s++;
      b.classList.add(ok ? "ok" : "no"); $("#qf", box).textContent = (ok ? "Tepat. " : "Kurang tepat. ") + (qs[i][2] || "");
      $$("button", box).forEach(x => x.disabled = true); setTimeout(() => { i++; show(); }, 1400);
    });
    show();
  };
  Object.assign(DEMOS, {
    "LENTERA PMI": {
      judul: "Dasbor keluarga pekerja migran",
      ket: "Begini kira-kira peta data yang akan diserahkan ke desa. Angka di bawah adalah data contoh, bukan hasil survei.",
      html: `<div class="dm-dash"><div class="dm-tabs" id="dmTab">${chips(["Jumlah keluarga", "Tujuan negara", "Kebutuhan"], "")}</div><div class="dm-bars" id="dmBars"></div><p class="pd-note">Data contoh untuk ilustrasi.</p></div>`,
      init(root) {
        const sets = [[["Dusun A", 42], ["Dusun B", 31], ["Dusun C", 27], ["Dusun D", 18]], [["Malaysia", 55], ["Arab Saudi", 24], ["Taiwan", 12], ["Lainnya", 9]], [["Literasi keuangan", 46], ["Pendampingan anak", 30], ["Usaha keluarga", 24]]];
        const show = k => { $$("#dmTab button", root).forEach((b, j) => b.classList.toggle("on", j === k)); const max = Math.max(...sets[k].map(x => x[1]));
          $("#dmBars", root).innerHTML = sets[k].map(([n, v], j) => `<div class="bar"><span>${n}</span><i style="--w:${v / max * 100}%;animation-delay:${j * .08}s"></i><b>${v}${k ? "%" : ""}</b></div>`).join(""); };
        root.addEventListener("click", e => { const b = e.target.closest("#dmTab button"); if (b) show(+b.dataset.i); }); show(0);
      }
    },
    "JENDELA Narmada": {
      judul: "Pratinjau etalase desa",
      ket: "Contoh tampilan etalase digital Keru–Mekarsari di ponsel warga. Ketuk tab untuk berpindah isi.",
      html: `<div class="dm-phone"><div class="scr"><div class="ph-top"><b>Jendela Narmada</b><small>Keru · Mekarsari</small></div><div class="dm-tabs" id="dmTab">${chips(["Produk", "Potensi", "Program"])}</div><div class="ph-list" id="dmList"></div></div></div>`,
      init(root) {
        const d = [[["🍘", "Keripik singkong", "UMKM Mekarsari"], ["🥥", "Coco Crunch", "PKK Keru"], ["🍪", "Kue tradisional", "UMKM Mekarsari"]], [["🌾", "Sawah 106,42 ha", "Keru"], ["🌴", "Kelapa 97,59 ha", "Keru"], ["🏭", "50 usaha pangan", "Mekarsari"]], [["♻️", "TUNTAS Sampah", "Saintek"], ["🧑‍🌾", "SEJATI", "Agro"], ["🩺", "CEKAT + SIGAP", "Medika"]]];
        const show = k => { $$("#dmTab button", root).forEach((b, j) => b.classList.toggle("on", j === k)); $("#dmList", root).innerHTML = d[k].map(([e, a, b], j) => `<div class="it" style="animation-delay:${j * .08}s"><span>${e}</span><div><b>${a}</b><small>${b}</small></div></div>`).join(""); };
        root.addEventListener("click", e => { const b = e.target.closest("#dmTab button"); if (b) show(+b.dataset.i); }); show(0);
      }
    },
    "WASPADA Desa": {
      judul: "Siapkan tas siaga",
      ket: "Pilih barang yang perlu ada di tas siaga keluarga. Nomor darurat nasional: 112.",
      html: `<div class="dm-bag"><div class="dm-items" id="dmItems"></div><div class="bag"><span id="dmBag">0</span><small>barang penting</small></div><p class="dm-out" id="dmOut">Pilih barang yang menurutmu penting.</p></div>`,
      init(root) {
        const it = [["Senter dan baterai", 1], ["Air minum", 1], ["Obat-obatan pribadi", 1], ["Salinan dokumen penting", 1], ["Peluit", 1], ["Televisi", 0], ["Makanan tahan lama", 1], ["Bantal besar", 0]];
        const good = it.filter(x => x[1]).length; let n = 0;
        $("#dmItems", root).innerHTML = it.map(([t, g], i) => `<button data-g="${g}">${t}</button>`).join("");
        root.addEventListener("click", e => { const b = e.target.closest("#dmItems button"); if (!b || b.disabled) return; b.disabled = true;
          if (b.dataset.g === "1") { n++; b.classList.add("ok"); $("#dmBag", root).textContent = n; $(".bag", root).classList.remove("bump"); void root.offsetWidth; $(".bag", root).classList.add("bump"); } else b.classList.add("no");
          $("#dmOut", root).textContent = n === good ? "Tas siaga lengkap! Simpan di dekat pintu keluar." : b.dataset.g === "1" ? `Bagus. ${good - n} barang penting lagi.` : "Barang itu tidak perlu dibawa saat darurat."; });
      }
    },
    "PUGAR Desa": {
      judul: "Sebelum dan sesudah",
      ket: "Geser garis di tengah untuk membandingkan fasilitas sebelum dan sesudah dipugar. Ilustrasi.",
      html: `<div class="dm-ba" id="dmBA"><svg viewBox="0 0 600 280" class="after"><rect width="600" height="280" fill="#cfe9f7"/><rect y="210" width="600" height="70" fill="#7cc576"/><path d="M150 120 L300 50 L450 120 Z" fill="#c0392b"/><rect x="170" y="120" width="260" height="100" fill="#f6d7a7"/><rect x="200" y="140" width="60" height="80" fill="#8b5a2b"/><rect x="300" y="140" width="100" height="50" fill="#bfe3ff" stroke="#fff" stroke-width="4"/><text x="300" y="112" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">BALAI WARGA</text><circle cx="520" cy="60" r="28" fill="#ffd54f"/></svg>
        <div class="before-w" id="dmW"><svg viewBox="0 0 600 280" class="before"><rect width="600" height="280" fill="#c9c4b8"/><rect y="210" width="600" height="70" fill="#a39a7f"/><path d="M150 120 L300 50 L450 120 Z" fill="#6b5e57"/><path d="M290 60 L330 90" stroke="#333" stroke-width="4"/><rect x="170" y="120" width="260" height="100" fill="#a8998a"/><rect x="200" y="140" width="60" height="80" fill="#5a4636"/><rect x="300" y="140" width="100" height="50" fill="#777" /><path d="M300 140 L400 190 M400 140 L300 190" stroke="#555" stroke-width="3"/><path d="M180 200 q20 -20 40 0" stroke="#5a4b3e" stroke-width="3" fill="none"/></svg></div>
        <input type="range" id="dmR" min="0" max="100" value="50" aria-label="Geser perbandingan"><span class="lbl l">Sebelum</span><span class="lbl r">Sesudah</span></div>`,
      init(root) { const r = $("#dmR", root), w = $("#dmW", root), box = $("#dmBA", root); const fit = () => $("svg", w).style.width = box.offsetWidth + "px"; const u = () => w.style.width = r.value + "%"; r.addEventListener("input", u); addEventListener("resize", fit); requestAnimationFrame(fit); u(); }
    },
    "GEMPITA UMKM": {
      judul: "Rancang kemasanmu",
      ket: "Isi nama produk dan pilih warna. Kemasan langsung berubah, lengkap dengan bagian wajib seperti nomor PIRT dan label halal (contoh).",
      html: `<div class="dm-pack"><div class="ctl"><label>Nama produk<input id="pkN" value="Keripik Mekar" maxlength="22"></label><label>Rasa<input id="pkR" value="Balado" maxlength="16"></label><div class="sw" id="pkC">${["#B86226", "#1f7a5a", "#C8203F", "#0D3473", "#D9B46A"].map((c, i) => `<button style="--c:${c}" data-c="${c}" class="${i ? "" : "on"}" aria-label="Warna ${i + 1}"></button>`).join("")}</div></div>
        <div class="pack" id="pk"><div class="pk-top"></div><b id="pkNv"></b><span id="pkRv"></span><div class="em">🍘</div><div class="ft"><small>P-IRT No. 2XXXXXXXXXXXX-XX</small><small class="hl">HALAL</small><small>Netto 100 g</small></div></div></div>`,
      init(root) {
        const u = () => { $("#pkNv", root).textContent = $("#pkN", root).value || "Nama produk"; $("#pkRv", root).textContent = "Rasa " + ($("#pkR", root).value || "-"); };
        root.addEventListener("input", u);
        root.addEventListener("click", e => { const b = e.target.closest("#pkC button"); if (!b) return; $$("#pkC button", root).forEach(x => x.classList.toggle("on", x === b)); $("#pk", root).style.setProperty("--pc", b.dataset.c); $("#pk", root).classList.remove("spin"); void root.offsetWidth; $("#pk", root).classList.add("spin"); });
        $("#pk", root).style.setProperty("--pc", "#B86226"); u();
      }
    },
    "SULUH": {
      judul: "Aman atau bahaya?",
      ket: "Latihan keamanan digital dan literasi keuangan untuk remaja.",
      html: `<div class="dm-quiz"></div>`,
      init(root) { quiz(root, [["Memberikan kode OTP kepada orang yang mengaku petugas bank.", false, "Kode OTP tidak boleh diberikan kepada siapa pun."], ["Memakai kata sandi berbeda untuk tiap akun.", true, "Satu sandi bocor tidak membuka semua akun."], ["Mengecek ciri keaslian uang Rupiah dengan dilihat, diraba, diterawang.", true, "Itu cara 3D yang dianjurkan Bank Indonesia."], ["Mengunduh aplikasi pinjaman dari tautan pesan berantai.", false, "Pastikan layanan pinjaman terdaftar dan diawasi OJK."]], ["Aman", "Bahaya"]); }
    },
    "SEKAR": {
      judul: "Susun suku kata",
      ket: "Contoh permainan calistung di Pojok Literasi. Ketuk suku kata sesuai urutan untuk membentuk kata.",
      html: `<div class="dm-syl"><div class="pic" id="syP"></div><div class="slot" id="syS"></div><div class="dm-items" id="syB"></div><p class="dm-out" id="dmOut"></p></div>`,
      init(root) {
        const W = [["🌾", ["PA", "DI"]], ["🥥", ["KE", "LA", "PA"]], ["🐔", ["A", "YAM"]], ["📖", ["BU", "KU"]]]; let w = 0, got = [];
        const show = () => { const [e, s] = W[w]; got = []; $("#syP", root).textContent = e; $("#syS", root).innerHTML = s.map(() => "<span>_</span>").join(""); $("#syB", root).innerHTML = [...s, "MA", "TI"].sort(() => Math.random() - .5).map(x => `<button>${x}</button>`).join(""); $("#dmOut", root).textContent = ""; };
        root.addEventListener("click", e => { const b = e.target.closest("#syB button"); if (!b) return; const s = W[w][1];
          if (b.textContent === s[got.length]) { got.push(b.textContent); b.disabled = true; b.classList.add("ok"); $$("#syS span", root)[got.length - 1].textContent = b.textContent;
            if (got.length === s.length) { $("#dmOut", root).textContent = `Hebat! ${s.join("")} 🎉`; setTimeout(() => { w = (w + 1) % W.length; show(); }, 1300); } }
          else { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); } });
        show();
      }
    },
    "PENDAR": {
      judul: "Kapan boleh menikah menurut hukum?",
      ket: "Undang-Undang Nomor 16 Tahun 2019 menetapkan usia minimal menikah 19 tahun bagi perempuan dan laki-laki.",
      html: `<div class="dm-age"><label>Tahun lahir <input type="number" id="agY" min="1990" max="2026" value="2011"></label><div class="age-bar"><i id="agI"></i><span class="m19">19 th</span></div><p class="dm-out" id="dmOut"></p></div>`,
      init(root) {
        const u = () => { const y = +$("#agY", root).value; if (!y) return; const now = 2027, age = now - y, ok = y + 19;
          $("#agI", root).style.width = Math.min(100, age / 25 * 100) + "%"; $("#agI", root).style.background = age >= 19 ? "#3F8C83" : "#E89C66";
          $("#dmOut", root).textContent = `Pada 2027 berusia sekitar ${age} tahun. Usia minimal menikah tercapai pada ${ok}. ${age < 19 ? "Saatnya fokus sekolah dan mengembangkan diri." : ""}`; };
        root.addEventListener("input", u); u();
      }
    },
    "LENTERA": {
      judul: "Paket kesetaraan mana yang cocok?",
      ket: "Pilih pendidikan terakhir yang sudah ditamatkan. Pendidikan kesetaraan diselenggarakan oleh PKBM.",
      html: `<div class="dm-pick" id="lpP">${chips(["Belum tamat SD", "Tamat SD", "Tamat SMP", "Tamat SMA"])}</div><div class="dm-card" id="lpO"><b>Pilih salah satu.</b></div>`,
      init(root) {
        const o = [["Paket A", "setara SD"], ["Paket B", "setara SMP"], ["Paket C", "setara SMA"], ["Lanjut kuliah atau kursus", "sudah setara SMA"]];
        root.addEventListener("click", e => { const b = e.target.closest("#lpP button"); if (!b) return; $$("#lpP button", root).forEach(x => x.setAttribute("aria-pressed", x === b)); const [a, c] = o[+b.dataset.i]; const el = $("#lpO", root); el.classList.remove("pop"); void el.offsetWidth; el.innerHTML = `<small>Rekomendasi</small><b>${a}</b><span>${c}</span>`; el.classList.add("pop"); });
      }
    },
    "TANGKAS": {
      judul: "Buat CV satu halaman",
      ket: "Isi nama dan pilih keterampilan. Ini gambaran latihan CV di kelas TANGKAS.",
      html: `<div class="dm-cv"><div class="ctl"><label>Nama<input id="cvN" value="Lalu Rizki" maxlength="24"></label><label>Cita-cita kerja<input id="cvJ" value="Staf produksi pangan" maxlength="30"></label><div class="dm-items" id="cvS">${["Disiplin", "Kerja tim", "Microsoft Excel", "Desain Canva", "Melayani pelanggan", "Mengemas produk"].map(x => `<button>${x}</button>`).join("")}</div></div>
        <div class="cv"><div class="av" id="cvA">LR</div><b id="cvNv"></b><span id="cvJv"></span><hr><small>KETERAMPILAN</small><div class="tags" id="cvT"><em>Pilih keterampilan</em></div></div></div>`,
      init(root) {
        const u = () => { const n = $("#cvN", root).value || "Nama"; $("#cvNv", root).textContent = n; $("#cvJv", root).textContent = $("#cvJ", root).value; $("#cvA", root).textContent = n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase(); const sel = $$("#cvS button.on", root).map(b => b.textContent); $("#cvT", root).innerHTML = sel.length ? sel.map(x => `<span>${x}</span>`).join("") : "<em>Pilih keterampilan</em>"; };
        root.addEventListener("input", u); root.addEventListener("click", e => { const b = e.target.closest("#cvS button"); if (b) { b.classList.toggle("on"); u(); } }); u();
      }
    },
    "SEJATI": {
      judul: "Limbah jadi apa?",
      ket: "Pilih limbah pertanian dan lihat produk yang bisa dibuat warga Keru.",
      html: `<div class="dm-trans"><div class="dm-pick" id="sjP">${chips(["Jerami padi", "Sabut kelapa"])}</div><div class="dm-morph" id="sjO"></div></div>`,
      init(root) {
        const d = [[["🌾", "Mulsa jerami", "Menjaga kelembapan tanah"], ["🐐", "Jerami amoniasi", "Pakan ternak lebih bernilai"]], [["🪴", "EcoPot", "Pot semai pengganti plastik"], ["🧱", "Media tanam", "Serat sabut untuk tanaman"]]];
        const show = k => { $$("#sjP button", root).forEach((b, j) => b.setAttribute("aria-pressed", j === k)); $("#sjO", root).innerHTML = `<div class="src">${k ? "🥥" : "🌾"}<small>${k ? "Sabut kelapa" : "Jerami padi"}</small></div><div class="arr">→</div>` + d[k].map(([e, a, b], j) => `<div class="out" style="animation-delay:${.15 + j * .15}s">${e}<b>${a}</b><small>${b}</small></div>`).join(""); };
        root.addEventListener("click", e => { const b = e.target.closest("#sjP button"); if (b) show(+b.dataset.i); }); show(0);
      }
    },
    "KompoSmart": {
      judul: "Ember kompos bertingkat",
      ket: "Geser minggu untuk melihat sampah organik berubah menjadi pupuk padat (POP) dan cair (POC). Ilustrasi proses.",
      html: `<div class="dm-comp"><div class="bucket"><div class="lyr" id="kmL"></div><div class="tap" id="kmT"></div></div><div><label>Minggu ke-<b id="kmW">0</b><input type="range" id="kmR" min="0" max="6" value="0"></label><p class="dm-out" id="dmOut"></p></div></div>`,
      init(root) {
        const st = ["Sampah sayur dan buah dimasukkan, ditambah agen hayati.", "Mulai terurai; cairan lindi menetes ke ember bawah.", "Suhu naik, mikroba bekerja aktif.", "Bahan makin gelap dan remah.", "POC siap dipanen dari keran bawah.", "Kompos hampir matang, aroma tanah.", "POP siap dipakai untuk tanaman."];
        const col = ["#7cb342", "#8d9b3f", "#8a7a3a", "#6d5a33", "#5a4630", "#4a3a2a", "#3d2f22"];
        const u = () => { const w = +$("#kmR", root).value; $("#kmW", root).textContent = w; $("#kmL", root).style.background = col[w]; $("#kmL", root).style.height = (90 - w * 6) + "%"; $("#kmT", root).classList.toggle("drip", w >= 1); $("#dmOut", root).textContent = st[w]; };
        root.addEventListener("input", u); u();
      }
    },
    "TANI CILIK": {
      judul: "Kawan atau lawan petani?",
      ket: "Kuis serangga untuk anak-anak di sekolah alam TANI CILIK.",
      html: `<div class="dm-quiz"></div>`,
      init(root) { quiz(root, [["🐞 Kumbang koksi (kepik)", true, "Kepik memangsa kutu daun, jadi kawan petani."], ["🦗 Wereng batang cokelat", false, "Wereng mengisap batang padi."], ["🐝 Lebah", true, "Lebah membantu penyerbukan."], ["🐛 Ulat grayak", false, "Ulat grayak memakan daun tanaman."], ["🪰 Capung", true, "Capung memangsa serangga hama."]], ["Kawan", "Lawan"]); }
    },
    "VERTI GREEN HEROES": {
      judul: "Tanam di botol bekas",
      ket: "Ketuk tiap pot botol untuk menanam sayur. Perkiraan panen untuk budidaya pekarangan.",
      html: `<div class="dm-verti"><div class="rack" id="vgR">${Array.from({ length: 6 }, (_, i) => `<button data-i="${i}"><span>＋</span></button>`).join("")}</div><div><div class="dm-pick" id="vgP">${chips(["🥬 Sawi", "🌿 Kangkung", "🥗 Selada"])}</div><p class="dm-out" id="dmOut">Pilih sayur, lalu ketuk pot.</p></div></div>`,
      init(root) {
        const veg = [["🥬", "Sawi", "±4–5 minggu"], ["🌿", "Kangkung", "±3–4 minggu"], ["🥗", "Selada", "±4–6 minggu"]]; let pick = 0;
        $$("#vgP button", root)[0].setAttribute("aria-pressed", true);
        root.addEventListener("click", e => { const p = e.target.closest("#vgP button"); if (p) { pick = +p.dataset.i; $$("#vgP button", root).forEach(x => x.setAttribute("aria-pressed", x === p)); }
          const b = e.target.closest("#vgR button"); if (b) { b.innerHTML = `<span class="grow">${veg[pick][0]}</span>`; const n = $$("#vgR .grow", root).length; $("#dmOut", root).textContent = `${veg[pick][1]} ditanam, panen ${veg[pick][2]}. ${n}/6 pot terisi.`; } });
      }
    },
    "TANAM CERDAS": {
      judul: "Urutkan langkah PHT",
      ket: "Pengendalian Hama Terpadu: ketuk langkah sesuai urutan yang benar.",
      html: `<div class="dm-order"><div class="dm-items" id="phB"></div><ol id="phO"></ol><p class="dm-out" id="dmOut"></p></div>`,
      init(root) {
        const L = ["Budidaya tanaman sehat", "Pengamatan rutin di lahan", "Lestarikan musuh alami dan refugia", "Pestisida sebagai pilihan terakhir, dosis tepat"]; let n = 0;
        $("#phB", root).innerHTML = L.map((t, i) => [t, i]).sort(() => Math.random() - .5).map(([t, i]) => `<button data-i="${i}">${t}</button>`).join("");
        root.addEventListener("click", e => { const b = e.target.closest("#phB button"); if (!b || b.disabled) return;
          if (+b.dataset.i === n) { n++; b.disabled = true; b.classList.add("ok"); $("#phO", root).insertAdjacentHTML("beforeend", `<li class="pop">${b.textContent}</li>`); $("#dmOut", root).textContent = n === L.length ? "Urutan PHT tepat! 🎉" : ""; }
          else { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); $("#dmOut", root).textContent = "Belum urutannya. Coba yang lain."; } });
      }
    },
    "Pekarangan Pangan Bergizi": {
      judul: "Tata pekarangan rumah",
      ket: "Ketuk petak untuk berganti isi: sayur, tanaman obat keluarga (TOGA), atau budikdamber (budidaya ikan dalam ember).",
      html: `<div class="dm-yard"><div class="grid" id="ydG">${Array.from({ length: 9 }, () => `<button data-s="0"></button>`).join("")}</div><div class="tally" id="ydT"></div></div>`,
      init(root) {
        const S = [["", "Kosong"], ["🥬", "Sayur"], ["🌿", "TOGA"], ["🐟", "Budikdamber"]];
        const u = () => { const c = [0, 0, 0, 0]; $$("#ydG button", root).forEach(b => c[+b.dataset.s]++); $("#ydT", root).innerHTML = S.slice(1).map(([e, n], i) => `<div><span>${e}</span><b>${c[i + 1]}</b><small>${n}</small></div>`).join("") + `<p class="pd-note">${c[3] ? "Budikdamber: lele di ember, kangkung di atasnya." : "Coba tambahkan budikdamber."}</p>`; };
        root.addEventListener("click", e => { const b = e.target.closest("#ydG button"); if (!b) return; const s = (+b.dataset.s + 1) % 4; b.dataset.s = s; b.textContent = S[s][0]; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); u(); }); u();
      }
    },
    "Rumput Gama Umami": {
      judul: "Hitung kebutuhan hijauan",
      ket: "Perkiraan kasar: ternak membutuhkan hijauan segar sekitar 10% dari bobot badan per hari. Angka nyata bergantung jenis dan kondisi ternak.",
      html: `<div class="dm-feed"><label>🐐 Kambing (±25 kg)<input type="range" id="fdK" min="0" max="30" value="5"><b id="fdKv"></b></label><label>🐄 Sapi (±300 kg)<input type="range" id="fdS" min="0" max="10" value="2"><b id="fdSv"></b></label><div class="dm-big"><b id="fdO"></b><small>kg hijauan segar per hari</small></div></div>`,
      init(root) {
        const u = () => { const k = +$("#fdK", root).value, s = +$("#fdS", root).value; $("#fdKv", root).textContent = k + " ekor"; $("#fdSv", root).textContent = s + " ekor"; $("#fdO", root).textContent = Math.round(k * 2.5 + s * 30); };
        root.addEventListener("input", u); u();
      }
    },
    "AKSI HIDUP SEHAT": {
      judul: "Cuci tangan 6 langkah",
      ket: "Ikuti tiap langkah cuci tangan pakai sabun. Tekan mulai, setiap langkah sekitar 5 detik.",
      html: `<div class="dm-wash"><div class="steps6" id="wsS">${["Gosok telapak tangan", "Punggung tangan dan sela jari", "Telapak dan sela jari", "Punggung jari mengunci", "Putar ibu jari", "Ujung jari di telapak"].map((t, i) => `<span><b>${i + 1}</b>${t}</span>`).join("")}</div><button class="btn btn-jingga sm" id="wsGo">Mulai</button><p class="dm-out" id="dmOut"></p></div>`,
      init(root) {
        let t = null;
        $("#wsGo", root).onclick = () => { clearInterval(t); let k = 0; const s = $$("#wsS span", root);
          const tick = () => { s.forEach((x, j) => { x.classList.toggle("on", j === k); x.classList.toggle("done", j < k); }); $("#dmOut", root).textContent = k < 6 ? `Langkah ${k + 1} dari 6` : "Selesai! Bilas dan keringkan tangan. 🙌"; if (k >= 6) clearInterval(t); k++; };
          tick(); t = setInterval(tick, 5000); };
      }
    },
    "SKINCARE DETECTIVE": {
      judul: "Detektif label kosmetik",
      ket: "Ketuk bahan yang menurutmu dilarang BPOM pada daftar komposisi krim pemutih contoh ini.",
      html: `<div class="dm-label"><div class="jar">🧴<small>Krim Glowing (contoh)</small><small>BPOM: — tidak tercantum —</small></div><div class="dm-items" id="skI">${[["Aqua", 0], ["Glycerin", 0], ["Merkuri", 1], ["Niacinamide", 0], ["Hidrokuinon", 1], ["Rhodamin B", 1], ["Parfum", 0]].map(([t, b]) => `<button data-b="${b}">${t}</button>`).join("")}</div><p class="dm-out" id="dmOut">Cari 3 bahan berbahaya. Petunjuk: nomor BPOM juga patut dicek di cekbpom.pom.go.id.</p></div>`,
      init(root) {
        let f = 0;
        root.addEventListener("click", e => { const b = e.target.closest("#skI button"); if (!b || b.disabled) return; b.disabled = true;
          if (b.dataset.b === "1") { f++; b.classList.add("no"); $("#dmOut", root).textContent = f === 3 ? "Ketemu semua! Produk tanpa nomor BPOM dan berbahan ini sebaiknya dihindari." : `${b.textContent} dilarang dalam kosmetik. ${3 - f} lagi.`; }
          else { b.classList.add("ok"); $("#dmOut", root).textContent = `${b.textContent} umum dipakai dan aman sesuai aturan.`; } });
      }
    },
    "REMAJA SEHAT": {
      judul: "Mitos atau fakta?",
      ket: "Kuis singkat seputar pubertas dan kesehatan reproduksi remaja.",
      html: `<div class="dm-quiz"></div>`,
      init(root) { quiz(root, [["Perubahan suara dan tumbuh jerawat adalah bagian normal pubertas.", true, "Hormon berubah saat pubertas."], ["Menstruasi pertama berarti seorang remaja sudah siap menikah.", false, "Tubuh dan mental remaja masih berkembang; usia minimal menikah 19 tahun."], ["Menjaga kebersihan organ reproduksi termasuk mengganti pembalut secara berkala.", true, "Disarankan setiap 4–6 jam atau saat penuh."], ["Bertanya soal kesehatan reproduksi ke tenaga kesehatan itu memalukan.", false, "Puskesmas punya layanan ramah remaja."]], ["Fakta", "Mitos"]); }
    }
  });

  const demoFor = p => { let d = DEMOS[p.kode]; if (d?.ref) d = DEMOS[d.ref]; return d; };

  /* ================= RENDER ================= */
  const desaList = p => D.desa.filter(d => p.desa.includes(d.nama));
  const order = () => D.program.map((_, i) => i).sort((a, b) => {
    const K = Object.keys(D.klaster); return K.indexOf(D.program[a].klaster) - K.indexOf(D.program[b].klaster) || a - b;
  });

  const render = i => {
    const p = D.program[i], dt = D.detail?.[p.kode] || {}, x = X();
    const w = x.kWarna[p.klaster], ds = desaList(p), demo = demoFor(p);
    const seq = order(), pos = seq.indexOf(i), nx = D.program[seq[(pos + 1) % seq.length]];
    pd.style.setProperty("--k", w);
    $("#pdCrumb").innerHTML = `<a href="#beranda" data-close>Beranda</a><span>/</span><a href="#program" data-close>Program Kerja</a><span>/</span><span>${esc(p.klaster)}</span><span>/</span><b>${esc(p.kode)}</b>`;
    $("#pdNextName").textContent = nx.kode;
    const secs = [
      ["masalah", "Masalah"], ["pendekatan", "Pendekatan kami"], ["coba", demo ? "Coba prototipenya" : "Lihat alurnya"],
      ["dampak", "Dampak yang diharapkan"], ["status", "Status & langkah berikutnya"], ["pelaksanaan", "Pelaksanaan"],
      ["desa", "Desa terkait"], ["sumber", "Sumber & tautan"]
    ];
    const num = n => String(n).padStart(2, "0");
    body.innerHTML = `
      <section class="pd-hero" style="--band:url(/assets/img/fig/band-${p.klaster.toLowerCase()}.webp)">
        <div class="pd-hero-in">
          <p class="pd-tags"><span>Klaster ${esc(D.klaster[p.klaster])}</span>${p.unggulan ? "<span class=gold>Program utama</span>" : ""}<span>Tentatif</span></p>
          <h1 id="pdTitle" class="pd-h1">${[...p.kode].map((c, j) => `<span style="--i:${j}">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("")}</h1>
          <p class="pd-sub">${esc(p.nama)}</p>
          <p class="pd-lead">${esc(p.teks)}</p>
          <div class="pd-facts"><div><small>Desa</small><b>${esc(p.desa)}</b></div><div><small>Sasaran</small><b>${esc(p.sasaran)}</b></div><div><small>Kolaborasi</small><b>${p.lintas.length ? esc(p.klaster + " + " + p.lintas.join(", ")) : esc(p.klaster)}</b></div></div>
          <div class="pd-sdg">${p.sdg.map(n => `<img src="assets/img/sdg/${n}.webp" alt="SDG ${n}: ${esc(x.sdgNama[n] || "")}" title="SDG ${n}: ${esc(x.sdgNama[n] || "")}">`).join("")}</div>
        </div>
      </section>
      <div class="pd-main">
        <nav class="pd-toc" aria-label="Isi halaman">${secs.map(([id, t], k) => `<a href="#pd-${id}" data-id="${id}"><small>${num(k + 1)}</small> ${t}</a>`).join("")}</nav>
        <article class="pd-art">
          <section id="pd-masalah"><h2>Masalah</h2>
            <p>${esc(ds.length > 1 ? "Program ini berangkat dari kondisi di kedua desa:" : `Program ini berangkat dari kondisi di Desa ${ds[0]?.nama || ""}:`)}</p>
            <div class="pd-issues">${ds.map(d => `<div class="pd-issue"><b>Desa ${esc(d.nama)}</b><ul>${d.isu.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div>
            <p class="pd-note">Sumber angka: Bapperida Kabupaten Lombok Barat (2026), diolah dari Profil Desa 2025.</p>
          </section>
          <section id="pd-pendekatan"><h2>Pendekatan kami</h2>
            <ol class="pd-steps">${p.kegiatan.map((k, j) => `<li><span class="n">${j + 1}</span><div><b>${esc(k)}</b><small>Tahap ${tahapNama[Math.min(3, Math.floor(j / Math.max(1, p.kegiatan.length) * 3))]}</small></div></li>`).join("")}</ol>
          </section>
          <section id="pd-coba"><h2>${demo ? "Coba prototipenya" : "Lihat alurnya"}</h2>
            ${demo ? `<div class="pd-demo"><div class="pd-demo-h"><b>${esc(demo.judul)}</b><p>${esc(demo.ket)}</p></div><div class="pd-demo-b" id="pdDemo">${demo.html}</div></div>`
              : `<div class="pd-demo"><div class="pd-demo-h"><b>Ikuti alur kegiatan</b><p>Tekan “Berikutnya” untuk berjalan dari tahap pertama sampai hasil akhir.</p></div>
                 <div class="pd-demo-b pd-walk" id="pdWalk"><div class="wk-track">${p.kegiatan.map((k, j) => `<span class="${j === 0 ? "on" : ""}"></span>`).join("")}</div><p class="wk-t" id="wkT">${esc(p.kegiatan[0])}</p><div class="wk-b"><button id="wkP">← Sebelumnya</button><button id="wkN">Berikutnya →</button></div></div></div>`}
          </section>
          <section id="pd-dampak"><h2>Dampak yang diharapkan</h2>
            <p class="pd-big">${esc(dt.target || "Target capaian sedang disusun bersama klaster.")}</p>
            <div class="pd-sdgcards">${p.sdg.map(n => `<div style="--c:${x.sdgWarna[n] || "#12233F"}"><img src="assets/img/sdg/${n}.webp" alt=""><span><small>SDG ${n}</small>${esc(x.sdgNama[n] || "")}</span></div>`).join("")}</div>
          </section>
          <section id="pd-status"><h2>Status & langkah berikutnya</h2>
            <div class="pd-status"><span class="pill">Rancangan</span><p>Program masih tentatif dan akan dimatangkan lewat survei serta diskusi dengan pemerintah desa sebelum penerjunan 19 Juni 2027.</p></div>
            <div class="pd-two"><div><h3>Indikator keberhasilan</h3><p>${esc(dt.indikator || "Disusun bersama klaster.")}</p></div><div><h3>Cara kami memantau</h3><p>${esc(dt.monitoring || "Disusun bersama klaster.")}</p></div></div>
          </section>
          <section id="pd-pelaksanaan"><h2>Pelaksanaan</h2>
            <div class="pd-acc">
              <details open><summary>Sasaran, mitra, dan keberlanjutan</summary><p><b>Sasaran:</b> ${esc(p.sasaran)}.</p><p><b>Klaster pelaksana:</b> ${esc(D.klaster[p.klaster])}${p.lintas.length ? `, bersama ${esc(p.lintas.join(", "))}` : ""}.</p><p><b>Keberlanjutan:</b> hasil program diserahkan ke pemerintah desa dan kelompok warga, lalu dilanjutkan sesuai roadmap 2027–2029.</p></details>
              <details><summary>Kapan dikerjakan</summary><div class="pd-weeks">${["M1", "M2", "M3", "M4", "M5", "M6", "M7"].map((m, j) => `<span class="${j < 6 ? "on" : "fest"}"><b>${m}</b><small>${j < 2 ? "Educate" : j < 4 ? "Empower" : j < 6 ? "Advocate" : "Fest"}</small></span>`).join("")}</div><p class="pd-note">Jadwal rinci menyesuaikan kalender desa. Hasil program dipamerkan di Narmada Festival (minggu 7).</p></details>
            </div>
          </section>
          <section id="pd-desa"><h2>Desa terkait</h2>
            <div class="pd-desa">${ds.map(d => `<div class="pd-dcard ${d.id}"><div class="ill">${(d.id === "keru" ? ["padi", "kelapa", "ayam"] : ["keripik"]).map(n => `<img src="assets/img/fig/${n}.webp" alt="" loading="lazy">`).join("")}</div><small>${esc(d.peran)}</small><b>Desa ${esc(d.nama)}</b><p>${esc(d.penduduk)}${d.luas ? " · " + esc(d.luas) : ""}</p><button data-desa="${d.id}">Lihat di peta</button></div>`).join("")}</div>
          </section>
          <section id="pd-sumber"><h2>Sumber & tautan</h2>
            <ul class="pd-src">
              <li><a href="${esc(D.unit.proposal.lihat)}" target="_blank" rel="noopener">Proposal Sponsorship Nirmala Narmada 2027</a><small>Google Drive · PDF</small></li>
              <li><button data-lb="assets/img/fig/page-${p.klaster.toLowerCase()}.webp">Halaman program kerja ${esc(p.klaster)} di proposal</button><small>Pratinjau gambar</small></li>
              ${p.sdg.map(n => `<li><a href="https://sdgs.un.org/goals/goal${n}" target="_blank" rel="noopener">SDG ${n}: ${esc(x.sdgNama[n] || "")}</a><small>sdgs.un.org</small></li>`).join("")}
              <li><span>Bapperida Kabupaten Lombok Barat (2026), Lampiran Surat No. 400.14.5.4/277/BAPPERIDA/XI/2026</span><small>Data profil desa 2025</small></li>
            </ul>
            <p class="pd-note">Visual: desain proposal tim (Figma Nirmala Narmada). Ikon SDGs: Perserikatan Bangsa-Bangsa.</p>
          </section>
          <div class="pd-end"><button class="btn btn-ink" id="pdNext2">Program berikutnya: ${esc(nx.kode)} →</button></div>
        </article>
      </div>`;
    scroller.scrollTop = 0;
    if (demo) demo.init($("#pdDemo"));
    else {
      let k = 0; const ks = p.kegiatan;
      const go = d => { k = Math.max(0, Math.min(ks.length - 1, k + d)); $$(".wk-track span", body).forEach((s, j) => s.classList.toggle("on", j <= k)); const t = $("#wkT"); t.classList.remove("fade"); void t.offsetWidth; t.textContent = `${k + 1}. ${ks[k]}`; t.classList.add("fade"); };
      $("#wkP").onclick = () => go(-1); $("#wkN").onclick = () => go(1); go(0);
    }
    tocIO?.disconnect();
    tocIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$(".pd-toc a", body).forEach(a => a.classList.toggle("on", a.dataset.id === e.target.id.slice(3))); }), { root: scroller, rootMargin: "-30% 0px -60% 0px" });
    $$(".pd-art section", body).forEach(s => tocIO.observe(s));
    const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("mv-in"); sio.unobserve(e.target); } }), { root: scroller, threshold: .08 });
    $$(".pd-art section, .pd-steps li, .pd-sdgcards div, .pd-dcard, .pd-issue", body).forEach((el, k) => { el.classList.add("mv", "mv-up"); el.style.setProperty("--d", (k % 5) * 60 + "ms"); reduce ? el.classList.add("mv-in") : sio.observe(el); });
    document.title = `${p.kode} · Program Kerja Nirmala Narmada`;
  };

  const open = (i, push = true) => {
    if (cur === -1) lastFocus = document.activeElement;
    cur = i; render(i);
    pd.hidden = false; document.body.classList.add("lock");
    requestAnimationFrame(() => pd.classList.add("on"));
    if (push) history.pushState({ program: i }, "", "?program=" + slug(D.program[i].kode));
    $("#pdBack").focus({ preventScroll: true });
  };
  const close = (push = true) => {
    if (cur === -1) return;
    cur = -1; pd.classList.remove("on"); document.body.classList.remove("lock");
    setTimeout(() => { if (cur === -1) pd.hidden = true; }, 300);
    document.title = "Nirmala Narmada · KKN-PPM UGM Periode II 2027";
    if (push) history.pushState({}, "", location.pathname + "#program");
    lastFocus?.focus?.({ preventScroll: true });
  };
  const step = d => { const seq = order(), pos = seq.indexOf(cur); open(seq[(pos + d + seq.length) % seq.length]); };

  $("#pdBack").onclick = () => { close(); document.getElementById("program").scrollIntoView(); };
  $("#pdX").onclick = () => close();
  $("#pdPrev").onclick = () => step(-1);
  $("#pdNext").onclick = () => step(1);
  pd.addEventListener("click", e => {
    if (e.target.closest("#pdNext2")) return step(1);
    const t = e.target.closest(".pd-toc a"); if (t) { e.preventDefault(); $(t.getAttribute("href"), body).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
    const c = e.target.closest("[data-close]"); if (c) { e.preventDefault(); close(); document.querySelector(c.getAttribute("href")).scrollIntoView(); return; }
    const dz = e.target.closest("[data-desa]"); if (dz) { close(); const s = document.querySelector(`.step[data-step="${dz.dataset.desa}"]`); s?.scrollIntoView({ block: "center" }); X().goView(dz.dataset.desa); return; }
    const lb = e.target.closest("[data-lb]"); if (lb) { $("#lbImg").src = lb.dataset.lb; $("#lbImg").alt = lb.textContent; $("#lb").hidden = false; }
  });
  $("#lbX").onclick = () => { $("#lb").hidden = true; };
  $("#lb").addEventListener("click", e => { if (e.target.id === "lb") $("#lb").hidden = true; });
  addEventListener("keydown", e => { if (e.key === "Escape" && !$("#lb").hidden) { $("#lb").hidden = true; e.stopImmediatePropagation(); } }, true);
  addEventListener("popstate", () => {
    const k = new URLSearchParams(location.search).get("program");
    const i = k ? D.program.findIndex(p => slug(p.kode) === k) : -1;
    i >= 0 ? open(i, false) : close(false);
  });

  window.NNX = Object.assign(window.NNX || {}, { open, close, isOpen: () => cur !== -1 });
  const k0 = new URLSearchParams(location.search).get("program");
  if (k0) { const i = D.program.findIndex(p => slug(p.kode) === k0); if (i >= 0) open(i, false); }
}
