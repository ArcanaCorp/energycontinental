import Link from "next/link";
import { services } from "@/data/services";

export const metadata = {
  title: "Servicios",
  description: "Servicios de ingeniería eléctrica, mantenimiento, proyectos BT y MT y consultoría HSEQ.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow eyebrow-light">NUESTRAS CAPACIDADES</div>
          <h1>Servicios que conectan<br /><em>ingeniería y resultados.</em></h1>
          <p>Soluciones especializadas para instalaciones eléctricas, equipos y proyectos del sector industrial.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <div className="section-heading"><div><div className="eyebrow">INGENIERÍA · MANTENIMIENTO · HSEQ</div><h2>¿Cómo podemos <em>ayudarte?</em></h2></div></div>
          <div className="service-grid service-grid-page">
            {services.map((service) => (
              <Link className="service-card" href={`/servicios/${service.slug}`} key={service.slug}>
                <span className="service-number">{service.number}</span><span className="service-arrow">↗</span>
                <h3>{service.title}</h3><p>{service.short}</p><span className="card-link">Ver detalle →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
