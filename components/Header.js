"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  ["Inicio", "/"],
  ["Nosotros", "/nosotros"],
  ["Servicios", "/servicios"],
  ["Clientes", "/clientes"],
  ["Contacto", "/contacto"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Lima, Perú · Atención a nivel nacional</span>
          <a href="tel:+51969491123">+51 969 491 123</a>
        </div>
      </div>
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Energy Continental, inicio" onClick={() => setOpen(false)}>
          <img
            className="brand-logo"
            src="/logo.png"
            alt="Energy Continental S.A.C."
            width="1024"
            height="281"
            fetchPriority="high"
          />
        </Link>
        <button className="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link className="nav-cta" href="/contacto" onClick={() => setOpen(false)}>Solicitar cotización <span>↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
