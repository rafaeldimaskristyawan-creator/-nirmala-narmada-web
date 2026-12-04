/* Nirmala Narmada — lapisan animasi: muncul saat digulir, angka berjalan, ornamen melayang, kartu miring. */
{
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  // 1. Varian kemunculan untuk banyak elemen
  const groups = [
    [".tema-card, .misi, .proposal-l, .narahubung, .tier, .inkind, .flow, .dpl", "mv-up"],
    [".benefit, .phase, .segments li, .pd-steps li", "mv-left"],
    [".mem, .sdg-b, .ph-c, .loc-facts div, .foot-grid > *", "mv-pop"],
    [".step, .map-col", "mv-right"]
  ];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("mv-in"); io.unobserve(e.target); } }), { threshold: .14 });
  const arm = (root = document) => groups.forEach(([sel, cls]) => $$(sel, root).forEach((el, i) => {
    if (el.classList.contains("mv")) return;
    el.classList.add("mv", cls); el.style.setProperty("--d", (i % 6) * 70 + "ms");
    reduce ? el.classList.add("mv-in") : io.observe(el);
  }));

  // 2. Judul bagian: kata muncul bergantian
  $$(".head h2, .proposal h2, .foot-cta h2, .journey h2").forEach(h => {
    if (h.dataset.split) return; h.dataset.split = 1;
    h.innerHTML = h.innerHTML.split(/(<br>)/).map(part => part === "<br>" ? part : part.split(" ").map((w, i) => w ? `<span class="w"><span style="--i:${i}">${w}</span></span>` : "").join(" ")).join("");
    h.classList.add("mv-words"); reduce ? h.classList.add("mv-in") : io.observe(h);
  });

  // 3. Angka berjalan
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; countIO.unobserve(e.target);
    const el = e.target, raw = el.textContent, m = raw.match(/[\d.,]+/); if (!m) return;
    const num = parseFloat(m[0].replace(/\./g, "").replace(",", ".")); if (!isFinite(num) || num === 0) return;
    const dec = (m[0].split(",")[1] || "").length, t0 = performance.now();
    const fmt = v => v.toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const step = now => { const k = Math.min(1, (now - t0) / 1400), v = num * (1 - Math.pow(1 - k, 3)); el.textContent = raw.replace(m[0], fmt(v)); if (k < 1) requestAnimationFrame(step); else el.textContent = raw; };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  if (!reduce) $$(".loc-facts dt, .kcount b, .j-stop li b").forEach(el => countIO.observe(el));

  // 4. Ornamen songket melayang di setiap bagian
  if (!reduce) $$(".band, .tema, .hero").forEach((sec, k) => {
    const box = document.createElement("div"); box.className = "orn"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = Array.from({ length: 5 }, (_, i) => `<i style="--x:${(i * 23 + k * 17) % 96}%;--y:${(i * 37 + k * 11) % 90}%;--s:${10 + (i * 7) % 18}px;--t:${9 + i * 2}s;--dl:-${i * 1.7}s;--c:${["#B86226", "#3F8C83", "#D9B46A", "#C8203F", "#0D3473"][(i + k) % 5]}"></i>`).join("");
    sec.style.position = sec.style.position || "relative"; sec.prepend(box);
  });

  // 5. Kartu miring mengikuti kursor
  if (fine && !reduce) document.addEventListener("pointermove", e => {
    const c = e.target.closest(".card, .benefit, .tema-card, .pd-dcard, .mem:not(.flip)");
    $$(".tilt").forEach(x => { if (x !== c) { x.classList.remove("tilt"); x.style.transform = ""; } });
    if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.classList.add("tilt"); c.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`;
  }, { passive: true });

  // 6. Pita SDGs berjalan di bawah penjelajah SDGs
  const sx = document.querySelector(".sdg-x");
  if (sx) { const ns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17]; sx.insertAdjacentHTML("afterend", `<div class="sdg-marq" aria-hidden="true"><div>${[...ns, ...ns].map(n => `<img src="assets/img/sdg/${n}.webp" alt="" loading="lazy">`).join("")}</div></div>`); }

  // 7. Progres baca di atas
  const bar = document.createElement("div"); bar.className = "readbar"; document.body.append(bar);
  addEventListener("scroll", () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; }, { passive: true });

  arm();
  // Konten dinamis (program, tim) dipasang lagi saat berubah
  let armQ = 0;
  new MutationObserver(() => { if (armQ) return; armQ = requestAnimationFrame(() => { armQ = 0; arm(); }); }).observe(document.getElementById("utama"), { childList: true, subtree: true });
  window.NNmotion = { arm };
}
