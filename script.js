// Small enhancements only: image lightbox, current-section nav state, reduced-motion video.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) document.querySelectorAll('video[autoplay]').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });

  // Lightbox for case study images
  let box = null;
  const close = () => { if (box) { box.remove(); box = null; } };
  document.querySelectorAll('img.zoomable').forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', (img.alt || 'Image') + ' — open larger');
    const open = () => {
      close();
      box = document.createElement('div');
      box.className = 'lightbox';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      const big = document.createElement('img');
      const pic = img.closest('picture');
      big.src = img.currentSrc || img.src;
      if (pic && img.currentSrc && img.currentSrc.includes('-mobile')) big.src = img.src;
      big.alt = img.alt;
      box.appendChild(big);
      box.addEventListener('click', close);
      document.body.appendChild(box);
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  // Highlight the nav link for the section in view (home page)
  const links = document.querySelectorAll('.nav a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map([...links].map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const a = map.get(en.target.id);
        if (a && en.isIntersecting) { links.forEach((l) => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
