/* Nirmala Narmada — interaksi ramai: gelembung angka di beranda, pop-up "Tahukah kamu?", konfeti, riak tombol, stiker festival. */
{
  const D = window.NN;
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const colors = ["#B86226", "#3F8C83", "#D9B46A", "#C8203F", "#0D3473", "#E89C66"];

  // 1. Gelembung angka melayang di sekitar lambang
  const art = $("#heroArt");
  if (art) {
    const total = Object.values(D.totalProgram || {}).reduce((a, b) => a + b, 0) || D.program.length;
    const bubbles = [["🌾", "106 ha", "sawah Keru", "t1"], ["🏭", "50", "usaha pangan Mekarsari", "t2"], ["🎓", D.tim.length, "mahasiswa UGM", "t3"], ["🧭", total, "program kerja", "t4"], ["🥥", "97 ha", "kebun kelapa", "t5"]];
    art.insertAdjacentHTML("beforeend", bubbles.map(([e, n, t, c], i) => `<div class="hb ${c}" style="--i:${i}"><span>${e}</span><b>${n}</b><small>${t}</small></div>`).join(""));
  }

  // 2. Konfeti saat lambang diklik
  const burst = (x, y, n = 28) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i"); p.className = "confetti";
      const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 160;
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 60}px;--r:${Math.random() * 720 - 360}deg;background:${colors[i % colors.length]}`;
      document.body.append(p); setTimeout(() => p.remove(), 1200);
    }
  };
  art?.addEventListener("click", e => { burst(e.clientX, e.clientY); });
  window.NNburst = burst;

  // 3. Riak pada tombol
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn, .ktab, .tier-tabs button, .dm-pick button, .dm-items button");
    if (!b || reduce) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple"; s.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`;
    if (getComputedStyle(b).position === "static") b.style.position = "relative";
    b.style.overflow = "hidden"; b.append(s); setTimeout(() => s.remove(), 650);
  });

  // 4. Pop-up "Tahukah kamu?"
  const facts = [
    ["🌾", "Desa Keru punya 106,42 ha sawah dan 97,59 ha kebun kelapa."],
    ["🏭", "Mekarsari adalah sentra industri pangan rumah tangga dengan 50 jenis usaha."],
    ["🦋", "Lambang Nirmala Narmada terinspirasi dari kupu-kupu dan motif songket Lombok."],
    ["🎉", "Narmada Festival digelar di minggu ketujuh, 31 Juli – 7 Agustus 2027."],
    ["🤝", "Ada lima paket kemitraan, dari Bronze sampai Diamond."],
    ["📍", "Narmada berjarak sekitar 10–11 km di timur Kota Mataram."],
    ["🧪", "Setiap program punya prototipe yang bisa kamu coba langsung di halamannya."]
  ];
  const pop = document.createElement("aside");
  pop.className = "tk"; pop.setAttribute("role", "status"); pop.hidden = true;
  pop.innerHTML = `<span class="tk-e"></span><div><small>Tahukah kamu?</small><p></p></div><button aria-label="Tutup">✕</button>`;
  document.body.append(pop);
  let fi = 0, stop = false, tm = null;
  const showFact = () => {
    if (stop || document.body.classList.contains("lock")) return;
    const [e, t] = facts[fi++ % facts.length];
    $(".tk-e", pop).textContent = e; $("p", pop).textContent = t;
    pop.hidden = false; pop.classList.remove("out"); void pop.offsetWidth; pop.classList.add("in");
    clearTimeout(tm); tm = setTimeout(() => { pop.classList.remove("in"); pop.classList.add("out"); }, 7000);
  };
  $("button", pop).onclick = () => { stop = true; pop.classList.remove("in"); pop.classList.add("out"); };
  setTimeout(() => { showFact(); setInterval(showFact, 22000); }, 9000);

  // 5. Stiker yang muncul saat bagian tertentu terlihat
  const stickers = [["#festival", "31 Juli 2027!", "st-fest"], ["#mitra", "Ayo jadi mitra ✨", "st-mitra"], ["#tim", "Halo dari Narmada 👋", "st-tim"], ["#program", "Coba prototipenya ▶", "st-prog"]];
  const sio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; sio.unobserve(en.target);
    const s = en.target.querySelector(".sticker"); s?.classList.add("in");
    if (en.target.id === "festival") { const r = s?.getBoundingClientRect(); r && burst(r.left + r.width / 2, r.top + r.height / 2, 22); }
  }), { threshold: .3 });
  stickers.forEach(([sel, t, c]) => { const sec = $(sel); if (!sec) return; sec.style.position ||= "relative"; sec.insertAdjacentHTML("beforeend", `<span class="sticker ${c}" aria-hidden="true">${t}</span>`); sio.observe(sec); });

  // 6. Jejak kilau kursor di beranda
  if (fine && !reduce) {
    let last = 0;
    $("#beranda")?.addEventListener("pointermove", e => {
      const now = performance.now(); if (now - last < 45) return; last = now;
      const s = document.createElement("i"); s.className = "spark";
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${colors[Math.floor(Math.random() * colors.length)]}`;
      document.body.append(s); setTimeout(() => s.remove(), 800);
    });
  }

  // 7. Konfeti kecil saat paket mitra dipilih
  $("#tierTabs")?.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 16); });
}
