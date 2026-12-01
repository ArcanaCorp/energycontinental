"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ContactForm() {
  const searchParams = useSearchParams();
  const service = searchParams.get("servicio") || "";
  const serviceLabels = {
    "planos-electricos": "Planos eléctricos y diagramas unifilares",
    "mantenimiento-electrico": "Mantenimiento de equipos eléctricos",
    "aceite-dielectrico": "Tratamiento de aceite dieléctrico",
    "puesta-a-tierra": "Sistemas de puesta a tierra",
    "proyectos-electricos": "Proyectos eléctricos BT y MT",
    "consultoria-hseq": "Consultoría, supervisión e inspección HSEQ",
  };

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const company = data.get("company");
    const email = data.get("email");
    const phone = data.get("phone");
    const selectedService = data.get("service");
    const message = data.get("message");
    const body = [
      "Solicitud de cotización desde la web",
      "",
      `Nombre: ${name}`,
      `Empresa: ${company || "No especificada"}`,
      `Correo: ${email}`,
      `Teléfono: ${phone}`,
      `Servicio: ${selectedService}`,
      "",
      `Detalle: ${message}`,
    ].join("\n");
    window.location.href = `mailto:dguerrero@energycontinental.pe?subject=${encodeURIComponent("Solicitud de información - Energy Continental")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Nombre completo<input name="name" required placeholder="Tu nombre" /></label>
        <label>Empresa<input name="company" placeholder="Nombre de tu empresa" /></label>
      </div>
      <div className="form-row">
        <label>Correo electrónico<input name="email" type="email" required placeholder="nombre@empresa.com" /></label>
        <label>Teléfono<input name="phone" type="tel" required placeholder="+51 900 000 000" /></label>
      </div>
      <label>Servicio de interés
        <select name="service" defaultValue={service}>
          <option value="">Selecciona un servicio</option>
          {Object.entries(serviceLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          <option value="otro">Otro requerimiento</option>
        </select>
      </label>
      <label>Cuéntanos sobre tu requerimiento<textarea name="message" rows="5" required placeholder="Describe brevemente tu proyecto o necesidad..." /></label>
      <button className="button button-primary" type="submit">Preparar solicitud <span>↗</span></button>
      <small>Se abrirá tu aplicación de correo para enviar la solicitud.</small>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow eyebrow-light">HABLEMOS</div>
          <h1>Tu próximo proyecto<br /><em>comienza aquí.</em></h1>
          <p>Cuéntanos qué necesitas. Nuestro equipo podrá orientarte sobre el servicio adecuado.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container contact-layout">
          <div className="contact-info">
            <div className="eyebrow">CONTACTO DIRECTO</div><h2>Estamos listos para <em>escucharte.</em></h2>
            <div className="contact-detail"><span>LLÁMANOS</span><a href="tel:+51969491123">+51 969 491 123</a></div>
            <div className="contact-detail"><span>ESCRÍBENOS</span><a href="mailto:dguerrero@energycontinental.pe">dguerrero@energycontinental.pe</a></div>
            <div className="contact-detail"><span>VISÍTANOS</span><p>Av. Santa Rosa s/n, Ate, Lima, Perú</p></div>
            <a className="whatsapp-link" href="https://wa.me/51969491123" target="_blank" rel="noreferrer">Contactar por WhatsApp ↗</a>
          </div>
          <div className="contact-form-wrap"><h3>Solicita información o una cotización</h3><Suspense fallback={<p>Cargando formulario…</p>}><ContactForm /></Suspense></div>
        </div>
      </section>
    </>
  );
}
