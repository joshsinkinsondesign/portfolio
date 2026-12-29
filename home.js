// The statement lights up as it scrolls in; the menu adapts to what is behind it.
(() => {
  const $ = (q) => [...document.querySelectorAll(q)];
  const nav = () => {
    const n = document.querySelector('.nv'), top = document.querySelector('#top'); if (!n || !top) return;
    n.classList.toggle('is-moved', top.getBoundingClientRect().top < -24);
    const light = $('[data-tone="light"]').map((x) => x.getBoundingClientRect());
    n.querySelectorAll('.nv-g').forEach((g) => {
      const r = g.getBoundingClientRect(), y = r.top + r.height / 2;
      const under = light.reduce((s, b) => s + (b.top <= y && b.bottom >= y ? Math.max(0, Math.min(r.right, b.right) - Math.max(r.left, b.left)) : 0), 0);
      g.classList.toggle('on-light', under > r.width * 0.45);
    });
  };
  const draw = () => {
    nav();
    const s = document.querySelector('.ed-state'); if (!s) return;
    const r = s.getBoundingClientRect(), h = window.innerHeight, k = Math.max(0, Math.min(1, (h * 0.92 - r.top - 200) / (h * 0.55))), w = $('.ed-w');
    w.forEach((x, i) => { x.style.opacity = i / w.length <= k ? 1 : 0.16; });
  };
  document.addEventListener('scroll', draw, { passive: true, capture: true });
  draw();
})();
