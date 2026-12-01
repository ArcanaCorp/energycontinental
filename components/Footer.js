import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo-panel" aria-label="Energy Continental, inicio">
            <img
              src="/logo.png"
              alt="Energy Continental S.A.C."
              width="1024"
              height="281"
              loading="lazy"
            />
          </Link>
          <p>Soluciones de ingeniería eléctrica para operaciones más seguras, eficientes y confiables.</p>
        </div>
        <div>
          <h3>Explora</h3>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/servicios">Servicios</Link>
          <Link href="/clientes">Clientes</Link>
          <Link href="/contacto">Contacto</Link>
        </div>
        <div>
          <h3>Contáctanos</h3>
          <p>Av. Santa Rosa s/n, Ate, Lima, Perú</p>
          <a href="tel:+51969491123">+51 969 491 123</a>
          <a href="mailto:dguerrero@energycontinental.pe">dguerrero@energycontinental.pe</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Energy Continental S.A.C. Todos los derechos reservados.</span>
          <span>Ingeniería · Mantenimiento · Proyectos eléctricos</span>
        </div>
      </div>
    </footer>
  );
}
