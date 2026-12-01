import Link from "next/link";
import Image from "next/image";
import { services } from "@nexaris/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Image
              src="/brand/lockups/nexaris-horizontal-white-1400w.png"
              alt="NEXARIS, WE ARE NEXT."
              width={220}
              height={40}
              sizes="220px"
            />
            <p>
              Ideas que toman forma.
              <br />
              Tecnología que te mueve.
            </p>
          </div>
          <div className="footer-phrase">
            <span className="eyebrow">SIGUIENTE, LO CONSTRUIMOS JUNTOS</span>
            <Link href="/contacto">
              Hablemos de tu proyecto <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <span className="eyebrow">EXPLORAR</span>
            <Link href="/#servicios">Servicios</Link>
            <Link href="/proyectos">Proyectos conceptuales</Link>
            <Link href="/nosotros">Nosotros</Link>
          </div>
          <div>
            <span className="eyebrow">SERVICIOS</span>
            {services.slice(0, 4).map((service) => (
              <Link href={`/#${service.slug}`} key={service.slug}>
                {service.title}
              </Link>
            ))}
          </div>
          <div>
            <span className="eyebrow">INFORMACIÓN</span>
            <Link href="/contacto">Contacto</Link>
            <Link href="/privacidad">Privacidad</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NEXARIS</span>
          <span>WE ARE NEXT.</span>
          <span>Soluciones digitales, con intención.</span>
        </div>
      </div>
    </footer>
  );
}
