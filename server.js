require('dotenv').config();
const path = require('path');
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

const servicios = ['Enfermera(o) licenciado', 'Enfermera(o) técnico', 'Auxiliar de enfermería', 'Cuidador(a)', 'Niñera', 'Traslados', 'Laboratorio', 'Cursos', 'Procedimiento de enfermería'];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

app.post('/api/contacto', async (req, res) => {
  const { nombre, correo, telefono, servicio, mensaje, web } = req.body || {};
  if (web) return res.json({ ok: true }); // campo trampa anti-spam
  if (!nombre || !telefono || !mensaje || !servicios.includes(servicio)) {
    return res.status(400).json({ ok: false, error: 'Completa nombre, teléfono, servicio y mensaje.' });
  }
  if (!process.env.SMTP_HOST || !process.env.MAIL_TO) {
    console.log('Contacto recibido (SMTP sin configurar):', { nombre, correo, telefono, servicio, mensaje });
    return res.json({ ok: true });
  }
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (Number(process.env.SMTP_PORT) || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transport.sendMail({
      from: `"Sitio web" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: correo || undefined,
      subject: `Nueva solicitud: ${servicio}`,
      html: `<p><b>Nombre:</b> ${esc(nombre)}</p><p><b>Teléfono:</b> ${esc(telefono)}</p><p><b>Correo:</b> ${esc(correo || '-')}</p><p><b>Servicio:</b> ${esc(servicio)}</p><p>${esc(mensaje)}</p>`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'No pudimos enviar el mensaje. Llámanos o escríbenos por WhatsApp.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Grupo Médico Vital en http://localhost:${port}`));
