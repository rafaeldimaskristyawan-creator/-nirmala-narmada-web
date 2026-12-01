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

  /* ---------- Dua desa ---------- */
  $("#villages").innerHTML = D.desa.map(d => `
    <article class="village ${d.id} rv" data-id="${d.id}">
      <p class="role">${esc(d.peran)}</p>
      <h3>${esc(d.nama)}</h3>
      <ul class="meta"><li>${esc(d.penduduk)}</li>${d.luas ? `<li>Luas ${esc(d.luas)}</li>` : ""}<li>Kec. Narmada</li></ul>
      <div class="vseg" role="group" aria-label="Tampilkan">
        <button aria-pressed="true" data-v="potensi">Potensi</button><button aria-pressed="false" data-v="isu">Tantangan</button>
      </div>
      <ul class="vlist">${d.potensi.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="arah">${esc(d.arah)}</p>
      <a class="map" href="${esc(d.maps)}" target="_blank" rel="noopener">Lihat di Google Maps ↗</a>
    </article>`).join("");
  $("#villages").addEventListener("click", e => {
    const b = e.target.closest(".vseg button"); if (!b) return;
    const card = b.closest(".village"), d = D.desa.find(x => x.id === card.dataset.id);
    $$(".vseg button", card).forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".vlist", card).innerHTML = d[b.dataset.v].map(p => `<li class="fade">${esc(p)}</li>`).join("");
  });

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

  /* ---------- Program kerja ---------- */
  const K = Object.keys(D.klaster);
  let fK = "Semua", fD = "all", fQ = "";
  $("#progCount").textContent = D.program.length;
  $("#kTabs").innerHTML = ["Semua", ...K].map((k, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-k="${k}">${k === "Semua" ? "Semua" : esc(k)} <small>${k === "Semua" ? D.program.length : D.program.filter(p => p.klaster === k).length}</small></button>`).join("");
  const cards = $("#cards");
  cards.innerHTML = D.program.map((p, i) => `
    <button class="card" data-k="${esc(p.klaster)}" data-i="${i}" aria-haspopup="dialog">
      <span class="row"><span class="kl">${esc(p.klaster)}${p.lintas.length ? " + lintas klaster" : ""}</span><span class="desa-chip">${esc(p.desa)}</span></span>
      <span class="h">${esc(p.kode)}</span>
      <span class="nm">${esc(p.nama)}</span>
      <span class="tx">${esc(p.teks)}</span>
      <span class="sdgs">${p.sdg.map(n => `<span class="sdg">SDG ${n}</span>`).join("")}</span>
    </button>`).join("");
  const filter = () => {
    let n = 0;
    $$(".card", cards).forEach(c => {
      const p = D.program[+c.dataset.i];
      const okK = fK === "Semua" || p.klaster === fK;
      const okD = fD === "all" || p.desa.includes(fD);
      const hay = (p.kode + " " + p.nama + " " + p.teks + " " + p.kegiatan.join(" ") + " " + p.sasaran).toLowerCase();
      const ok = okK && okD && (!fQ || hay.includes(fQ));
      c.hidden = !ok; if (ok) n++;
    });
    $("#empty").hidden = n > 0;
  };
  $("#kTabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#kTabs button").forEach(x => x.setAttribute("aria-selected", x === b)); fK = b.dataset.k; filter();
  });
  $("#dFilter").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#dFilter button").forEach(x => x.setAttribute("aria-pressed", x === b)); fD = b.dataset.d; filter();
  });
  $("#q").addEventListener("input", e => { fQ = e.target.value.trim().toLowerCase(); filter(); });

  /* ---------- Laci detail ---------- */
  const drawer = $("#drawer"), scrim = $("#scrim"); let lastFocus = null, curIdx = 0;
  const visibleIdx = () => $$(".card:not([hidden])", cards).map(c => +c.dataset.i);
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
  cards.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openDrawer(+c.dataset.i); });
  $("#dClose").onclick = closeDrawer; scrim.onclick = closeDrawer;
  drawer.addEventListener("click", e => {
    const b = e.target.closest("[data-step]"); if (!b) return;
    const list = visibleIdx(), pos = list.indexOf(curIdx);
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
  $("#dpl").innerHTML = `<span class="av">${D.dpl.foto ? `<img src="${esc(D.dpl.foto)}" alt="">` : esc(initials(D.dpl.nama.replace(/^Dr\. Ir\. /, "")))}</span>
    <span><small>${esc(D.dpl.peran)}</small><b>${esc(D.dpl.nama)}</b><span>${esc(D.dpl.asal)}</span></span>`;
  $("#tTabs").innerHTML = ["Semua", ...K].map((k, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-k="${k}">${esc(k)} <small>${k === "Semua" ? T.length : T.filter(m => m.klaster === k).length}</small></button>`).join("");
  const ghosts = Math.max(0, D.targetAnggota - T.length);
  $("#team").innerHTML = T.map(m => `
    <figure class="mem rv" data-k="${esc(m.klaster)}" style="margin:0">
      <div class="ph">${m.foto ? `<img src="${esc(m.foto)}" alt="Foto ${esc(m.nama)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}<span class="ini" aria-hidden="true">${esc(initials(m.nama))}</span><span class="div">${esc(m.divisi)}</span></div>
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

  /* ---------- Muncul saat digulir ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  $$(".head").forEach(h => { h.classList.add("rv"); io.observe(h); });
  if (reduce) $$(".rv").forEach(el => el.classList.add("in"));
}
