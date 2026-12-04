/* Nirmala Narmada — interaksi. Isi diatur di js/data.js */
{
  const D = window.NN;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gmail = (to, sub = "", cc = "") => "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) + (cc ? "&cc=" + encodeURIComponent(cc) : "") + (sub ? "&su=" + encodeURIComponent(sub) : "");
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
  addEventListener("scroll", () => { onScroll(); if (window.__nnReady) { temaFill(); journey(); } }, { passive: true });
  onScroll();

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

  /* ---------- Tema: kata menyala saat digulir ---------- */
  const tt = $("#temaText");
  tt.innerHTML = D.unit.tema.split(" ").map(w => `<span>${esc(w)}</span>`).join(" ");
  const words = $$("span", tt);
  const temaFill = () => {
    const r = tt.getBoundingClientRect(), vh = innerHeight;
    const k = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const n = Math.round(k * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };
  if (reduce) words.forEach(w => w.classList.add("on"));
  $("#kknppm").textContent = D.unit.kknppm;
  $("#locFacts").innerHTML = D.unit.kecamatan.map(([b, s]) => `<div><dt>${esc(b)}</dt><dd>${esc(s)}</dd></div>`).join("");
  $("#visi").textContent = D.unit.visi;
  $("#misi").innerHTML = D.unit.misi.map((m, i) => `<button class="misi-item" role="tab" aria-selected="${i === 0}" data-i="${i}"><span class="mn">${i + 1}</span><span class="mt">${esc(m)}</span></button>`).join("");
  let misiTimer = null;
  const setMisi = i => $$(".misi-item").forEach((b, k) => b.setAttribute("aria-selected", k === i));
  const misiAuto = () => { clearInterval(misiTimer); if (reduce) return; misiTimer = setInterval(() => {
    const cur = $$(".misi-item").findIndex(b => b.getAttribute("aria-selected") === "true");
    setMisi((cur + 1) % D.unit.misi.length); }, 4200); };
  $("#misi").addEventListener("click", e => { const b = e.target.closest(".misi-item"); if (b) { setMisi(+b.dataset.i); misiAuto(); } });
  $("#misi").addEventListener("mouseenter", () => clearInterval(misiTimer));
  $("#misi").addEventListener("mouseleave", misiAuto);
  misiAuto();

  /* ---------- Rantai nilai: perjalanan bergulir ---------- */
  const jSec = $("#rantai"), road = $("#jRoad"), cart = $("#jCart"), jStop = $("#jStop");
  const L0 = road.getTotalLength();
  road.style.strokeDasharray = L0; road.style.strokeDashoffset = L0;
  const stops = [0, .5, 1]; let lastStop = -1;
  const showStop = i => {
    if (i === lastStop) return; lastStop = i;
    const r = D.rantai[i];
    $$(".j-node").forEach(n => n.classList.toggle("on", +n.dataset.n <= i));
    jStop.innerHTML = `<div class="fade"><span class="j-tag">${esc(r.tahap)}</span><h3>${esc(r.nama)} <small>${esc(r.sub)}</small></h3><p>${esc(r.teks)}</p>
      <ul>${r.angka.map(([b, s]) => `<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("")}</ul></div>`;
  };
  const journey = () => {
    const r = jSec.getBoundingClientRect(), total = r.height - innerHeight;
    const k = reduce ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
    road.style.strokeDashoffset = L0 * (1 - k);
    const pt = road.getPointAtLength(L0 * k); cart.setAttribute("cx", pt.x); cart.setAttribute("cy", pt.y);
    showStop(k < .33 ? 0 : k < .8 ? 1 : 2);
  };
  showStop(0);

  /* ---------- Dua desa + peta bercerita ---------- */
  const steps = $("#villages");
  steps.insertAdjacentHTML("beforeend", D.desa.map(d => `
    <article class="step ${d.id}" data-step="${d.id}">
      <div class="ill" aria-hidden="true">${(d.id === "keru" ? ["padi", "kelapa", "ayam"] : ["keripik"]).map(n => `<img src="assets/img/fig/${n}.webp" alt="" loading="lazy">`).join("")}</div>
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
    const base = {
      peta: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '&copy; kontributor <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19 }),
      satelit: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Citra &copy; Esri, Maxar, Earthstar Geographics", maxZoom: 19 })
    };
    base.peta.addTo(map);
    $("#mapLayer").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      $$("#mapLayer button").forEach(x => x.setAttribute("aria-pressed", x === b));
      Object.values(base).forEach(l => map.removeLayer(l)); base[b.dataset.l].addTo(map);
      $("#mapSrc").textContent = b.dataset.l === "peta" ? "Peta dasar: OpenStreetMap" : "Citra satelit: Esri World Imagery";
    });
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
  const phaseArt = [
    `<svg viewBox="0 0 160 110"><circle class="sun" cx="128" cy="26" r="13"/><path class="book-l" d="M80 86 C62 76 40 76 24 82 V40 C40 34 62 34 80 44 Z"/><path class="book-r" d="M80 86 C98 76 120 76 136 82 V40 C120 34 98 34 80 44 Z"/><path class="page" d="M80 44 C96 36 114 36 128 40 V78 C114 74 96 74 80 82 Z"/><g class="idea"><circle cx="80" cy="18" r="9"/><path d="M76 30h8"/></g><g class="spark"><path d="M60 14l3 6M100 14l-3 6M80 2v6"/></g></svg>`,
    `<svg viewBox="0 0 160 110"><rect class="soil" x="10" y="86" width="140" height="14" rx="7"/><g class="sprout"><path class="stem" d="M80 86 V50"/><path class="leaf l" d="M80 62 C66 58 60 48 62 40 C74 42 80 52 80 62Z"/><path class="leaf r" d="M80 56 C94 52 100 42 98 34 C86 36 80 46 80 56Z"/></g><g class="can"><path d="M118 40h22v22h-22z"/><path d="M118 46 L100 38"/><circle class="drop d1" cx="98" cy="46" r="2.5"/><circle class="drop d2" cx="94" cy="52" r="2.5"/><circle class="drop d3" cx="90" cy="58" r="2.5"/></g><g class="hand"><circle cx="34" cy="70" r="9"/><circle cx="50" cy="70" r="9"/></g></svg>`,
    `<svg viewBox="0 0 160 110"><g class="mega"><path d="M36 48 L84 30 V82 L36 64 Z"/><rect x="22" y="48" width="16" height="16" rx="3"/><path d="M44 64 l6 20h10l-4-17"/></g><path class="wave w1" d="M96 42 q10 14 0 28"/><path class="wave w2" d="M108 34 q16 22 0 44"/><path class="wave w3" d="M120 26 q22 30 0 60"/><g class="heart"><path d="M136 20c-3-5-11-3-10 3 1 4 10 9 10 9s9-5 10-9c1-6-7-8-10-3z"/></g></svg>`,
    `<svg viewBox="0 0 160 110"><g class="fw f1"><circle cx="44" cy="36" r="3"/><path d="M44 18v8M44 46v8M26 36h8M54 36h8M31 23l6 6M51 43l6 6M31 49l6-6M51 29l6-6"/></g><g class="fw f2"><circle cx="116" cy="28" r="3"/><path d="M116 12v7M116 37v7M100 28h7M125 28h7M105 17l5 5M122 34l5 5M105 39l5-5M122 22l5-5"/></g><path class="flag" d="M20 92 Q50 74 80 92 T140 92"/><g class="bunt"><path d="M30 86l6 12 6-14M58 82l6 12 6-13M90 88l6 12 6-14M118 82l6 12 6-13"/></g></svg>`
  ];
  $("#phases").innerHTML = D.tahap.map((t, i) => `
    <li class="phase rv ${i === 3 ? "is-fest" : ""} ${i === nowPhase ? "now" : ""}">
      ${i === nowPhase ? '<span class="tag">Sedang berjalan</span>' : ""}
      <div class="ph-art a${i}" aria-hidden="true">${phaseArt[i]}</div>
      <span class="w">${esc(t.minggu)}</span><h3>${esc(t.nama)}</h3><p class="d">${esc(t.tgl)}</p><p>${esc(t.teks)}</p>
    </li>`).join("");
  $("#weeks").innerHTML = Array.from({ length: 7 }, (_, i) => `<span data-w="M${i + 1}" class="${week > i + 1 || week > 7 ? "done" : ""}"></span>`).join("");

  /* ---------- Program kerja per klaster ---------- */
  const K = Object.keys(D.klaster);
  const kWarna = { Saintek: "#1f5fa8", Soshum: "#b86226", Agro: "#1f7a5a", Medika: "#c8203f" };
  const kIntro = {
    Saintek: "Teknologi tepat guna dan data untuk desa yang lebih tertata.",
    Soshum: "Usaha warga, literasi, dan kesiapan kerja generasi muda.",
    Agro: "Hasil tani dan limbah desa yang bernilai tambah.",
    Medika: "Keluarga sehat lewat skrining dan kebiasaan hidup bersih."
  };
  const cardHTML = p => {
    const i = D.program.indexOf(p);
    return `<button class="card" data-k="${esc(p.klaster)}" data-i="${i}" >
      <span class="row"><span class="kl">${esc(p.klaster)}${p.lintas.length ? " + lintas klaster" : ""}</span><span class="desa-chip">${esc(p.desa)}</span></span>
      <span class="h">${esc(p.kode)}</span><span class="nm">${esc(p.nama)}</span><span class="tx">${esc(p.teks)}</span>
      <span class="sdgs">${p.sdg.map(n => `<img class="sdg-i" src="assets/img/sdg/${n}.webp" alt="SDG ${n}" loading="lazy">`).join("")}</span><span class="more"><i class="play">▶</i> Coba prototipe & detail</span></button>`;
  };
  $("#kTabs").innerHTML = K.map((k, i) => `<button class="ktab" role="tab" data-k="${k}" style="--k:${kWarna[k]}" aria-selected="${i === 0}"><b>${esc(k)}</b><small>${D.totalProgram?.[k] || D.program.filter(p => p.klaster === k).length} program</small></button>`).join("");
  const showK = k => {
    $$(".ktab").forEach(b => b.setAttribute("aria-selected", b.dataset.k === k));
    const list = D.program.filter(p => p.klaster === k), feat = list.filter(p => p.unggulan), rest = list.filter(p => !p.unggulan);
    const panel = $("#kPanel"); panel.style.setProperty("--k", kWarna[k]); panel.dataset.k = k;
    panel.innerHTML = `<div class="kintro fade" style="--band:url(/assets/img/fig/band-${k.toLowerCase()}.webp)"><div><h3>${esc(D.klaster[k])}</h3><p>${esc(kIntro[k])}</p></div><span class="kcount"><b>${D.totalProgram?.[k] || list.length}</b> program</span></div>
      <div class="feat fade">${feat.map(cardHTML).join("")}${(() => { const n = (D.totalProgram?.[k] || list.length) - list.length; return n > 0 ? `<a class="card more-card" href="#mitra" style="--k:${kWarna[k]}"><span class="mc-n">+${n}</span><b>program kerja lainnya</b><span class="mc-t">di klaster ${esc(k)}. Rinciannya kami bagikan langsung kepada mitra dan pemerintah desa.</span><span class="more">Lihat cara bermitra →</span></a>` : ""; })()}</div>
      ${rest.length ? `<div class="others"><p>Program lain di klaster ${esc(k)}</p><div class="chips">${rest.map(p => `<button class="chip" data-i="${D.program.indexOf(p)}" style="--k:${kWarna[k]}">${esc(p.kode)}</button>`).join("")}</div></div>` : ""}`;
  };
  $("#kTabs").addEventListener("click", e => { const b = e.target.closest(".ktab"); if (b) showK(b.dataset.k); });
  showK(K[0]);

  // Penjelajah SDGs
  const sdgNama = { 1: "Tanpa Kemiskinan", 2: "Tanpa Kelaparan", 3: "Kehidupan Sehat dan Sejahtera", 4: "Pendidikan Berkualitas", 5: "Kesetaraan Gender", 6: "Air Bersih dan Sanitasi", 7: "Energi Bersih dan Terjangkau", 8: "Pekerjaan Layak dan Pertumbuhan Ekonomi", 9: "Industri, Inovasi, dan Infrastruktur", 10: "Berkurangnya Kesenjangan", 11: "Kota dan Permukiman Berkelanjutan", 12: "Konsumsi dan Produksi Bertanggung Jawab", 13: "Penanganan Perubahan Iklim", 14: "Ekosistem Lautan", 15: "Ekosistem Daratan", 16: "Perdamaian, Keadilan, Kelembagaan", 17: "Kemitraan untuk Tujuan" };
  const sdgWarna = { 1: "#E5243B", 2: "#DDA63A", 3: "#4C9F38", 4: "#C5192D", 5: "#FF3A21", 6: "#26BDE2", 7: "#FCC30B", 8: "#A21942", 9: "#FD6925", 10: "#DD1367", 11: "#FD9D24", 12: "#BF8B2E", 13: "#3F7E44", 14: "#0A97D9", 15: "#56C02B", 16: "#00689D", 17: "#19486A" };
  const used = [...new Set(D.program.flatMap(p => p.sdg))].sort((a, b) => a - b);
  $("#sdgGrid").innerHTML = used.map(n => `<button class="sdg-b" aria-pressed="false" data-n="${n}" style="--c:${sdgWarna[n] || "#12233F"}" title="SDG ${n}: ${esc(sdgNama[n] || "")}"><img src="assets/img/sdg/${n}.webp" alt="SDG ${n}: ${esc(sdgNama[n] || "")}" loading="lazy"></button>`).join("");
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
    window.NNX.open(+c.dataset.i);
  });
  $("#dClose").onclick = closeDrawer; scrim.onclick = closeDrawer;
  drawer.addEventListener("click", e => {
    const b = e.target.closest("[data-step]"); if (!b) return;
    const list = drawerList.length ? drawerList : D.program.map((x, i) => i), pos = list.indexOf(curIdx);
    renderDrawer(list[(pos + +b.dataset.step + list.length) % list.length]);
  });
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (window.NNX?.isOpen()) window.NNX.close(); else if (!drawer.hidden) closeDrawer(); else if (!sheet.hidden) setSheet(false);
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
  $("#timSub").textContent = `${T.length} mahasiswa dari ${new Set(T.map(m => m.fak)).size} fakultas Universitas Gadjah Mada, siap turun ke Desa Keru dan Desa Mekarsari bersama Dosen Pembimbing Lapangan.`;
  const dp = D.dpl;
  const dTabs = { profil: `<p>${esc(dp.bio)}</p>`, fokus: `<div class="tags">${dp.fokus.map(f => `<span>${esc(f)}</span>`).join("")}</div>`,
    pengabdian: `<div class="pg">${dp.pengabdian.map(x => `<div class="${x.lombok ? "lmb" : ""}">${x.lombok ? `<span class="lmb-tag">📍 Lombok</span>` : ""}<b>${esc(x.judul)}</b>${esc(x.teks)}</div>`).join("")}</div>`, relevansi: `<p>${esc(dp.relevansi)}</p>` };
  const dLabel = { profil: "Profil", fokus: "Fokus riset", pengabdian: "Pengabdian", relevansi: "Untuk Narmada" };
  $("#dpl").innerHTML = `<span class="av">${dp.foto ? `<img src="${esc(dp.foto)}" alt="Foto ${esc(dp.nama)}" referrerpolicy="no-referrer" onerror="this.replaceWith('AP')">` : "AP"}</span>
    <div><small>${esc(dp.peran)}</small><b>${esc(dp.nama)}</b><span>${esc(dp.asal)}</span>${dp.pengabdian.some(x => x.lombok) ? `<button class="lmb-badge" data-t="pengabdian">📍 Berpengalaman mendampingi peternak di Lombok</button>` : ""}
    <div class="dtabs" role="group" aria-label="Tentang DPL">${Object.keys(dTabs).map((k, i) => `<button aria-pressed="${i === 0}" data-t="${k}">${dLabel[k]}</button>`).join("")}</div>
    <div class="dbody" id="dBodyDpl">${dTabs.profil}</div></div>`;
  $("#dpl").addEventListener("click", e => {
    let b = e.target.closest(".dtabs button, .lmb-badge"); if (!b) return;
    if (b.classList.contains("lmb-badge")) b = $(`.dtabs button[data-t="${b.dataset.t}"]`);
    $$(".dtabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $("#dBodyDpl").innerHTML = `<div class="fade">${dTabs[b.dataset.t]}</div>`;
  });
  $("#tTabs").innerHTML = ["Semua", ...K].map((k, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-k="${k}">${esc(k)} <small>${k === "Semua" ? T.length : T.filter(m => m.klaster === k).length}</small></button>`).join("");
  const ghosts = 0;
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

  /* ---------- Kontak & footer ---------- */
  const ico = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.2 4.2 5 4.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2 2.3 4.2 4.5 4.6l1.2-1.1 1.8.8-.3 1.6c-3.8.4-8-3.6-7.7-7.4l1.6-.3.8 1.8z"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ico[k]}</svg>`;
  const u = D.unit;
  $("#footSos").innerHTML = `<a href="${esc(u.instagram.url)}" target="_blank" rel="noopener" aria-label="Instagram ${esc(u.instagram.handle)}">${svg("ig")}</a>
    <a href="${esc(u.tiktok.url)}" target="_blank" rel="noopener" aria-label="TikTok ${esc(u.tiktok.handle)}">${svg("tt")}</a>
    <a href="${gmail(u.email)}" target="_blank" rel="noopener" aria-label="Kirim surel lewat Gmail">${svg("mail")}</a><span>${esc(u.instagram.handle)}</span>`;
  $("#footContact").innerHTML = `
    <li>${svg("pin")}<span>Kecamatan Narmada, Kabupaten Lombok Barat, Provinsi Nusa Tenggara Barat.</span></li>
    <li>${svg("mail")}<span><a href="${gmail(u.email, "Halo Nirmala Narmada")}" target="_blank" rel="noopener">${esc(u.email)}</a></span></li>
    <li>${svg("wa")}<span><b>Hubungan Masyarakat:</b><br><a href="${esc(u.humas.wa)}" target="_blank" rel="noopener">${esc(u.humas.telp)} (${esc(u.humas.nama)})</a></span></li>`;
  $("#footWa").href = u.humas.wa;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200); };
  const copy = async (txt, label) => { try { await navigator.clipboard.writeText(txt); toast(label + " disalin"); } catch { open(gmail(txt), "_blank"); } };

  /* ---------- Kemitraan ---------- */
  const M = D.mitra, rp = n => "Rp" + n.toLocaleString("id-ID");
  const tWarna = ["#D08B5B", "#C9CED6", "#E6C35C", "#B9D3D6", "#9FE3F0"];
  const aWarna = ["#5B8FD6", "#E89C66", "#5DBB8E", "#E8607C", "#FFEFAE"], aNama = ["Saintek", "Soshum", "Agro", "Medika", "Narmada Festival"];
  $("#benefits").innerHTML = M.manfaat.map((m, i) => `<div class="benefit rv"><span class="n">${i + 1}</span><b>${esc(m.judul)}</b><p>${esc(m.teks)}</p></div>`).join("");
  $("#tierTabs").innerHTML = M.paket.map((p, i) => `<button role="tab" aria-selected="${i === 2}" data-i="${i}" style="--t:${tWarna[i]}"><img src="assets/img/fig/tier-${p.nama.toLowerCase()}.png" alt="" width="44" height="44"><span>${esc(p.nama)}</span></button>`).join("");
  const showTier = i => {
    const p = M.paket[i];
    $$("#tierTabs button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    const from = parseInt($("#tierVal").dataset.v || "0"), t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 600); $("#tierVal").textContent = rp(Math.round(from + (p.nilai - from) * (1 - Math.pow(1 - k, 3)))) + (p.plus ? "+" : ""); if (k < 1) requestAnimationFrame(step); };
    $("#tierVal").dataset.v = p.nilai; $("#tierVal").dataset.plus = p.plus ? "1" : ""; $("#tierEmb").src = `assets/img/fig/tier-${p.nama.toLowerCase()}.png`; reduce ? $("#tierVal").textContent = rp(p.nilai) + (p.plus ? "+" : "") : requestAnimationFrame(step);
    const tot = p.alokasi.reduce((a, b) => a + b, 0);
    $("#allocBar").innerHTML = p.alokasi.map((v, k) => `<i style="width:${v / tot * 100}%;background:${aWarna[k]}"></i>`).join("");
    $("#alloc").innerHTML = p.alokasi.map((v, k) => `<li><i style="background:${aWarna[k]}"></i><span>${aNama[k]}<small>${esc(p.guna?.[k] || "")}</small></span><span>${rp(v)}</span></li>`).join("");
    $("#perks").innerHTML = M.benefit.map(([n, v]) => `<li class="${v[i] ? "" : "no"}"><span>${esc(n)}</span><em>${esc(v[i] || "–")}</em></li>`).join("");
  };
  $("#tierTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showTier(+b.dataset.i); });
  showTier(2);
  $("#inkind").innerHTML = M.inkind.map(x => `<li>${esc(x)}</li>`).join("");
  $("#flow").innerHTML = M.langkah.map(x => `<li><b>${esc(x.judul)}</b>${esc(x.teks)}</li>`).join("");
  const P = D.unit.proposal, S = D.unit.sponsor;
  $("#pDownload").href = P.unduh; $("#pView").href = P.lihat; $("#pSize").textContent = P.judul + " · " + P.ukuran;
  $("#pDownload").setAttribute("download", "Proposal Sponsorship Nirmala Narmada 2027.pdf");
  $("#pDownload").addEventListener("click", () => toast("Proposal sedang diunduh (12 MB)."));
  $("#narahubung").innerHTML = `<p class="nh-t">Narahubung sponsorship</p>
    <div class="nh-card"><span class="nh-av">${(() => { const m = D.tim.find(t => t.nama === S.nama); return m?.drive ? `<img src="${D.drive ? D.drive(m.drive) : "https://lh3.googleusercontent.com/d/" + m.drive + "=w300"}" alt="Foto ${esc(S.nama)}" referrerpolicy="no-referrer" onerror="this.replaceWith('SG')">` : "SG"; })()}</span><div><b>${esc(S.nama)}</b><span>${esc(S.peran)}</span></div></div>
    <button class="nh-row" id="cpS" type="button">${svg("mail")}<span><small>Surel narahubung</small>${esc(S.email)}</span><em>Salin</em></button>
    <a class="nh-row wa" href="${esc(S.wa)}" target="_blank" rel="noopener">${svg("wa")}<span><small>WhatsApp narahubung</small>${esc(S.telp)}</span><em>Chat</em></a>
    <button class="nh-row" id="cpT" type="button">${svg("mail")}<span><small>Surel tim</small>${esc(u.email)}</span><em>Salin</em></button>
    <a class="nh-mail" href="${gmail(S.email, "Kerja sama sponsorship Nirmala Narmada 2027", u.email)}" target="_blank" rel="noopener">Tulis surel di Gmail →</a>`;
  $("#cpS").onclick = () => copy(S.email, "Surel narahubung");
  $("#cpT").onclick = () => copy(u.email, "Surel tim");

  window.NNX = Object.assign(window.NNX || {}, { goView, kWarna, sdgNama, sdgWarna, toast, gmail, esc, $, $$, reduce, rp });
  window.NNX.ready?.();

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

  /* ---------- Lambang mengikuti kursor ---------- */
  const art = $("#heroArt");
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    art.addEventListener("pointermove", e => {
      const r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      art.style.setProperty("--rx", (-y * 14) + "deg"); art.style.setProperty("--ry", (x * 18) + "deg");
    });
    art.addEventListener("pointerleave", () => { art.style.setProperty("--rx", "0deg"); art.style.setProperty("--ry", "0deg"); });
  }
  window.__nnReady = true; temaFill(); journey();

  /* ---------- Muncul saat digulir ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  $$(".head").forEach(h => { h.classList.add("rv"); io.observe(h); });
  if (reduce) $$(".rv").forEach(el => el.classList.add("in"));
}
