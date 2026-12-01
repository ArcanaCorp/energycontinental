import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container">
        <div className="eyebrow">404 · PÁGINA NO ENCONTRADA</div>
        <h1>Esta página no está disponible.</h1>
        <p>Puede que el enlace haya cambiado o que la página ya no exista.</p>
        <Link className="button button-dark" href="/">Volver al inicio ↗</Link>
      </div>
    </section>
  );
}
