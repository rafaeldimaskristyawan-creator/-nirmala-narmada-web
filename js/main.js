/* Nirmala Narmada — interaksi halaman. Isi konten ada di js/data.js */
(() => {
  const D = window.NN;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const rupiah = n => "Rp" + Math.round(n).toLocaleString("id-ID");
  const progById = id => D.program.find(p => p.id === id);
  const desaById = id => D.desa.find(d => d.id === id);

  /* ---------- Preloader & hero ---------- */
  const hero = $(".hero");
  const title = $("#heroTitle");
  title.innerHTML = title.textContent.trim().split(" ").map((w, i) =>
    `<span class="w"><span style="transition-delay:${200 + i * 140}ms">${esc(w)}</span></span>`).join(" ");
  $("#heroTag").innerHTML = D.unit.tagline.map((t, i) =>
    `<span style="transition-delay:${650 + i * 160}ms">${esc(t)}</span>`).join(" ");
  $("#heroLead").textContent = D.unit.lead;
  $$(".hero .reveal-line").forEach((el, i) => el.style.transitionDelay = (i === 0 ? 100 : 1100 + i * 120) + "ms");

  const start = () => {
    $("#preloader").classList.add("done");
    setTimeout(() => hero.classList.add("ready"), reduce ? 0 : 250);
  };
  const t0 = performance.now();
  const go = () => setTimeout(start, Math.max(0, (reduce ? 0 : 1300) - (performance.now() - t0)));
  if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true });
  setTimeout(start, 3500); // pengaman bila ada aset yang lambat

  // Video latar: dipakai otomatis kalau assets/video/hero.mp4 ada
  fetch("assets/video/hero.mp4", { method: "HEAD" }).then(r => {
    if (!r.ok || !(r.headers.get("content-type") || "").includes("video")) return;
    const v = document.createElement("video");
    Object.assign(v, { src: "assets/video/hero.mp4", muted: true, loop: true, playsInline: true, autoplay: !reduce });
    v.setAttribute("poster", "assets/video/hero-poster.webp");
    $("#heroMedia").appendChild(v);
    const btn = $("#videoToggle"); btn.hidden = false;
    btn.onclick = () => { if (v.paused) { v.play(); btn.textContent = "❚❚"; btn.ariaLabel = "Jeda video"; } else { v.pause(); btn.textContent = "▶"; btn.ariaLabel = "Putar video"; } };
  }).catch(() => {});

  /* ---------- Navigasi ---------- */
  const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.ariaLabel = open ? "Tutup menu" : "Buka menu";
    document.body.classList.toggle("menu-open", open);
    document.body.classList.toggle("locked", open);
  };
  burger.onclick = () => setMenu(!menu.classList.contains("open"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Gulir: progres, nav, parallax hero, menu aktif ---------- */
  const prog = $("#progress"), media = $("#heroMedia");
  const layers = $$("[data-depth]");
  const sections = $$("main section[id], footer[id]");
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = innerHeight;
    prog.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - h)})`;
    nav.classList.toggle("scrolled", y > 40);
    if (!reduce && y < h * 1.2) {
      const k = Math.min(1, y / h);
      media.style.transform = `scale(${1 - k * 0.08})`;
      media.style.borderRadius = `${k * 32}px`;
      layers.forEach(l => l.style.transform = `translateY(${y * +l.dataset.depth}px)`);
    }
    let cur = "";
    sections.forEach(s => { if (s.getBoundingClientRect().top < h * 0.35) cur = s.id; });
    $$("a", menu).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Reveal saat terlihat ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  const watch = root => $$(".reveal", root).forEach((el, i) => {
    if (!el.style.transitionDelay) el.style.transitionDelay = (i % 4) * 90 + "ms";
    io.observe(el);
  });

  /* ---------- Pilar & angka ---------- */
  const icons = [
    '<svg viewBox="0 0 56 56"><path d="M28 50V26"/><path d="M28 30c-8 0-13-6-13-14 8 0 13 6 13 14z"/><path d="M28 26c0-8 5-14 13-14 0 8-5 14-13 14z"/><path d="M14 50c4-4 9-6 14-6s10 2 14 6"/></svg>',
    '<svg viewBox="0 0 56 56"><path d="M8 46h40"/><path d="M14 46V34M24 46V26M34 46V18M44 46V10"/><path d="M12 26l10-8 10 4 14-12"/></svg>',
    '<svg viewBox="0 0 56 56"><circle cx="12" cy="36" r="5"/><circle cx="44" cy="20" r="5"/><circle cx="28" cy="28" r="4"/><path d="M16 34l8-4M32 26l8-4"/><path d="M6 48c10-6 34-6 44 0" stroke-dasharray="3 4"/></svg>'
  ];
  $("#pilar").innerHTML = D.pilar.map((p, i) =>
    `<article class="pillar reveal">${icons[i % 3]}<p class="en">${esc(p.en)}</p><p class="id">${esc(p.id)}</p><p>${esc(p.teks)}</p></article>`).join("");
  $("#angka").innerHTML = D.angka.map(a =>
    `<div class="stat reveal"><b data-n="${+a.n}">0</b><span>${esc(a.label)}</span><p>${esc(a.ket)}</p></div>`).join("");
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const b = e.target, n = +b.dataset.n, t = performance.now();
    const step = now => { const k = Math.min(1, (now - t) / 1400); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    reduce ? b.textContent = n : requestAnimationFrame(step);
    countIO.unobserve(b);
  }), { threshold: 0.6 });
  $$(".stat b").forEach(b => countIO.observe(b));

  /* ---------- Desa: kartu, tab, peta ---------- */
  const statCell = (label, v) => `<div><small>${label}</small>${v == null ? '<b class="pending">menunggu data PMD</b>' : `<b>${esc(v)}</b>`}</div>`;
  $("#desaTabs").innerHTML = D.desa.map((d, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-id="${d.id}">${esc(d.nama)}</button>`).join("");
  $("#desaCards").innerHTML = D.desa.map(d => `
    <article class="desa-card" id="kartu-${d.id}" data-id="${d.id}">
      <p class="kec">Kec. Narmada · Lombok Barat</p>
      <h3>${esc(d.nama)}</h3>
      <p class="tl">${esc(d.tagline)}</p>
      <p>${esc(d.ringkas)}</p>
      <div class="mini-stats">${statCell("Luas wilayah", d.statistik.luas)}${statCell("Dusun", d.statistik.dusun)}${statCell("Penduduk", d.statistik.penduduk)}</div>
      <ul class="chips">${d.program.map(id => progById(id)).filter(Boolean).map(p => `<li>${esc(p.nama)}</li>`).join("")}</ul>
      <button class="btn btn-gold magnetic" data-open-desa="${d.id}">Buka profil ${esc(d.nama)}</button>
    </article>`).join("");

  let map = null; const markers = {};
  let activeDesa = null;
  const setDesa = (id, fly = true) => {
    if (id === activeDesa) return;
    activeDesa = id;
    $$("#desaTabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
    $$(".desa-card").forEach(c => c.classList.toggle("on", c.dataset.id === id));
    if (!map) return;
    Object.entries(markers).forEach(([k, m]) => m.getElement()?.querySelector(".pin")?.classList.toggle("off", k !== id));
    const d = desaById(id);
    if (fly) reduce ? map.setView(d.koordinat, 13) : map.flyTo(d.koordinat, 13, { duration: 1.6 });
  };
  const initMap = () => {
    if (!window.L) { $("#map").innerHTML = '<p style="padding:24px">Peta tidak dapat dimuat. Periksa koneksi internet.</p>'; return; }
    map = L.map("map", { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([-8.595, 116.205], 12);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: "abcd", maxZoom: 19
    }).addTo(map);
    const pts = [D.penanda[0].koordinat, desaById("mekarsari").koordinat, D.penanda[1].koordinat, desaById("keru").koordinat];
    L.polyline(pts, { color: "#C49A45", weight: 3, opacity: .9, className: "corridor" }).addTo(map);
    D.penanda.forEach(p => L.circleMarker(p.koordinat, { radius: 4, color: "#1F3D2B", weight: 2, fillColor: "#F4EEE2", fillOpacity: 1 })
      .bindTooltip(esc(p.nama), { permanent: true, direction: "top", className: "kota", offset: [0, -4] }).addTo(map));
    D.desa.forEach(d => {
      markers[d.id] = L.marker(d.koordinat, { icon: L.divIcon({ className: "", html: '<div class="pin"></div>', iconSize: [22, 22], iconAnchor: [11, 11] }), keyboard: true, title: d.nama })
        .bindTooltip(esc(d.nama), { permanent: true, direction: "right", className: "lbl", offset: [14, 0] })
        .on("click", () => openRoute({ desa: d.id }))
        .addTo(map);
    });
    const id = activeDesa; activeDesa = null; setDesa(id || D.desa[0].id, false);
    map.fitBounds(L.latLngBounds(pts).pad(0.25));
  };
  setDesa(D.desa[0].id, false);
  if (window.L) initMap(); else addEventListener("load", initMap, { once: true });

  const cardIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setDesa(e.target.dataset.id); }),
    { rootMargin: "-45% 0px -45% 0px" });
  $$(".desa-card").forEach(c => cardIO.observe(c));
  $("#desaTabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    setDesa(b.dataset.id);
    $("#kartu-" + b.dataset.id).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  });

  /* ---------- Program kerja ---------- */
  const toolName = { hitung: "Alat hitung", kuis: "Daftar periksa", alur: "Penelusuran tahap", peta: "Peta interaktif" };
  const counts = c => c === "Semua" ? D.program.length : D.program.filter(p => p.klaster.includes(c)).length;
  $("#filters").innerHTML = ["Semua", ...D.klaster].map((c, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-k="${c}">${c === "Semua" ? "Semua Program" : c} <small>${counts(c)}</small></button>`).join("");
  $("#progGrid").innerHTML = D.program.map(p => `
    <article class="prog reveal" data-k="${esc(p.klaster.join(","))}">
      <div class="top"><div class="tags">${p.klaster.map(k => `<span class="tag">${esc(k)}</span>`).join("")}</div><span class="stt ${p.status}">${esc(D.status[p.status])}</span></div>
      <h3>${esc(p.nama)}</h3>
      <p>${esc(p.ringkas)}</p>
      <span class="tool">${esc(toolName[p.alat] || "")}</span>
      <button class="btn btn-line" data-open-prog="${p.id}">Pelajari</button>
    </article>`).join("");
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach(x => x.setAttribute("aria-selected", x === b));
    const k = b.dataset.k;
    $$(".prog").forEach(c => c.classList.toggle("hide", k !== "Semua" && !c.dataset.k.split(",").includes(k)));
  });
  $("#statusLegend").innerHTML = `<b>Cara membaca status.</b> Setiap program melewati tahap yang sama:
    <div class="flow">${Object.values(D.status).map(s => `<span>${esc(s)}</span>`).join("<i>→</i>")}</div>
    <p style="margin:12px 0 0;opacity:.75">KKN belum dimulai, jadi belum ada program yang sudah diuji atau diterapkan di desa.</p>`;
  if (fine && !reduce) $$(".prog").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    c.addEventListener("pointerleave", () => c.style.transform = "");
  });

  /* ---------- Ilustrasi galeri (pengganti foto) ---------- */
  const art = {
    sawah: '<rect width="400" height="300" fill="#C9B27A"/><path d="M0 120 C120 90 280 110 400 90 V300 H0Z" fill="#7E9A62"/><g stroke="#5E7A48" stroke-width="3" fill="none"><path d="M0 160 C130 130 270 150 400 130"/><path d="M0 200 C130 172 270 190 400 172"/><path d="M0 245 C130 220 270 236 400 220"/></g><circle cx="320" cy="60" r="26" fill="#F3D58E"/>',
    aren: '<rect width="400" height="300" fill="#2C4A33"/><g fill="#9DB07A"><path d="M200 300 L206 90 L212 300Z" fill="#6B4A2F"/><path d="M208 92 C150 70 110 90 80 130 C130 100 170 98 208 98Z M208 92 C270 66 310 86 330 130 C280 100 240 98 208 98Z M208 90 C190 40 150 20 120 26 C160 40 190 60 208 92Z M208 90 C230 40 270 22 300 30 C260 42 230 62 208 92Z"/></g>',
    pasar: '<rect width="400" height="300" fill="#EAE1CF"/><path d="M40 120 L200 60 L360 120Z" fill="#C49A45"/><rect x="60" y="120" width="280" height="130" fill="#F4EEE2"/><g fill="#6B4A2F"><circle cx="110" cy="200" r="22"/><circle cx="200" cy="205" r="26" fill="#9DB07A"/><circle cx="290" cy="200" r="22" fill="#C49A45"/></g><rect x="60" y="230" width="280" height="20" fill="#1F3D2B"/>',
    gunung: '<rect width="400" height="300" fill="#E9D8AE"/><path d="M0 230 L150 140 L200 70 L215 66 L232 80 L290 150 L400 200 V300 H0Z" fill="#5E7255"/><path d="M200 70 L215 66 L232 80 L222 96 L210 86 L198 98Z" fill="#F4EEE2"/><path d="M0 260 C120 230 280 250 400 230 V300 H0Z" fill="#2C4A33"/>',
    tenun: '<rect width="400" height="300" fill="#6B4A2F"/><g fill="none" stroke="#C49A45" stroke-width="5"><path d="M0 60 L40 30 L80 60 L120 30 L160 60 L200 30 L240 60 L280 30 L320 60 L360 30 L400 60"/><path d="M0 150 L40 120 L80 150 L120 120 L160 150 L200 120 L240 150 L280 120 L320 150 L360 120 L400 150" stroke="#F4EEE2"/><path d="M0 240 L40 210 L80 240 L120 210 L160 240 L200 210 L240 240 L280 210 L320 240 L360 210 L400 240"/></g><g fill="#9DB07A"><rect x="36" y="85" width="8" height="8"/><rect x="196" y="85" width="8" height="8"/><rect x="356" y="85" width="8" height="8"/><rect x="116" y="175" width="8" height="8"/><rect x="276" y="175" width="8" height="8"/></g>',
    jamur: '<rect width="400" height="300" fill="#1F3D2B"/><g fill="#EAE1CF"><path d="M120 160 C120 110 220 100 230 150 C200 170 150 172 120 160Z"/><path d="M200 200 C200 150 300 140 310 190 C280 210 230 212 200 200Z"/><path d="M90 230 C90 190 170 182 178 222 C154 238 114 240 90 230Z"/></g><g fill="#C9B27A"><rect x="168" y="155" width="14" height="60" rx="6"/><rect x="248" y="195" width="14" height="60" rx="6"/><rect x="128" y="225" width="12" height="45" rx="6"/></g>',
    taman: '<rect width="400" height="300" fill="#A8BC86"/><path d="M0 220 C140 200 260 230 400 210 V300 H0Z" fill="#5E7A48"/><g fill="#2C4A33"><circle cx="80" cy="150" r="46"/><circle cx="320" cy="140" r="54"/></g><rect x="74" y="180" width="12" height="50" fill="#6B4A2F"/><rect x="314" y="180" width="12" height="44" fill="#6B4A2F"/><path d="M150 230 L200 170 L250 230Z" fill="#C49A45"/><rect x="170" y="230" width="60" height="30" fill="#F4EEE2"/>',
    bale: '<rect width="400" height="300" fill="#E9D8AE"/><path d="M80 150 L200 50 L320 150Z" fill="#6B4A2F"/><path d="M95 150 L200 66 L305 150" fill="none" stroke="#C49A45" stroke-width="4"/><rect x="110" y="150" width="180" height="100" fill="#C9B27A"/><rect x="180" y="180" width="40" height="70" fill="#1F3D2B"/><rect x="60" y="250" width="280" height="14" fill="#2C4A33"/>'
  };
  const svgArt = (m, ratio = "4/3") => `<span class="art" style="aspect-ratio:${ratio}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[m] || art.sawah}</svg></span>`;
  const galKats = ["Semua", ...new Set(D.galeri.map(g => g.kat))];
  $("#galFilters").innerHTML = galKats.map((k, i) => `<button aria-selected="${i === 0}" data-k="${esc(k)}">${esc(k)}</button>`).join("");
  $("#gallery").innerHTML = D.galeri.map((g, i) => `
    <button class="gal reveal" data-i="${i}" data-k="${esc(g.kat)}" aria-label="Buka foto: ${esc(g.ket)}">
      ${g.foto ? `<img src="${esc(g.foto)}" alt="${esc(g.ket)}" loading="lazy">` : svgArt(g.motif, ["4/3", "4/5", "3/2", "1/1"][i % 4])}
      <figcaption>${esc(g.ket)}</figcaption>
    </button>`).join("");
  $("#galFilters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#galFilters button").forEach(x => x.setAttribute("aria-selected", x === b));
    $$(".gal").forEach(g => g.classList.toggle("hide", b.dataset.k !== "Semua" && g.dataset.k !== b.dataset.k));
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"); let lbList = [], lbPos = 0, lastFocus = null;
  const lbShow = () => {
    const g = D.galeri[lbList[lbPos]];
    $("#lbImg").innerHTML = g.foto ? `<img src="${esc(g.foto)}" alt="${esc(g.ket)}">` : svgArt(g.motif);
    $("#lbCap").textContent = g.ket;
    $("#lbCount").textContent = `${lbPos + 1} / ${lbList.length}`;
  };
  const lbOpen = i => {
    lbList = $$(".gal:not(.hide)").map(g => +g.dataset.i); lbPos = Math.max(0, lbList.indexOf(i));
    lastFocus = document.activeElement; lb.hidden = false; lbShow();
    requestAnimationFrame(() => lb.classList.add("open")); document.body.classList.add("locked"); $("#lbClose").focus();
  };
  const lbClose = () => { lb.classList.remove("open"); setTimeout(() => lb.hidden = true, 300); document.body.classList.remove("locked"); lastFocus?.focus(); };
  const lbStep = d => { lbPos = (lbPos + d + lbList.length) % lbList.length; lbShow(); };
  $("#gallery").addEventListener("click", e => { const g = e.target.closest(".gal"); if (g) lbOpen(+g.dataset.i); });
  $("#lbClose").onclick = lbClose; $("#lbPrev").onclick = () => lbStep(-1); $("#lbNext").onclick = () => lbStep(1);
  lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
  let tx = 0;
  lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1); });

  /* ---------- Media, tentang, tim, footer ---------- */
  $("#socials").innerHTML = D.unit.sosmed.map(s =>
    `<a class="soc reveal" href="${esc(s.url)}" target="_blank" rel="noopener"><span><b>${esc(s.nama)}</b><small>${esc(s.handle)}</small></span><span class="arrow">↗</span></a>`).join("");
  $("#prinsip").innerHTML = D.prinsip.map(p => `<div class="principle reveal"><b>${esc(p.judul)}</b><p>${esc(p.teks)}</p></div>`).join("");
  $("#timFilters").innerHTML = ["Semua", ...D.klaster].map((k, i) => `<button aria-selected="${i === 0}" data-k="${k}">${k}</button>`).join("");
  $("#team").innerHTML = D.tim.map(m => {
    const ini = m.nama.split(" ").map(w => w[0]).slice(0, 2).join("");
    return `<div class="member reveal" data-k="${esc(m.klaster)}"><div class="ph">${m.foto ? `<img src="${esc(m.foto)}" alt="${esc(m.nama)}" loading="lazy">` : esc(ini)}</div><b>${esc(m.nama)}</b><small>${esc(m.prodi)} · ${esc(m.klaster)}</small></div>`;
  }).join("");
  $("#timFilters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#timFilters button").forEach(x => x.setAttribute("aria-selected", x === b));
    $$(".member").forEach(m => m.classList.toggle("hide", b.dataset.k !== "Semua" && m.dataset.k !== b.dataset.k));
  });
  $("#footEmail").innerHTML = D.unit.email ? `<a href="mailto:${esc(D.unit.email)}">${esc(D.unit.email)}</a>` : "Surel tim menyusul";
  $("#footSos").innerHTML = D.unit.sosmed.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nama)} ${esc(s.handle)}</a></li>`).join("");

  /* ---------- Overlay: profil desa & detail program ---------- */
  const ov = $("#overlay"), ovBody = $("#ovBody");
  const sec = (id, judul, isi) => `<section class="ov-sec" id="${id}"><h2>${judul}</h2>${isi}</section>`;

  const renderDesa = d => {
    const idx = D.desa.indexOf(d), next = D.desa[(idx + 1) % D.desa.length];
    const progs = d.program.map(progById).filter(Boolean);
    $("#ovBackLabel").textContent = "Kembali ke Desa";
    $("#ovCrumb").textContent = `Beranda / Desa / ${d.nama}`;
    return `<header class="ov-hero"><div class="wrap"><p class="kec">Desa · Kecamatan Narmada, Lombok Barat</p><h1 id="ovTitle">${esc(d.nama)}</h1><p class="tl">${esc(d.tagline)}</p></div></header>
    <div class="wrap ov-layout">
      <nav class="toc" aria-label="Isi halaman"><a href="#o-umum">Gambaran umum</a><a href="#o-potensi">Potensi unggulan</a><a href="#o-kebutuhan">Kebutuhan</a><a href="#o-program">Program terkait</a><a href="#o-lokasi">Lokasi</a></nav>
      <div>
        ${sec("o-umum", "Gambaran umum", `<p>${esc(d.gambaran)}</p><div class="mini-stats" style="color:var(--tinta)">${statCell("Luas wilayah", d.statistik.luas)}${statCell("Dusun", d.statistik.dusun)}${statCell("Penduduk", d.statistik.penduduk)}</div>`)}
        ${sec("o-potensi", "Potensi unggulan", `<div class="pot">${d.potensi.map(p => `<div><b>${esc(p.judul)}</b><p>${esc(p.teks)}</p></div>`).join("")}</div>`)}
        ${sec("o-kebutuhan", "Kebutuhan dan permasalahan", `<ul class="list">${d.kebutuhan.map(k => `<li>${esc(k)}</li>`).join("")}</ul><p style="font-size:14px;opacity:.65">Daftar awal dari kajian pustaka. Akan dilengkapi lewat survei dan diskusi bersama warga.</p>`)}
        ${sec("o-program", "Program terkait", `<div class="linkcards">${progs.map(p => `<button class="linkcard" data-open-prog="${p.id}"><small>${esc(p.klaster.join(" · "))}</small><b>${esc(p.nama)}</b></button>`).join("")}</div>`)}
        ${sec("o-lokasi", "Lokasi", `<p>Titik di peta bersifat indikatif. Lihat lokasi desa di Google Maps untuk rute.</p><a class="btn btn-line" href="${esc(d.maps)}" target="_blank" rel="noopener">Lihat lokasi di Google Maps ↗</a>`)}
        <div class="ov-foot"><button class="btn btn-line" data-close>← Kembali ke Desa</button><button class="btn btn-gold" data-open-desa="${next.id}">Desa berikutnya: ${esc(next.nama)} →</button></div>
      </div>
    </div>`;
  };

  const calcHTML = `
    <div class="calc" id="calc">
      <div>
        <label>Biaya bahan per produksi (Rp)<input type="number" id="cBahan" value="150000" min="0" step="1000" inputmode="numeric"></label>
        <label>Biaya tenaga per produksi (Rp)<input type="number" id="cTenaga" value="80000" min="0" step="1000" inputmode="numeric"></label>
        <label>Kemasan, gas, dan lain-lain (Rp)<input type="number" id="cLain" value="40000" min="0" step="1000" inputmode="numeric"></label>
        <label>Jumlah produk jadi (bungkus)<input type="number" id="cJumlah" value="60" min="1" step="1" inputmode="numeric"></label>
        <label>Target keuntungan: <span id="cMarginV">30</span>%<input type="range" id="cMargin" min="0" max="100" value="30"></label>
      </div>
      <div class="out" aria-live="polite">
        <div><small>Harga pokok per bungkus</small><b id="cHpp">–</b></div>
        <div><small>Saran harga jual (dibulatkan ke atas per Rp500)</small><b id="cJual">–</b></div>
        <div><small>Untung per produksi</small><b id="cUntung" style="font-size:26px">–</b></div>
        <div class="bar" id="cBar"></div>
        <div class="legend"><span style="--c:#C49A45">Bahan</span><span style="--c:#9DB07A">Tenaga</span><span style="--c:#EAE1CF">Lain-lain</span><span style="--c:#6B4A2F">Untung</span></div>
      </div>
    </div>
    <p style="font-size:14px;opacity:.65">Angka awal hanya contoh. Rumus: harga pokok = total biaya ÷ jumlah produk, harga jual = harga pokok × (1 + target untung).</p>`;
  const bindCalc = () => {
    const v = id => Math.max(0, +$("#" + id).value || 0);
    const upd = () => {
      const b = v("cBahan"), t = v("cTenaga"), l = v("cLain"), n = Math.max(1, v("cJumlah")), m = v("cMargin") / 100;
      const tot = b + t + l, hpp = tot / n, jual = hpp * (1 + m), untung = tot * m, all = tot + untung || 1;
      $("#cMarginV").textContent = Math.round(m * 100);
      $("#cHpp").textContent = rupiah(hpp); $("#cJual").textContent = rupiah(Math.ceil(jual / 500) * 500);
      $("#cUntung").textContent = rupiah(untung);
      $("#cBar").innerHTML = [[b, "#C49A45"], [t, "#9DB07A"], [l, "#EAE1CF"], [untung, "#6B4A2F"]].map(([x, c]) => `<i style="width:${x / all * 100}%;background:${c}"></i>`).join("");
    };
    $$("#calc input").forEach(i => i.addEventListener("input", upd)); upd();
  };

  const renderProg = p => {
    const i = D.program.indexOf(p), next = D.program[(i + 1) % D.program.length];
    const desaTerkait = D.desa.filter(d => d.program.includes(p.id));
    $("#ovBackLabel").textContent = "Kembali ke Program Kerja";
    $("#ovCrumb").textContent = `Beranda / Program Kerja / ${p.klaster[0]}`;
    const coba = p.alat === "hitung" && p.id === "kalkulator-hpp" ? sec("o-coba", "Coba sendiri", calcHTML) : "";
    return `<header class="ov-hero"><div class="wrap"><p class="kec">${esc(p.klaster.map(k => "Klaster " + k).join(" · "))} · <span class="stt ${p.status}" style="display:inline-flex;color:var(--emas-2)">${esc(D.status[p.status])}</span></p><h1 id="ovTitle" style="font-size:clamp(40px,6vw,80px)">${esc(p.nama)}</h1><p class="tl">${esc(p.ringkas)}</p></div></header>
    <div class="wrap ov-layout">
      <nav class="toc" aria-label="Isi halaman"><a href="#o-masalah">Masalah</a><a href="#o-cara">Pendekatan</a>${coba ? '<a href="#o-coba">Coba sendiri</a>' : ""}<a href="#o-luaran">Luaran</a><a href="#o-desa">Desa terkait</a></nav>
      <div>
        <p class="sample-note" style="margin-top:0">Contoh program untuk prototipe web, belum proker final.</p>
        ${sec("o-masalah", "Masalah", `<p>${esc(p.masalah)}</p>`)}
        ${sec("o-cara", "Pendekatan kami", `<ol class="steps">${p.pendekatan.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`)}
        ${coba}
        ${sec("o-luaran", "Luaran yang direncanakan", `<ul class="list">${p.luaran.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`)}
        ${sec("o-desa", "Desa terkait", `<div class="linkcards">${desaTerkait.map(d => `<button class="linkcard" data-open-desa="${d.id}"><small>Profil desa</small><b>${esc(d.nama)}</b></button>`).join("") || "<p>Belum ditentukan.</p>"}</div>`)}
        <div class="ov-foot"><button class="btn btn-line" data-close>← Kembali ke Program Kerja</button><button class="btn btn-gold" data-open-prog="${next.id}">Program berikutnya →</button></div>
      </div>
    </div>`;
  };

  let ovFocus = null;
  const showOverlay = q => {
    const d = q.get("desa") && desaById(q.get("desa"));
    const p = q.get("program") && progById(q.get("program"));
    if (!d && !p) {
      if (!ov.hidden) { ov.classList.remove("open"); setTimeout(() => ov.hidden = true, 400); document.body.classList.remove("locked"); ovFocus?.focus(); }
      return;
    }
    if (ov.hidden) ovFocus = document.activeElement;
    ovBody.innerHTML = d ? renderDesa(d) : renderProg(p);
    document.title = `${d ? "Desa " + d.nama : p.nama} · Nirmala Narmada`;
    if (p && $("#calc")) bindCalc();
    ov.hidden = false; ov.scrollTop = 0;
    requestAnimationFrame(() => ov.classList.add("open"));
    document.body.classList.add("locked");
    $("#ovBack").focus({ preventScroll: true });
  };
  const openRoute = o => {
    const q = new URLSearchParams(o);
    history.pushState(o, "", "?" + q.toString());
    showOverlay(q);
  };
  const closeOverlay = () => {
    if (history.state && (history.state.desa || history.state.program)) history.back();
    else { history.replaceState(null, "", location.pathname + location.hash); showOverlay(new URLSearchParams()); }
    document.title = "Nirmala Narmada · KKN-PPM UGM Periode 2";
  };
  addEventListener("popstate", () => { showOverlay(new URLSearchParams(location.search)); if (!location.search) document.title = "Nirmala Narmada · KKN-PPM UGM Periode 2"; });
  $("#ovBack").onclick = closeOverlay;
  ov.addEventListener("click", e => {
    const a = e.target.closest(".toc a");
    if (a) { e.preventDefault(); $(a.getAttribute("href"), ov)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
    if (e.target.closest("[data-close]")) closeOverlay();
  });
  document.addEventListener("click", e => {
    const dd = e.target.closest("[data-open-desa]"), pp = e.target.closest("[data-open-prog]");
    if (dd) openRoute({ desa: dd.dataset.openDesa });
    else if (pp) openRoute({ program: pp.dataset.openProg });
  });
  if (location.search) showOverlay(new URLSearchParams(location.search));

  addEventListener("keydown", e => {
    if (!lb.hidden) {
      if (e.key === "Escape") lbClose();
      if (e.key === "ArrowRight") lbStep(1);
      if (e.key === "ArrowLeft") lbStep(-1);
    } else if (!ov.hidden && e.key === "Escape") closeOverlay();
    else if (menu.classList.contains("open") && e.key === "Escape") setMenu(false);
  });

  /* ---------- Tombol magnet ---------- */
  if (fine && !reduce) document.addEventListener("pointermove", e => {
    const b = e.target.closest?.(".magnetic");
    $$(".magnetic").forEach(m => { if (m !== b) m.style.transform = ""; });
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
  });

  watch(document);
})();
