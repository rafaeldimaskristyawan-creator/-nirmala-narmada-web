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
        const parts = { "Daging buah": "Coco Crunch, camilan renyah untuk usaha PKK dan pemuda.", "Minyak": "Coco Lipbalm, produk perawatan diri dari minyak kelapa.", "Sabut": "EcoPot dan media tanam (program SEJATI).", "Tempurung & sabut": "Briket untuk bahan bakar." };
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
