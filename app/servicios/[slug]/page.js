import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.short } : {};
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow eyebrow-light">SERVICIOS / {service.number}</div>
          <h1>{service.title.split(" ").slice(0, 3).join(" ")}<br /><em>{service.title.split(" ").slice(3).join(" ")}</em></h1>
          <p>{service.short}</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container detail-layout">
          <div><div className="eyebrow">SOLUCIONES ESPECIALIZADAS</div><h2>Respuesta técnica para tus <em>necesidades.</em></h2></div>
          <div className="prose"><p>{service.description}</p><h3>Alcance del servicio</h3><ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul><Link className="button button-dark" href={`/contacto?servicio=${service.slug}`}>Solicitar información ↗</Link></div>
        </div>
      </section>
      <section className="contact-strip"><div className="container contact-strip-inner"><div><div className="eyebrow">¿NECESITAS ESTE SERVICIO?</div><h2>Conversemos sobre tu requerimiento.</h2></div><Link className="button button-dark" href="/contacto">Solicitar cotización ↗</Link></div></section>
    </>
  );
}
