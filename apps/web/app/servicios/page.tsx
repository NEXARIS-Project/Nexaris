import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@nexaris/content";
import { ServiceIcons } from "@/components/icons";
import { ProjectCta, SectionIntro } from "@/components/sections";
export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Diseño, desarrollo, automatización y acompañamiento técnico para ideas digitales.",
};
export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">CAPACIDADES NEXARIS / 01—06</span>
          <div>
            <h1>
              Una idea.
              <br />
              <span className="outline-word">El siguiente</span>
              <br />
              paso.
            </h1>
            <p>
              Combinamos estrategia, diseño y desarrollo para construir
              soluciones que parten de necesidades reales.
            </p>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <SectionIntro
            index="01"
            label="NUESTRAS CAPACIDADES"
            title={
              <>
                Elegimos el camino
                <br />
                que tiene sentido.
              </>
            }
          />
          <div className="service-list">
            {services.map((service) => (
              <article
                className="service-row"
                id={service.slug}
                key={service.slug}
              >
                <span className="service-number">{service.number}</span>
                <div className="service-main">
                  <h3 className="service-title">
                    <ServiceIcons icons={service.icons} />
                    <span>{service.title}</span>
                  </h3>
                  <p>{service.description}</p>
                </div>
                <span className="service-outcome">{service.outcome}</span>
                <Link
                  href="/contacto"
                  className="service-link"
                  aria-label={`Consultar sobre ${service.title}`}
                >
                  ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
