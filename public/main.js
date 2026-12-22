(() => {
  document.documentElement.classList.add('js');

  // Pantalla de carga: se muestra al menos 1.8 s y se oculta al terminar de cargar
  const loader = document.querySelector('.gmv-loader');
  const t0 = performance.now();
  const finish = () => { document.body.classList.add('loaded'); if (loader) loader.classList.add('hide'); };
  const done = () => setTimeout(finish, Math.max(0, 1800 - (performance.now() - t0)));
  if (document.readyState === 'complete') done(); else addEventListener('load', done);
  setTimeout(finish, 5000); // red de seguridad

  const header = document.getElementById('top');
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });

  // Menú de tres líneas
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1020) setMenu(false); });

  // Aparición al hacer scroll
  const reveals = document.querySelectorAll('.reveal');
  const showAll = () => reveals.forEach((el) => el.classList.add('in'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((items) => {
      items.forEach((i) => { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } });
    }, { threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
    setTimeout(showAll, 3000);
  } else {
    showAll();
  }

  // Tarjetas de servicios: en pantallas táctiles se abren y cierran al tocar
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      if (matchMedia('(hover:none)').matches) card.classList.toggle('open');
    });
  });
})();
