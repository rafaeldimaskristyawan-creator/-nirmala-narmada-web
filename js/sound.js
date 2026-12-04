/* Nirmala Narmada — musik latar & bunyi klik.
   Semua suara dibuat langsung di browser (Web Audio), tanpa file lagu, jadi bebas hak cipta.
   Musik: pola gamelan pentatonis lembut (gong, bonang, saron). Bunyi klik: denting kecil. */
{
  const KEY = "nn-sound";
  let ctx = null, master = null, musicGain = null, fxGain = null, playing = false, timer = null, step = 0;
  const pref = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  let clicks = pref.clicks !== false;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ clicks, music: playing })); } catch {} };

  const init = () => {
    if (ctx) { ctx.state === "suspended" && ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination);
    // gema sederhana
    const delay = ctx.createDelay(); delay.delayTime.value = .32;
    const fb = ctx.createGain(); fb.gain.value = .28; delay.connect(fb); fb.connect(delay);
    const wet = ctx.createGain(); wet.gain.value = .35; delay.connect(wet); wet.connect(master);
    musicGain = ctx.createGain(); musicGain.gain.value = 0; musicGain.connect(master); musicGain.connect(delay);
    fxGain = ctx.createGain(); fxGain.gain.value = .5; fxGain.connect(master);
  };

  // nada logam (bonang/saron): sinus + overtone tidak harmonis, peluruhan cepat
  const metal = (f, t, dur = 1.2, vol = .18, out = musicGain) => {
    [[1, 1], [2.76, .35], [5.4, .12]].forEach(([m, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + .006);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur / m);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05);
    });
  };
  const gong = t => {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 73.4; o2.frequency.value = 74.6; o.type = o2.type = "sine";
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.32, t + .04); g.gain.exponentialRampToValueAtTime(.0001, t + 4.5);
    o.connect(g); o2.connect(g); g.connect(musicGain); o.start(t); o2.start(t); o.stop(t + 4.6); o2.stop(t + 4.6);
  };
  // skala pentatonis (mirip slendro/pelog lembut)
  const S = [293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784];
  const melody = [0, 2, 3, 2, 4, 3, 2, 1, 2, 3, 5, 4, 3, 2, 1, 0, 2, 4, 5, 6, 5, 4, 3, 2, 3, 2, 1, 2, 3, 1, 0, -1];
  const BEAT = .36;
  const schedule = () => {
    const now = ctx.currentTime;
    while (nextT < now + .6) {
      const i = step % melody.length;
      if (step % 16 === 0) gong(nextT);
      if (melody[i] >= 0) metal(S[melody[i]], nextT, 1.4, .13);
      if (step % 2 === 0) metal(S[melody[i] >= 0 ? melody[i] : 0] * 2, nextT + BEAT / 2, .5, .045); // bonang imbal
      if (step % 4 === 2) metal(146.8, nextT, 1.8, .08); // kempul
      nextT += BEAT; step++;
    }
  };
  let nextT = 0;
  const startMusic = () => {
    init(); if (!ctx || playing) return;
    playing = true; nextT = ctx.currentTime + .1; step = 0;
    musicGain.gain.cancelScheduledValues(ctx.currentTime);
    musicGain.gain.setTargetAtTime(.8, ctx.currentTime, .6);
    timer = setInterval(schedule, 120); schedule(); ui(); save();
  };
  const stopMusic = () => {
    if (!playing) return; playing = false;
    musicGain.gain.setTargetAtTime(0, ctx.currentTime, .3);
    setTimeout(() => { if (!playing) clearInterval(timer); }, 1200); ui(); save();
  };

  // bunyi klik: denting dua nada naik
  const blip = (kind = "tap") => {
    if (!clicks) return; init(); if (!ctx) return;
    const t = ctx.currentTime;
    if (kind === "open") { metal(659.3, t, .5, .16, fxGain); metal(987.8, t + .07, .6, .14, fxGain); }
    else if (kind === "ok") { [523.3, 659.3, 784, 1046.5].forEach((f, i) => metal(f, t + i * .06, .5, .12, fxGain)); }
    else if (kind === "no") { metal(220, t, .35, .18, fxGain); metal(207.7, t + .08, .35, .14, fxGain); }
    else metal(880 + Math.random() * 120, t, .25, .12, fxGain);
  };
  window.NNsound = { blip, startMusic, stopMusic };

  document.addEventListener("click", e => {
    if (e.target.closest(".snd")) return;
    const el = e.target.closest("button, a, .card, .mem, summary, input[type=checkbox], [role=tab]");
    if (!el) return;
    if (el.matches(".card, .more-card")) blip("open");
    else if (el.classList.contains("ok") || el.closest(".tier-tabs")) blip("ok");
    else if (el.classList.contains("no") || el.classList.contains("shake")) blip("no");
    else blip();
  }, true);
  document.addEventListener("input", e => { if (e.target.type === "range") { const now = performance.now(); if (now - (window.__rt || 0) > 90) { window.__rt = now; blip(); } } });

  // tombol musik melayang
  const b = document.createElement("button");
  b.className = "snd"; b.type = "button";
  b.innerHTML = `<span class="disc" aria-hidden="true"></span><span class="lbl">Putar musik</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="mute" title="Bunyi klik"></span>`;
  document.body.append(b);
  const ui = () => {
    b.classList.toggle("on", playing);
    b.setAttribute("aria-label", playing ? "Hentikan musik" : "Putar musik gamelan");
    b.querySelector(".mute").textContent = clicks ? "🔔" : "🔕";
  };
  b.addEventListener("click", e => {
    if (e.target.closest(".mute")) { clicks = !clicks; save(); ui(); clicks && blip("ok"); return; }
    playing ? stopMusic() : startMusic();
  });
  ui();
  // musik tidak diputar otomatis (aturan browser); tombol berdenyut sebagai ajakan
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing && ctx) ctx.suspend(); else if (ctx && playing) ctx.resume(); });
}
