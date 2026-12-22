document.documentElement.classList.add('js');

// Pantalla de carga: se muestra al menos 1.8 s y se oculta al terminar de cargar
const loader = document.querySelector('.gmv-loader');
const t0 = performance.now();
const finish = () => { document.body.classList.add('loaded'); if (loader) loader.classList.add('hide'); };
const done = () => setTimeout(finish, Math.max(0, 1800 - (performance.now() - t0)));
if (document.readyState === 'complete') done(); else addEventListener('load', done);
setTimeout(finish, 5000); // red de seguridad
const top = document.getElementById('top');
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
document.getElementById('year').textContent = new Date().getFullYear();

addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 10), { passive: true });
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
});

const reveals = document.querySelectorAll('.reveal');
const showAll = () => reveals.forEach((el) => el.classList.add('in'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((items) => {
    items.forEach((i) => { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } });
  }, { threshold: 0.05 });
  reveals.forEach((el) => io.observe(el));
  setTimeout(showAll, 3000); // red de seguridad: nada queda oculto
} else {
  showAll();
}

const form = document.getElementById('form');
const estado = document.getElementById('estado');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.nombre || !data.telefono || !data.servicio || !data.mensaje) {
    estado.className = 'err'; estado.textContent = 'Completa nombre, teléfono, servicio y mensaje.'; return;
  }
  estado.className = ''; estado.textContent = 'Enviando...';
  try {
    const r = await fetch('/api/contacto', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => null);
    if (!j || !j.ok) throw new Error((j && j.error) || 'No pudimos enviar el mensaje. Escríbenos por correo o llámanos.');
    estado.className = 'ok'; estado.textContent = 'Mensaje enviado. Te contactaremos pronto.'; form.reset();
  } catch (err) {
    estado.className = 'err'; estado.textContent = err.message || 'No se pudo enviar. Intenta de nuevo.';
  }
});

// Tarjetas de servicios: en pantallas táctiles se abren y cierran al tocar
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', () => {
    if (matchMedia('(hover:none)').matches) card.classList.toggle('open');
  });
});
