import Link from "next/link";

export const metadata = {
  title: "Clientes",
  description: "Sectores y clientes de Energy Continental.",
};

export default function ClientesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow eyebrow-light">NUESTRA EXPERIENCIA</div>
          <h1>Relaciones construidas<br /><em>con confianza.</em></h1>
          <p>Acompañamos a organizaciones que requieren soluciones técnicas para sus instalaciones y operaciones.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container about-layout">
          <div><div className="eyebrow">TRABAJO COLABORATIVO</div><h2>Soluciones para el sector eléctrico y la <em>industria.</em></h2></div>
          <div className="prose"><p>Energy Continental desarrolla servicios para requerimientos vinculados a instalaciones eléctricas, mantenimiento de equipos, proyectos y supervisión de seguridad.</p><p>Estamos preparando una presentación más detallada de proyectos y experiencias ejecutadas. Para solicitar referencias o información sobre nuestra capacidad de atención, contáctanos directamente.</p><Link className="button button-dark" href="/contacto">Solicitar información ↗</Link></div>
        </div>
      </section>
    </>
  );
}
