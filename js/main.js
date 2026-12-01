/* Nirmala Narmada — interaksi. Isi diatur di js/data.js */
{
  const D = window.NN;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const initials = n => n.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();

  /* ---------- Header & menu HP ---------- */
  const top = $("#top"), sheet = $("#sheet"), menuBtn = $("#menuBtn");
  const setSheet = open => { sheet.hidden = !open; menuBtn.setAttribute("aria-expanded", open); menuBtn.textContent = open ? "Tutup" : "Menu"; document.body.classList.toggle("lock", open); };
  menuBtn.onclick = () => setSheet(sheet.hidden);
  sheet.addEventListener("click", e => { if (e.target === sheet || e.target.closest("a")) setSheet(false); });

  const sections = $$("main section[id], footer[id]");
  const onScroll = () => {
    top.classList.toggle("scrolled", scrollY > 20);
    let cur = "";
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .35) cur = s.id; });
    $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Hitung mundur ---------- */
  const cdHTML = (target, label, doneText) => {
    const ms = new Date(target) - new Date();
    if (ms <= 0) return `<span class="cd-l">${esc(doneText)}</span>`;
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    return `<span class="cd-l">${esc(label)}</span><span class="cd"><b>${d}</b><small>hari</small></span><span class="cd"><b>${h}</b><small>jam</small></span><span class="cd"><b>${m}</b><small>menit</small></span>`;
  };
  const tick = () => {
    $("#countdown").innerHTML = cdHTML(D.unit.mulai, "Penerjunan dalam", "Kami sudah di Narmada!");
    $("#festCount").innerHTML = cdHTML(D.unit.festival, "Menuju festival", "Festival sedang berlangsung atau telah usai.");
  };
  tick(); setInterval(tick, 30000);

  /* ---------- Ticker angka ---------- */
  const facts = [["5.694", "jiwa di Desa Keru"], ["106,42 ha", "sawah Keru"], ["97,59 ha", "kebun kelapa"], ["680", "keluarga peternak"],
    ["50", "jenis usaha pangan di Mekarsari"], ["Rp10,87 M", "nilai produksi pangan"], [String(D.program.length), "program tentatif"], ["4", "klaster keilmuan"], ["7", "minggu di lapangan"]];
  const one = facts.map(([b, s]) => `<span><b>${esc(b)}</b>${esc(s)}<i>✦</i></span>`).join("");
  $("#ticker").innerHTML = one + one;

  /* ---------- Rantai nilai ---------- */
  const orbIcon = [
    '<path d="M12 21V9"/><path d="M12 13c-3 0-5-2-5-5 3 0 5 2 5 5z"/><path d="M12 11c0-3 2-5 5-5 0 3-2 5-5 5z"/><path d="M12 17c-2.5 0-4.5-1.6-4.5-4 2.5 0 4.5 1.6 4.5 4zM12 17c0-2.4 2-4 4.5-4 0 2.4-2 4-4.5 4z"/>',
    '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20"/><path d="M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3"/>',
    '<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/>'
  ];
  const chain = $("#chain"), panel = $("#chainPanel");
  chain.innerHTML = D.rantai.map((r, i) => `
    <button class="node" role="tab" id="node-${r.id}" aria-controls="chainPanel" aria-selected="${i === 0}" data-i="${i}">
      <span class="orb"><svg viewBox="0 0 24 24" aria-hidden="true">${orbIcon[i]}</svg></span><span class="t">${esc(r.tahap.toUpperCase())}</span>
      <span class="n">${esc(r.nama)}</span><span class="s">${esc(r.sub)}</span>
    </button>`).join("");
  const showChain = i => {
    const r = D.rantai[i];
    $$(".node", chain).forEach((b, k) => b.setAttribute("aria-selected", k === i));
    panel.setAttribute("aria-labelledby", "node-" + r.id);
    panel.innerHTML = `<p class="fade">${esc(r.teks)}</p><div class="nums fade">${r.angka.map(([b, s]) => `<div><b>${esc(b)}</b><small>${esc(s)}</small></div>`).join("")}</div>`;
  };
  chain.addEventListener("click", e => { const b = e.target.closest(".node"); if (b) showChain(+b.dataset.i); });
  chain.addEventListener("keydown", e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const cur = $$(".node", chain).findIndex(b => b.getAttribute("aria-selected") === "true");
    const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + D.rantai.length) % D.rantai.length;
    showChain(n); $$(".node", chain)[n].focus();
  });
  showChain(0);

  /* ---------- Dua desa + peta bercerita ---------- */
  const steps = $("#villages");
  steps.insertAdjacentHTML("beforeend", D.desa.map(d => `
    <article class="step ${d.id}" data-step="${d.id}">
      <p class="role">${esc(d.peran)}</p>
      <h3>${esc(d.nama)}</h3>
      <ul class="meta"><li>${esc(d.penduduk)}</li>${d.luas ? `<li>Luas ${esc(d.luas)}</li>` : ""}</ul>
      <div class="vseg" role="group" aria-label="Tampilkan">
        <button aria-pressed="true" data-v="potensi">Potensi</button><button aria-pressed="false" data-v="isu">Tantangan</button>
      </div>
      <ul class="vlist">${d.potensi.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="arah">${esc(d.arah)}</p>
      <a class="map-link" href="${esc(d.maps)}" target="_blank" rel="noopener">Buka di Google Maps ↗</a>
    </article>`).join(""));
  steps.addEventListener("click", e => {
    const b = e.target.closest(".vseg button"); if (!b) return;
    const card = b.closest(".step"), d = D.desa.find(x => x.id === card.dataset.step);
    $$(".vseg button", card).forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".vlist", card).innerHTML = d[b.dataset.v].map(p => `<li class="fade">${esc(p)}</li>`).join("");
  });

  const MATARAM = [-8.5833, 116.1167], NARMADA = [-8.5935, 116.2045];
  let map = null; const pins = {};
  const views = {
    overview: { c: [-8.594, 116.19], z: 12, chip: "Koridor Mataram–Narmada" },
    mekarsari: { c: D.desa[1].koordinat, z: 14, chip: "Desa Mekarsari · sentra pangan" },
    keru: { c: D.desa[0].koordinat, z: 14, chip: "Desa Keru · basis produksi" }
  };
  let curView = "";
  const goView = id => {
    if (id === curView) return; curView = id;
    $$(".step", steps).forEach(s => s.classList.toggle("on", s.dataset.step === id));
    $("#mapChip").textContent = views[id].chip;
    if (!map) return;
    Object.entries(pins).forEach(([k, m]) => m.getElement()?.firstElementChild?.classList.toggle("off", id !== "overview" && k !== id));
    reduce ? map.setView(views[id].c, views[id].z) : map.flyTo(views[id].c, views[id].z, { duration: 1.8 });
  };
  if (window.L) {
    map = L.map("map", { scrollWheelZoom: false, zoomControl: false, attributionControl: true }).setView(views.overview.c, views.overview.z);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>', subdomains: "abcd", maxZoom: 19
    }).addTo(map);
    L.polyline([MATARAM, D.desa[1].koordinat, NARMADA, D.desa[0].koordinat], { color: "#B86226", weight: 4, opacity: .9, className: "corridor" }).addTo(map);
    [["Kota Mataram", MATARAM], ["Narmada", NARMADA]].forEach(([n, c]) =>
      L.circleMarker(c, { radius: 5, color: "#12233F", weight: 2, fillColor: "#FFEFAE", fillOpacity: 1 }).bindTooltip(n, { permanent: true, direction: "top", className: "kota", offset: [0, -6] }).addTo(map));
    D.desa.forEach(d => {
      pins[d.id] = L.marker(d.koordinat, { icon: L.divIcon({ className: "", html: `<div class="pin ${d.id}"></div>`, iconSize: [22, 22], iconAnchor: [11, 11] }), title: d.nama })
        .bindTooltip("Desa " + d.nama, { permanent: true, direction: "right", className: "lbl", offset: [14, 0] })
        .on("click", () => $(`.step[data-step="${d.id}"]`).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }))
        .addTo(map);
    });
    $("#zIn").onclick = () => map.zoomIn(); $("#zOut").onclick = () => map.zoomOut();
  } else {
    $("#map").innerHTML = '<p class="map-fallback">Peta belum dapat dimuat. Periksa koneksi internet.</p>';
  }
  goView("overview");
  const stepIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) goView(e.target.dataset.step); }), { rootMargin: "-45% 0px -45% 0px" });
  $$(".step", steps).forEach(s => stepIO.observe(s));

  /* ---------- Alur 7 minggu ---------- */
  const start = new Date(D.unit.mulai), now = new Date();
  const week = Math.floor((now - start) / (7 * 864e5)) + 1; // 1..7 saat KKN berjalan
  const phaseOfWeek = w => w <= 2 ? 0 : w <= 4 ? 1 : w <= 6 ? 2 : 3;
  const nowPhase = week >= 1 && week <= 7 ? phaseOfWeek(week) : -1;
  $("#phases").innerHTML = D.tahap.map((t, i) => `
    <li class="phase rv ${i === 3 ? "is-fest" : ""} ${i === nowPhase ? "now" : ""}">
      ${i === nowPhase ? '<span class="tag">Sedang berjalan</span>' : ""}
      <span class="w">${esc(t.minggu)}</span><h3>${esc(t.nama)}</h3><p class="d">${esc(t.tgl)}</p><p>${esc(t.teks)}</p>
    </li>`).join("");
  $("#weeks").innerHTML = Array.from({ length: 7 }, (_, i) => `<span data-w="M${i + 1}" class="${week > i + 1 || week > 7 ? "done" : ""}"></span>`).join("");

  /* ---------- Program kerja per klaster ---------- */
  const K = Object.keys(D.klaster);
  const kWarna = { Saintek: "#1f5fa8", Soshum: "#b86226", Agro: "#1f7a5a", Medika: "#c8203f" };
  const kIntro = {
    Saintek: "Pemetaan, data, dan sistem informasi yang bisa terus dipakai desa.",
    Soshum: "Usaha warga, literasi, dan kesiapan kerja generasi muda.",
    Agro: "Ternak sehat, limbah jadi berguna, dan kelapa bernilai tambah.",
    Medika: "Skrining, edukasi obat dan gizi, serta kesehatan remaja."
  };
  const cardHTML = p => {
    const i = D.program.indexOf(p);
    return `<button class="card" data-k="${esc(p.klaster)}" data-i="${i}" aria-haspopup="dialog">
      <span class="row"><span class="kl">${esc(p.klaster)}${p.lintas.length ? " + lintas klaster" : ""}</span><span class="desa-chip">${esc(p.desa)}</span></span>
      <span class="h">${esc(p.kode)}</span><span class="nm">${esc(p.nama)}</span><span class="tx">${esc(p.teks)}</span>
      <span class="sdgs">${p.sdg.map(n => `<span class="sdg">SDG ${n}</span>`).join("")}</span></button>`;
  };
  $("#kTabs").innerHTML = K.map((k, i) => `<button class="ktab" role="tab" data-k="${k}" style="--k:${kWarna[k]}" aria-selected="${i === 0}"><b>${esc(k)}</b><small>${D.program.filter(p => p.klaster === k).length} program</small></button>`).join("");
  const showK = k => {
    $$(".ktab").forEach(b => b.setAttribute("aria-selected", b.dataset.k === k));
    const list = D.program.filter(p => p.klaster === k), feat = list.filter(p => p.unggulan), rest = list.filter(p => !p.unggulan);
    const panel = $("#kPanel"); panel.style.setProperty("--k", kWarna[k]); panel.dataset.k = k;
    panel.innerHTML = `<div class="kintro fade"><h3>${esc(D.klaster[k])}</h3><p>${esc(kIntro[k])}</p></div>
      <div class="feat fade">${feat.map(cardHTML).join("")}</div>
      ${rest.length ? `<div class="others"><p>Program lain di klaster ${esc(k)}</p><div class="chips">${rest.map(p => `<button class="chip" data-i="${D.program.indexOf(p)}" style="--k:${kWarna[k]}">${esc(p.kode)}</button>`).join("")}</div></div>` : ""}`;
  };
  $("#kTabs").addEventListener("click", e => { const b = e.target.closest(".ktab"); if (b) showK(b.dataset.k); });
  showK(K[0]);

  // Penjelajah SDGs
  const sdgNama = { 1: "Tanpa Kemiskinan", 2: "Tanpa Kelaparan", 3: "Kehidupan Sehat dan Sejahtera", 4: "Pendidikan Berkualitas", 5: "Kesetaraan Gender", 6: "Air Bersih dan Sanitasi", 8: "Pekerjaan Layak dan Pertumbuhan Ekonomi", 9: "Industri, Inovasi, dan Infrastruktur", 10: "Berkurangnya Kesenjangan", 12: "Konsumsi dan Produksi Bertanggung Jawab", 13: "Penanganan Perubahan Iklim", 14: "Ekosistem Lautan", 15: "Ekosistem Daratan", 16: "Perdamaian, Keadilan, Kelembagaan", 17: "Kemitraan untuk Tujuan" };
  const sdgWarna = { 1: "#E5243B", 2: "#DDA63A", 3: "#4C9F38", 4: "#C5192D", 5: "#FF3A21", 6: "#26BDE2", 8: "#A21942", 9: "#FD6925", 10: "#DD1367", 12: "#BF8B2E", 13: "#3F7E44", 14: "#0A97D9", 15: "#56C02B", 16: "#00689D", 17: "#19486A" };
  const used = [...new Set(D.program.flatMap(p => p.sdg))].sort((a, b) => a - b);
  $("#sdgGrid").innerHTML = used.map(n => `<button class="sdg-b" aria-pressed="false" data-n="${n}" style="--c:${sdgWarna[n] || "#12233F"}" title="SDG ${n}: ${esc(sdgNama[n] || "")}">${n}</button>`).join("");
  $("#sdgGrid").addEventListener("click", e => {
    const b = e.target.closest(".sdg-b"); if (!b) return;
    const on = b.getAttribute("aria-pressed") !== "true";
    $$(".sdg-b").forEach(x => x.setAttribute("aria-pressed", on && x === b));
    if (!on) { $("#sdgOut").innerHTML = ""; return; }
    const n = +b.dataset.n, list = D.program.filter(p => p.sdg.includes(n));
    $("#sdgOut").innerHTML = `<p class="t fade">SDG ${n} · ${esc(sdgNama[n] || "")} · ${list.length} program</p><div class="chips fade">${list.map(p => `<button class="chip" data-i="${D.program.indexOf(p)}" style="--k:${kWarna[p.klaster]}">${esc(p.kode)}</button>`).join("")}</div>`;
  });

  /* ---------- Laci detail ---------- */
  const drawer = $("#drawer"), scrim = $("#scrim"); let lastFocus = null, curIdx = 0;
  let drawerList = [];
  const renderDrawer = i => {
    curIdx = i; const p = D.program[i];
    $("#dBody").innerHTML = `
      <span class="kl" data-k="${esc(p.klaster)}">Klaster ${esc(D.klaster[p.klaster])}</span>
      <h3 id="dTitle">${esc(p.kode)}</h3>
      <p class="nm">${esc(p.nama)}</p>
      <div class="meta"><span class="desa-chip">Desa ${esc(p.desa)}</span>${p.lintas.map(l => `<span class="desa-chip">+ ${esc(l)}</span>`).join("")}<span class="desa-chip">Tentatif</span></div>
      <h4>TENTANG PROGRAM</h4><p>${esc(p.teks)}</p>
      <h4>RENCANA KEGIATAN</h4><ul>${p.kegiatan.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      <h4>SASARAN</h4><p>${esc(p.sasaran)}</p>
      <h4>TUJUAN SDGs</h4><div class="sdgs">${p.sdg.map(n => `<span class="sdg">SDG ${n}</span>`).join("")}</div>
      <div class="nav-d"><button data-step="-1">← Sebelumnya</button><button data-step="1">Berikutnya →</button></div>`;
    drawer.scrollTop = 0;
  };
  const openDrawer = i => {
    lastFocus = document.activeElement; renderDrawer(i);
    drawer.hidden = scrim.hidden = false; document.body.classList.add("lock");
    requestAnimationFrame(() => { drawer.classList.add("on"); scrim.classList.add("on"); $("#dClose").focus(); });
  };
  const closeDrawer = () => {
    drawer.classList.remove("on"); scrim.classList.remove("on"); document.body.classList.remove("lock");
    setTimeout(() => { drawer.hidden = scrim.hidden = true; }, 380); lastFocus?.focus();
  };
  $("#program").addEventListener("click", e => {
    const c = e.target.closest(".card, .chip"); if (!c || c.dataset.i == null) return;
    const p = D.program[+c.dataset.i];
    drawerList = D.program.map((x, i) => i).filter(i => D.program[i].klaster === p.klaster);
    openDrawer(+c.dataset.i);
  });
  $("#dClose").onclick = closeDrawer; scrim.onclick = closeDrawer;
  drawer.addEventListener("click", e => {
    const b = e.target.closest("[data-step]"); if (!b) return;
    const list = drawerList.length ? drawerList : D.program.map((x, i) => i), pos = list.indexOf(curIdx);
    renderDrawer(list[(pos + +b.dataset.step + list.length) % list.length]);
  });
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!drawer.hidden) closeDrawer(); else if (!sheet.hidden) setSheet(false);
  });

  /* ---------- Festival ---------- */
  const fIcons = [
    '<path d="M13 4a2 2 0 1 0 0 .01"/><path d="M6 20l4-7 3 3 2 4"/><path d="M10 13l1-5 4 2 3 1"/><path d="M4 12l3-3"/>',
    '<path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>',
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v5M12 15v5M4 12h5M15 12h5"/>',
    '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z"/><path d="M16.5 14v6M13.5 17h6"/>'
  ];
  $("#festLead").textContent = D.festival.teks;
  $("#segments").innerHTML = D.festival.segmen.map((s, i) =>
    `<li class="rv"><span class="ic"><svg viewBox="0 0 24 24">${fIcons[i % fIcons.length]}</svg></span><span><b>${esc(s.nama)}</b><p>${esc(s.teks)}</p></span></li>`).join("");

  /* ---------- Tim ---------- */
  const T = D.tim;
  $("#timSub").textContent = `${T.length} anggota sudah bergabung dari target sekitar ${D.targetAnggota} orang, berasal dari ${new Set(T.map(m => m.fak)).size} fakultas berbeda. Foto yang belum ada akan menyusul.`;
  const dp = D.dpl;
  const dTabs = { profil: `<p>${esc(dp.bio)}</p>`, fokus: `<div class="tags">${dp.fokus.map(f => `<span>${esc(f)}</span>`).join("")}</div>`,
    pengabdian: `<div class="pg">${dp.pengabdian.map(x => `<div><b>${esc(x.judul)}</b>${esc(x.teks)}</div>`).join("")}</div>`, relevansi: `<p>${esc(dp.relevansi)}</p>` };
  const dLabel = { profil: "Profil", fokus: "Fokus riset", pengabdian: "Pengabdian", relevansi: "Untuk Narmada" };
  $("#dpl").innerHTML = `<span class="av">${dp.foto ? `<img src="${esc(dp.foto)}" alt="Foto ${esc(dp.nama)}">` : esc(initials(dp.nama.replace(/^Dr\. Ir\. /, "")))}</span>
    <div><small>${esc(dp.peran)}</small><b>${esc(dp.nama)}</b><span>${esc(dp.asal)}</span>
    <div class="dtabs" role="group" aria-label="Tentang DPL">${Object.keys(dTabs).map((k, i) => `<button aria-pressed="${i === 0}" data-t="${k}">${dLabel[k]}</button>`).join("")}</div>
    <div class="dbody" id="dBodyDpl">${dTabs.profil}</div></div>`;
  $("#dpl").addEventListener("click", e => {
    const b = e.target.closest(".dtabs button"); if (!b) return;
    $$(".dtabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $("#dBodyDpl").innerHTML = `<div class="fade">${dTabs[b.dataset.t]}</div>`;
  });
  $("#tTabs").innerHTML = ["Semua", ...K].map((k, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-k="${k}">${esc(k)} <small>${k === "Semua" ? T.length : T.filter(m => m.klaster === k).length}</small></button>`).join("");
  const ghosts = Math.max(0, D.targetAnggota - T.length);
  $("#team").innerHTML = T.map(m => `
    <figure class="mem rv" data-k="${esc(m.klaster)}" style="margin:0;--k:${({Saintek:"#1f5fa8",Soshum:"#b86226",Agro:"#1f7a5a",Medika:"#c8203f"})[m.klaster]}" tabindex="0">
      <div class="ph">${m.foto ? `<img src="${esc(m.foto)}" alt="Foto ${esc(m.nama)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}<span class="ini" aria-hidden="true">${esc(initials(m.nama))}</span><span class="div">${esc(m.divisi)}</span><span class="back"><b>${esc(m.divisi)}</b><span>${esc(m.fak)}</span><span>Klaster ${esc(m.klaster)}</span></span></div>
      <figcaption><b>${esc(m.nama)}</b><small>${esc(m.prodi)} · <i>${esc(m.klaster)}</i></small></figcaption>
    </figure>`).join("") + Array.from({ length: ghosts }, () =>
    `<figure class="mem ghost rv" data-k="ghost" style="margin:0"><div class="ph"><span>Anggota baru menyusul</span></div></figure>`).join("");
  $("#tTabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#tTabs button").forEach(x => x.setAttribute("aria-selected", x === b));
    $$(".mem").forEach(m => m.hidden = b.dataset.k !== "Semua" && m.dataset.k !== b.dataset.k);
  });

  /* ---------- Kontak ---------- */
  const ico = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.2 4.2 5 4.5"/>'
  };
  const u = D.unit;
  $("#contact").innerHTML = `
    <button class="ct" id="copyMail" type="button"><span class="ic"><svg viewBox="0 0 24 24">${ico.mail}</svg></span><span><small>Surel</small><b>${esc(u.email)}</b></span><span class="go">Salin</span></button>
    <a class="ct" href="${esc(u.instagram.url)}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24">${ico.ig}</svg></span><span><small>Instagram</small><b>${esc(u.instagram.handle)}</b></span><span class="go">Buka ↗</span></a>
    <a class="ct" href="${esc(u.tiktok.url)}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24">${ico.tt}</svg></span><span><small>TikTok</small><b>${esc(u.tiktok.handle)}</b></span><span class="go">Buka ↗</span></a>`;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200); };
  $("#copyMail").onclick = async () => {
    try { await navigator.clipboard.writeText(u.email); toast("Alamat surel disalin"); }
    catch { location.href = "mailto:" + u.email; }
  };

  /* ---------- Kemitraan ---------- */
  const M = D.mitra, rp = n => "Rp" + n.toLocaleString("id-ID");
  const tWarna = ["#D08B5B", "#C9CED6", "#E6C35C", "#B9D3D6", "#9FE3F0"];
  const aWarna = ["#5B8FD6", "#E89C66", "#5DBB8E", "#E8607C", "#FFEFAE"], aNama = ["Saintek", "Soshum", "Agro", "Medika", "Narmada Festival"];
  $("#benefits").innerHTML = M.manfaat.map((m, i) => `<div class="benefit rv"><span class="n">${i + 1}</span><b>${esc(m.judul)}</b><p>${esc(m.teks)}</p></div>`).join("");
  $("#tierTabs").innerHTML = M.paket.map((p, i) => `<button role="tab" aria-selected="${i === 2}" data-i="${i}" style="--t:${tWarna[i]}">${esc(p.nama)}</button>`).join("");
  const showTier = i => {
    const p = M.paket[i];
    $$("#tierTabs button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    const from = parseInt($("#tierVal").dataset.v || "0"), t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 600); $("#tierVal").textContent = rp(Math.round(from + (p.nilai - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
    $("#tierVal").dataset.v = p.nilai; reduce ? $("#tierVal").textContent = rp(p.nilai) : requestAnimationFrame(step);
    const tot = p.alokasi.reduce((a, b) => a + b, 0);
    $("#allocBar").innerHTML = p.alokasi.map((v, k) => `<i style="width:${v / tot * 100}%;background:${aWarna[k]}"></i>`).join("");
    $("#alloc").innerHTML = p.alokasi.map((v, k) => `<li><i style="background:${aWarna[k]}"></i><span>${aNama[k]}</span><span>${rp(v)}</span></li>`).join("");
    $("#perks").innerHTML = M.benefit.map(([n, v]) => `<li class="${v[i] ? "" : "no"}"><span>${esc(n)}</span><em>${esc(v[i] || "–")}</em></li>`).join("");
  };
  $("#tierTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showTier(+b.dataset.i); });
  showTier(2);
  $("#inkind").innerHTML = M.inkind.map(x => `<li>${esc(x)}</li>`).join("");
  $("#flow").innerHTML = M.langkah.map(x => `<li><b>${esc(x.judul)}</b>${esc(x.teks)}</li>`).join("");
  $("#mitraMail").href = `mailto:${D.unit.email}?subject=${encodeURIComponent("Permintaan proposal kemitraan Nirmala Narmada 2027")}`;

  /* ---------- Kartu anggota: ketuk untuk detail ---------- */
  $("#team").addEventListener("click", e => { const m = e.target.closest(".mem:not(.ghost)"); if (m) m.classList.toggle("flip"); });
  $("#team").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".mem")) { e.preventDefault(); e.target.classList.toggle("flip"); } });

  /* ---------- Tombol ke atas ---------- */
  document.body.insertAdjacentHTML("beforeend", `<button class="totop" id="toTop" aria-label="Kembali ke atas"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23" stroke="rgba(18,35,63,.12)"/><circle id="ring" cx="26" cy="26" r="23" stroke="#B86226" stroke-dasharray="144.5" stroke-dashoffset="144.5"/></svg><span>↑</span></button>`);
  const toTop = $("#toTop"), ring = $("#ring");
  addEventListener("scroll", () => {
    const k = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    ring.style.strokeDashoffset = 144.5 * (1 - k); toTop.classList.toggle("on", scrollY > innerHeight);
  }, { passive: true });
  toTop.onclick = () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  /* ---------- Muncul saat digulir ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  $$(".head").forEach(h => { h.classList.add("rv"); io.observe(h); });
  if (reduce) $$(".rv").forEach(el => el.classList.add("in"));
}
