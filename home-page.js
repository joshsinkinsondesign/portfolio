// The Aura videos play only while on screen. One button pauses both, and reduced-motion visitors start paused.
(() => {
  const vs = [...document.querySelectorAll('.pf-v')], b = document.querySelector('.pf-pause'); if (!b) return;
  let off = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const seen = new Set();
  const go = (v) => { const p = v.play(); if (p) p.catch(() => {}); };
  const label = () => { b.textContent = off ? 'Play the videos' : 'Pause the videos'; };
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { seen.add(v); if (!off) go(v); } else { seen.delete(v); v.pause(); } }), { threshold: 0.2 });
  vs.forEach((v) => { v.muted = true; io.observe(v); }); label();
  b.addEventListener('click', () => { off = !off; vs.forEach((v) => { if (off) v.pause(); else if (seen.has(v)) go(v); }); label(); });
})();
