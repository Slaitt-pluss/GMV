(() => {
  const sec = document.getElementById('contacto');
  const form = document.getElementById('wa-form');
  if (!sec || !form) return;
  const num = (sec.dataset.wa || '').replace(/\D/g, '');
  const estado = document.getElementById('estado');

  const abrir = (texto) => {
    if (!/^52\d{10}$/.test(num)) {
      estado.className = 'err';
      estado.textContent = 'El número de WhatsApp aún no está configurado.';
      sec.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const url = `https://wa.me/${num}?text=${encodeURIComponent(texto)}`;
    if (!window.open(url, '_blank', 'noopener')) location.href = url;
  };

  document.querySelectorAll('.wa-direct').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      abrir(a.dataset.msg || 'Hola, quiero cotizar un servicio de Grupo Médico Vital.');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.nombre.trim() || !d.servicio) {
      estado.className = 'err';
      estado.textContent = 'Escribe tu nombre y elige un servicio.';
      return;
    }
    const lineas = [`Hola, soy ${d.nombre.trim()}. Quiero información sobre: ${d.servicio}.`];
    if (d.turno) lineas.push(`Turno: ${d.turno}`);
    if (d.zona.trim()) lineas.push(`Código postal / zona: ${d.zona.trim()}`);
    if (d.mensaje.trim()) lineas.push(d.mensaje.trim());
    estado.className = '';
    estado.textContent = 'Abriendo WhatsApp…';
    abrir(lineas.join('\n'));
  });
})();
