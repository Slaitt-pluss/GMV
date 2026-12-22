(() => {
  const topBar = document.getElementById("top");
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  const loader = document.querySelector(".gmv-loader");
  const form = document.getElementById("gmv-form");
  const estado = document.getElementById("estado");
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

  if (form && estado) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (String(data.get("empresa") || "").trim() !== "") return;

      const nombre = String(data.get("nombre") || "").trim();
      const telefono = String(data.get("telefono") || "").trim();
      const correo = String(data.get("correo") || "").trim();
      const servicio = String(data.get("servicio") || "").trim();
      const turno = String(data.get("turno") || "").trim();
      const zona = String(data.get("zona") || "").trim();
      const mensaje = String(data.get("mensaje") || "").trim();

      if (!nombre || !telefono || !servicio) {
        estado.className = "err";
        estado.textContent = "Completa nombre, teléfono y servicio para cotizar.";
        return;
      }

      const subject = encodeURIComponent(`Solicitud GMV: ${servicio} (${turno})`);
      const body = encodeURIComponent(
        `Nombre: ${nombre}\nTeléfono: ${telefono}\nCorreo: ${correo || "No indicado"}\nServicio: ${servicio}\nTurno: ${turno}\nZona / CP: ${zona || "No indicado"}\nMensaje: ${mensaje || "Sin mensaje"}`
      );

      estado.className = "ok";
      estado.textContent = "Abriendo tu correo con la solicitud. También puedes cotizar directo por WhatsApp.";
      window.location.href = `mailto:grupomedicovitalgmv@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();