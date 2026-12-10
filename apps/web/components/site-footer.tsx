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
              Ideas taking shape.
              <br />
              Technology that moves you.
            </p>
          </div>
          <div className="footer-phrase">
            <span className="eyebrow">WHAT'S NEXT, WE BUILD IT TOGETHER</span>
            <Link href="/contacto">
              Let's discuss your project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <span className="eyebrow">EXPLORE</span>
            <Link href="/#servicios">Services</Link>
            <Link href="/proyectos">In-house projects</Link>
            <Link href="/nosotros">About</Link>
          </div>
          <div>
            <span className="eyebrow">SERVICES</span>
            {services.slice(0, 4).map((service) => (
              <Link href={`/#${service.slug}`} key={service.slug}>
                {service.title}
              </Link>
            ))}
          </div>
          <div>
            <span className="eyebrow">INFORMATION</span>
            <Link href="/contacto">Contact</Link>
            <Link href="/privacidad">Privacy</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NEXARIS</span>
          <span>WE ARE NEXT.</span>
          <span>Digital solutions, built with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
