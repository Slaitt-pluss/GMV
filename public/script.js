(() => {
  const WHATSAPP_PHONE = "52XXXXXXXXXX"; // Cambia por el número real (código país + número)

  const topBar = document.getElementById("top");
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  const loader = document.querySelector(".gmv-loader");
  const form = document.getElementById("gmv-form");
  const estado = document.getElementById("estado");
  const waLink = document.getElementById("wa-link");
  const anio = document.getElementById("anio");

  if (anio) anio.textContent = String(new Date().getFullYear());

  window.addEventListener("scroll", () => {
    topBar?.classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });

  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  const hideLoader = () => loader?.classList.add("hide");
  window.addEventListener("load", () => setTimeout(hideLoader, 900));
  setTimeout(hideLoader, 4500);

  const buildMessage = (fields) => {
    const lines = [
      "Hola, quiero cotizar un servicio de *Grupo Médico Vital*:",
      `• *Nombre:* ${fields.nombre}`,
      `• *Teléfono:* ${fields.telefono}`,
      `• *Servicio:* ${fields.servicio}`,
      `• *Turno:* ${fields.turno || "Por definir"}`,
      `• *Zona / CP:* ${fields.zona || "No indicado"}`,
    ];
    if (fields.correo) lines.push(`• *Correo:* ${fields.correo}`);
    if (fields.mensaje) lines.push(`• *Mensaje:* ${fields.mensaje}`);
    return lines.join("\n");
  };

  const buildWaUrl = (text) =>
    `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;

  if (waLink) {
    waLink.href = buildWaUrl(
      "Hola, quiero cotizar un servicio de *Grupo Médico Vital* (CDMX / Edo. Méx.)."
    );
  }

  if (form && estado) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (String(data.get("empresa") || "").trim() !== "") return;

      const fields = {
        nombre: String(data.get("nombre") || "").trim(),
        telefono: String(data.get("telefono") || "").trim(),
        correo: String(data.get("correo") || "").trim(),
        servicio: String(data.get("servicio") || "").trim(),
        turno: String(data.get("turno") || "").trim(),
        zona: String(data.get("zona") || "").trim(),
        mensaje: String(data.get("mensaje") || "").trim(),
      };

      if (!fields.nombre || !fields.telefono || !fields.servicio) {
        estado.className = "err";
        estado.textContent = "Completa nombre, teléfono y servicio para enviar por WhatsApp.";
        return;
      }

      const url = buildWaUrl(buildMessage(fields));
      const popup = window.open(url, "_blank", "noopener,noreferrer");

      estado.className = "ok";
      if (popup) {
        estado.textContent = "Listo: abrimos WhatsApp con tu solicitud preparada.";
      } else {
        estado.innerHTML = `Tu navegador bloqueó la ventana emergente. <a href="${url}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp aquí</a>.`;
      }
    });
  }
})();