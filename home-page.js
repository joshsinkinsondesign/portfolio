// The Aura videos play only while on screen. One button pauses both, and reduced-motion visitors start paused.
(() => {
  const vs = [...document.querySelectorAll('.pf-v')], b = document.querySelector('.pf-pause'); if (!b) return;
  let off = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const seen = new Set();
  const go = (v) => { const p = v.play(); if (p) p.catch(() => {}); };
  const icon = (b, off, what) => { b.innerHTML = `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${off ? 'M3 1.5v9L10.5 6z' : 'M3 2h2v8H3zM7 2h2v8H7z'}"/></svg>`; b.setAttribute('aria-label', `${off ? 'Play' : 'Pause'} the ${what}`); };
  const label = () => icon(b, off, 'videos');
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { seen.add(v); if (!off) go(v); } else { seen.delete(v); v.pause(); } }), { threshold: 0.2 });
  vs.forEach((v) => { v.muted = true; io.observe(v); }); label();
  b.addEventListener('click', () => { off = !off; vs.forEach((v) => { if (off) v.pause(); else if (seen.has(v)) go(v); }); label(); });
})();

// The menu becomes a slim solid bar once the page scrolls.
(() => {
  const nav = document.querySelector('nav[aria-label="Main"]'); if (!nav) return;
  const set = () => nav.classList.toggle('is-stuck', window.scrollY > 8);
  document.addEventListener('scroll', set, { passive: true }); set();
})();
