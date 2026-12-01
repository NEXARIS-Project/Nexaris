"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Arrow } from "@/components/icons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="NEXARIS, inicio"
          onClick={closeMenu}
        >
          <Image
            src="/brand/lockups/nexaris-horizontal-black-1400w.png"
            alt="NEXARIS, WE ARE NEXT."
            width={210}
            height={38}
            priority
            sizes="210px"
          />
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-label={
            open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-icon" aria-hidden="true" />
          <span className="sr-only">Menú</span>
        </button>
        <nav
          className="main-nav"
          id="primary-nav"
          aria-label="Navegación principal"
          data-open={open}
        >
          <Link href="/#servicios" onClick={closeMenu}>
            Servicios
          </Link>
          <Link href="/#proceso" onClick={closeMenu}>
            Proceso
          </Link>
          <Link href="/proyectos" onClick={closeMenu}>
            Proyectos
          </Link>
          <Link href="/nosotros" onClick={closeMenu}>
            Nosotros
          </Link>
          <Link className="nav-cta" href="/contacto" onClick={closeMenu}>
            Hablemos
            <span aria-hidden="true">
              <Arrow className="nav-arrow" />
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
