// The contents list follows the section being read. Screens enlarge on click. Videos play only while on screen,
// each has a Pause button, and reduced-motion visitors start paused.
(() => {
  const all = (q) => [...document.querySelectorAll(q)], calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const secs = all('.cs-sec'), toc = all('.cs-toc a');
  const draw = () => { let n = 0; secs.forEach((e, i) => { if (e.getBoundingClientRect().top < window.innerHeight * 0.4) n = i; }); toc.forEach((a, i) => a.setAttribute('aria-current', i === n ? 'true' : 'false')); };
  document.addEventListener('scroll', draw, { passive: true }); draw();

  const box = document.querySelector('.cs-box');
  if (box) {
    let from = null; const btn = box.querySelector('button');
    const close = () => { box.classList.remove('is-open'); if (from) from.focus({ preventScroll: true }); from = null; };
    all('.cs-zoom').forEach((z) => z.addEventListener('click', () => { const i = z.querySelector('img'), o = box.querySelector('img'); o.src = i.src; o.alt = i.alt; from = z; box.classList.add('is-open'); btn.focus({ preventScroll: true }); }));
    box.addEventListener('click', close);
    box.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') close(); if (ev.key === 'Tab') ev.preventDefault(); });
  }

  const holder = (e) => e.closest('figure,.cs-lap'), go = (v) => { const p = v.play(); if (p) p.catch(() => {}); };
  const icon = (b, off, what) => { b.innerHTML = `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${off ? 'M3 1.5v9L10.5 6z' : 'M3 2h2v8H3zM7 2h2v8H7z'}"/></svg>`; b.setAttribute('aria-label', `${off ? 'Play' : 'Pause'} the ${what}`); };
  const label = (v) => { const b = holder(v).querySelector('.cs-pause'); if (b) icon(b, v.dataset.off, 'video'); };
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting && !v.dataset.off) go(v); else v.pause(); }), { threshold: 0.2 });
  all('.cs-v').forEach((v) => { v.muted = true; if (calm) v.dataset.off = '1'; label(v); io.observe(v); });
  all('.cs-pause').forEach((b) => b.addEventListener('click', () => { const v = holder(b).querySelector('video'); if (v.dataset.off) { delete v.dataset.off; go(v); } else { v.dataset.off = '1'; v.pause(); } label(v); }));
})();

// The menu becomes a slim solid bar once the page scrolls.
(() => {
  const nav = document.querySelector('nav[aria-label="Main"]'); if (!nav) return;
  const set = () => nav.classList.toggle('is-stuck', window.scrollY > 8);
  document.addEventListener('scroll', set, { passive: true }); set();
})();
