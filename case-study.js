// Contents list follows the section being read; screens enlarge on click; videos can be paused; the menu adapts to what is behind it.
(() => {
  const $ = (q) => [...document.querySelectorAll(q)], box = document.querySelector('.ec-box'); let from = null;
  const close = () => { box.classList.remove('is-open'); if (from) from.focus(); from = null; };
  const click = (ev) => {
    const t = ev.target, z = t.closest && t.closest('.ec-zoom'), p = t.closest && t.closest('.ec-pause');
    if (z) { const i = z.querySelector('img'), o = box.querySelector('img'); o.src = i.src; o.alt = i.alt; from = z; box.classList.add('is-open'); box.querySelector('button').focus(); }
    else if (p) { const v = p.parentElement.querySelector('video'); if (v.paused) { v.play(); p.textContent = 'Pause'; } else { v.pause(); p.textContent = 'Play'; } }
    else if (box.contains(t)) close();
  };
  const key = (ev) => { if (!box.classList.contains('is-open')) return; if (ev.key === 'Escape') close(); if (ev.key === 'Tab') { ev.preventDefault(); box.querySelector('button').focus(); } };
  const nav = () => {
    const n = document.querySelector('.nv'), top = document.querySelector('#top'); if (!n || !top) return;
    n.classList.toggle('is-moved', top.getBoundingClientRect().top < -24);
    const light = $('[data-tone="light"]').filter((x) => !x.matches('.ed-s:not(.is-on)')).map((x) => x.getBoundingClientRect());
    n.querySelectorAll('.nv-g').forEach((g) => {
      const r = g.getBoundingClientRect(), y = r.top + r.height / 2;
      const under = light.reduce((s, b) => s + (b.top <= y && b.bottom >= y ? Math.max(0, Math.min(r.right, b.right) - Math.max(r.left, b.left)) : 0), 0);
      g.classList.toggle('on-light', under > r.width * 0.45);
    });
  };
  const draw = () => { nav(); const s = $('.ec-sec'); let n = 0; s.forEach((e, i) => { if (e.getBoundingClientRect().top < window.innerHeight * 0.4) n = i; }); $('.ec-toc a').forEach((a, i) => a.setAttribute('aria-current', i === n ? 'true' : 'false')); };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) $('.ec-vid').forEach((f) => { f.querySelector('video').pause(); f.querySelector('.ec-pause').textContent = 'Play'; });
  document.addEventListener('click', click); box.addEventListener('keydown', key); document.addEventListener('scroll', draw, { passive: true, capture: true });
  draw();
})();
