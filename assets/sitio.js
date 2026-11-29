/* Del terreno al hogar · comportamiento común de todas las páginas */
(() => {
  // marca en el menú la página actual
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.top nav a').forEach(a => {
    if ((a.getAttribute('href') || '').toLowerCase() === here) a.setAttribute('aria-current', 'page');
  });
  const cur = document.querySelector('.top nav a[aria-current="page"]');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center' });

  // aparición suave de tarjetas
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  // un solo video a la vez
  const vids = [...document.querySelectorAll('video')];
  vids.forEach(v => v.addEventListener('play', () => vids.forEach(o => o !== v && o.pause())));
})();
