// Videos play only while they are on screen. Visitors who ask for less motion start paused.
(() => {
  const all = (q) => [...document.querySelectorAll(q)], vids = all('.mv-v'), home = document.querySelector('.mv-home');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = (v) => home ? document.querySelector('.mv-play') : v.closest('figure').querySelector('.mv-play');
  const group = (b) => home ? vids : [b.closest('figure').querySelector('video')];
  const face = (b, off) => { b.setAttribute('aria-label', `${off ? 'Play' : 'Pause'} the video${home ? 's' : ''}`); b.querySelector('path').setAttribute('d', off ? 'M3 1.5v9L10.5 6z' : 'M3 2h2v8H3zM7 2h2v8H7z'); };
  const off = (b, on) => { group(b).forEach((v) => { v.dataset.off = on ? '1' : ''; if (on) v.pause(); else if (v.dataset.seen) go(v); }); face(b, on); };
  // Some phones block autoplay (low power mode), so the button then offers Play.
  const go = (v) => { const p = v.play(); if (p) p.catch((e) => { if (e.name === 'NotAllowedError') off(btn(v), true); }); };
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { v.dataset.seen = isIntersecting ? '1' : ''; if (!isIntersecting) v.pause(); else if (!v.dataset.off) go(v); }), { threshold: 0.15 });
  vids.forEach((v) => { v.muted = true; v.loop = true; if (calm) { v.dataset.off = '1'; face(btn(v), true); } io.observe(v); });

  // Screens enlarge on click.
  const box = document.querySelector('.mv-box');
  document.addEventListener('click', (ev) => {
    const near = (q) => ev.target.closest(q), b = near('.mv-play'), z = near('.mv-zoom');
    if (b) off(b, !group(b)[0].dataset.off);
    else if (z) { const i = z.querySelector('img'), o = box.querySelector('img'); o.src = i.currentSrc || i.src; o.alt = i.alt; o.style.width = /\.svg/.test(o.src) ? `min(92vw, ${84 * i.width / i.height}vh)` : ''; box.showModal(); }
    else if (box && near('.mv-box')) box.close();
  });

  // The contents list follows the section being read.
  const secs = all('.mv-sec'), toc = all('.mv-toc a');
  if (toc.length) { const mark = () => { let n = -1; secs.forEach((e, i) => { if (e.getBoundingClientRect().top < innerHeight * 0.45) n = i; }); toc.forEach((a, i) => { if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }; document.addEventListener('scroll', mark, { passive: true }); mark(); }
})();

// Before and after slider on the Aura page.
(() => {
  document.querySelectorAll('.mv-ba').forEach((ba) => {
    const stage = ba.querySelector('.mv-stage'), grip = ba.querySelector('.mv-grip'), pairs = [...ba.querySelectorAll('.mv-pair')], tabs = [...ba.querySelectorAll('.mv-tab')]; home = +ba.dataset[window.matchMedia('(max-width: 640px)').matches ? 'startM' : 'start']; let x = home, held = false, from = null;
    const set = (v) => { x = Math.max(0, Math.min(100, v)); stage.style.setProperty('--x', x + '%'); grip.setAttribute('aria-valuenow', Math.round(x)); grip.setAttribute('aria-valuetext', Math.round(x) + '% ' + ba.dataset.a); };
    const at = (e) => { const r = stage.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
    stage.addEventListener('pointerdown', (e) => { if (e.button) return; held = true; from = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; stage.setPointerCapture(e.pointerId); if (!from) { at(e); e.preventDefault(); grip.focus({ preventScroll: true }); } });
    stage.addEventListener('pointermove', (e) => {
      if (!held) return;
      // On touch, wait for a clear sideways drag so scrolling past doesn't move the slider.
      if (from) { const dx = Math.abs(e.clientX - from[0]), dy = Math.abs(e.clientY - from[1]); if (dx < 6 || dx < dy) { if (dy > 10) held = false; return; } from = null; }
      at(e);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => stage.addEventListener(n, () => { held = false; }));
    stage.addEventListener('click', at);
    grip.addEventListener('keydown', (e) => { const d = { ArrowLeft: x - 5, ArrowDown: x - 5, ArrowRight: x + 5, ArrowUp: x + 5, PageDown: x - 20, PageUp: x + 20, Home: 0, End: 100 }[e.key]; if (d !== undefined) { set(d); e.preventDefault(); } });
    tabs.forEach((b, i) => b.addEventListener('click', () => { pairs.forEach((p, k) => { p.hidden = k !== i; }); tabs.forEach((t, k) => t.setAttribute('aria-pressed', k === i ? 'true' : 'false')); set(home); }));
    set(home);
    // The other screens load once this one is on screen, so switching is instant.
    const near = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { ba.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); near.disconnect(); } }, { rootMargin: '300px' }); near.observe(ba);
  });
})();
