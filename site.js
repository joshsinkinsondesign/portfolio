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
