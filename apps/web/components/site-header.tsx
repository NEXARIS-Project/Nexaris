"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/icons";

const navigation = [
  { number: "01", label: "Servicios", href: "/#servicios" },
  { number: "02", label: "Proceso", href: "/#proceso" },
  { number: "03", label: "Proyectos", href: "/proyectos" },
  { number: "04", label: "Nosotros", href: "/nosotros" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    const background = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#site-shell > .skip-link, #site-shell .header-inner, #site-shell > main, #site-shell > footer",
      ),
    );
    const previousInert = background.map((element) => element.inert);
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    background.forEach((element) => {
      element.inert = true;
    });
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    document.addEventListener("keydown", trapFocus, true);

    return () => {
      document.removeEventListener("keydown", trapFocus, true);
      document.body.style.overflow = previousOverflow;
      background.forEach((element, index) => {
        element.inert = previousInert[index] ?? false;
      });
      if (dialog.open) {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
      }
      window.requestAnimationFrame(() => {
        const trigger = triggerRef.current;
        if (trigger?.getClientRects().length) {
          trigger.focus({ preventScroll: true });
        } else {
          document
            .querySelector<HTMLElement>(".main-nav a[href]")
            ?.focus({ preventScroll: true });
        }
      });
    };
  }, [open]);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    const closeAtDesktop = () => {
      if (window.innerWidth > 840) setOpen(false);
    };
    window.addEventListener("resize", closeAtDesktop);
    return () => window.removeEventListener("resize", closeAtDesktop);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    const dialog = dialogRef.current;
    if (dialog?.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  };
  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      try {
        // Open in the activation handler so the native dialog and React state
        // cannot drift while waiting for a passive effect on mobile browsers.
        dialog.showModal();
      } catch {
        // Keep navigation available in browsers with an incomplete dialog API.
        dialog.setAttribute("open", "");
      }
    }
    setOpen(true);
  };
  const isCurrent = (href: string) => pathname === href;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="NEXARIS, inicio">
          <Image
            src="/brand/lockups/nexaris-horizontal-black-1400w.png"
            alt="NEXARIS, WE ARE NEXT."
            width={210}
            height={38}
            priority
            sizes="(max-width: 840px) 208px, 210px"
          />
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.number}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="nav-cta"
            href="/contacto"
            aria-current={isCurrent("/contacto") ? "page" : undefined}
          >
            Hablemos <Arrow className="nav-arrow" />
          </Link>
        </nav>
        <button
          ref={triggerRef}
          className="menu-button"
          type="button"
          aria-label={
            open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => (open ? closeMenu() : openMenu())}
        >
          <span className="menu-icon" aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="mobile-nav-dialog"
        id="mobile-navigation"
        aria-labelledby="mobile-navigation-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <button
          className="mobile-nav-backdrop"
          type="button"
          aria-label="Cerrar menú usando el fondo"
          onClick={closeMenu}
        />
        <div className="mobile-nav-surface">
          <div className="mobile-nav-topline">
            <Link
              href="/"
              className="mobile-nav-brand"
              aria-label="NEXARIS, inicio"
              onClick={closeMenu}
            >
              <Image
                src="/brand/lockups/nexaris-horizontal-white-1400w.png"
                alt="NEXARIS, WE ARE NEXT."
                width={210}
                height={38}
                sizes="(max-width: 840px) 208px, 210px"
              />
            </Link>
            <button
              ref={closeRef}
              className="mobile-nav-close"
              type="button"
              onClick={closeMenu}
              aria-label="Cerrar menú de navegación"
            >
              <span aria-hidden="true" />
            </button>
          </div>

          <div className="mobile-nav-heading">
            <span className="eyebrow">NEXARIS / EXPLORAR</span>
            <h2 id="mobile-navigation-title">
              Ideas que
              <br />
              avanzan<span>.</span>
            </h2>
          </div>

          <nav className="mobile-nav-links" aria-label="Navegación móvil">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.number}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                <span className="mobile-nav-number">{item.number}</span>
                <span>{item.label}</span>
                <Arrow className="mobile-nav-arrow" />
              </Link>
            ))}
          </nav>

          <Link
            className="mobile-nav-cta"
            href="/contacto"
            aria-current={isCurrent("/contacto") ? "page" : undefined}
            onClick={closeMenu}
          >
            <span>
              <small>¿TIENES UN RETO EN MENTE?</small>
              Hablemos
            </span>
            <Arrow />
          </Link>

          <div className="mobile-nav-foot">
            <span>ESTRATEGIA / DISEÑO / TECNOLOGÍA</span>
            <span>WE ARE NEXT.</span>
          </div>
        </div>
      </dialog>
    </header>
  );
}
