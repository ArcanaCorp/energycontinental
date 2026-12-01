import Link from "next/link";
import { services } from "@/data/services";

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="container hero-content">
          <div className="eyebrow eyebrow-light"><span /> INGENIERÍA · MANTENIMIENTO · PROYECTOS</div>
          <h1>Energía confiable.<br /><em>Soluciones que</em><br />impulsan operaciones.</h1>
          <p>Desarrollamos soluciones de ingeniería eléctrica para cuidar tus instalaciones, optimizar tus equipos y dar continuidad a tus proyectos.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contacto">Solicitar cotización <Arrow /></Link>
            <Link className="button button-outline" href="/servicios">Conocer servicios</Link>
          </div>
          <div className="hero-note"><span className="hero-line" /> Servicio especializado para el sector eléctrico e industrial</div>
        </div>
        <div className="hero-index">01 / 04</div>
      </section>

      <section className="intro section-space">
        <div className="container intro-grid">
          <div>
            <div className="eyebrow">ENERGY CONTINENTAL S.A.C.</div>
            <h2>Ingeniería eléctrica con enfoque en <em>seguridad y continuidad.</em></h2>
          </div>
          <div className="intro-copy">
            <p>Somos una empresa peruana especializada en servicios de ingeniería eléctrica, mantenimiento de equipos electromecánicos y ejecución de proyectos para el sector eléctrico y la industria.</p>
            <p>Trabajamos con criterio técnico, seguridad y atención a los requerimientos de cada operación.</p>
            <Link className="text-link" href="/nosotros">Conoce más sobre nosotros <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="services-section section-space">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow">LO QUE HACEMOS</div><h2>Servicios para cada etapa<br /><em>de tu operación.</em></h2></div>
            <Link className="text-link" href="/servicios">Ver todos los servicios <Arrow /></Link>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <Link className="service-card" href={`/servicios/${service.slug}`} key={service.slug}>
                <span className="service-number">{service.number}</span>
                <span className="service-arrow"><Arrow /></span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <span className="card-link">Descubrir servicio <span>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="container statement-inner">
          <div className="eyebrow eyebrow-light">NUESTRO COMPROMISO</div>
          <h2>La energía mueve tu negocio.<br /><em>La confiabilidad lo mantiene en marcha.</em></h2>
          <p>Unimos experiencia técnica y compromiso con la seguridad para acompañar proyectos e instalaciones eléctricas.</p>
          <Link className="button button-primary" href="/contacto">Conversemos sobre tu proyecto <Arrow /></Link>
        </div>
      </section>

      <section className="contact-strip">
        <div className="container contact-strip-inner">
          <div><div className="eyebrow">¿TIENES UN PROYECTO EN MENTE?</div><h2>Hablemos de tu próximo desafío.</h2></div>
          <Link className="button button-dark" href="/contacto">Contactar a un especialista <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
