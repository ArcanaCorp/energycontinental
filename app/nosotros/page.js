import Link from "next/link";

export const metadata = {
  title: "Nosotros",
  description: "Conoce a Energy Continental S.A.C., empresa peruana de ingeniería y servicios eléctricos.",
};

export default function NosotrosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow eyebrow-light">LA EMPRESA</div>
          <h1>Experiencia técnica.<br /><em>Compromiso real.</em></h1>
          <p>Conoce quiénes somos y cómo acompañamos a nuestros clientes en sus desafíos eléctricos e industriales.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container about-layout">
          <div><div className="eyebrow">ACERCA DE NOSOTROS</div><h2>Soluciones especializadas para un sector que <em>no se detiene.</em></h2></div>
          <div className="prose">
            <p>Energy Continental S.A.C. es una empresa peruana que brinda servicios especializados de ingeniería eléctrica, mantenimiento de equipos electromecánicos, pruebas y diagnóstico de transformadores, subestaciones, tableros y sistemas de puesta a tierra.</p>
            <p>Atendemos requerimientos del sector eléctrico y la industria a nivel nacional, basando nuestro trabajo en el conocimiento técnico, las normas aplicables y la experiencia de nuestro equipo.</p>
            <p>Nuestro propósito es contribuir a la continuidad y confiabilidad de las operaciones mediante soluciones responsables, seguras y oportunas.</p>
          </div>
        </div>
      </section>
      <section className="values-section section-space">
        <div className="container values-grid">
          <article><span>01</span><h3>Misión</h3><p>Brindar servicios de ingeniería eléctrica, mantenimiento, supervisión y soluciones integrales que contribuyan a la eficiencia y crecimiento de nuestros clientes.</p></article>
          <article><span>02</span><h3>Visión</h3><p>Consolidarnos como una empresa reconocida por la calidad de nuestros servicios y por aportar soluciones de excelencia en ingeniería eléctrica.</p></article>
          <article><span>03</span><h3>Compromiso</h3><p>Actuar con responsabilidad técnica, priorizando la seguridad, la calidad del servicio y el cuidado del entorno en cada intervención.</p></article>
        </div>
      </section>
      <section className="contact-strip"><div className="container contact-strip-inner"><div><div className="eyebrow">TRABAJEMOS JUNTOS</div><h2>Cuéntanos qué necesita tu operación.</h2></div><Link className="button button-dark" href="/contacto">Contáctanos ↗</Link></div></section>
    </>
  );
}
