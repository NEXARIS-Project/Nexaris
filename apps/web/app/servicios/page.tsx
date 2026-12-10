import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@nexaris/content";
import { ServiceIcons } from "@/components/icons";
import { ProjectCta, SectionIntro } from "@/components/sections";
export const metadata: Metadata = {
  title: "Services",
  description:
    "Design, development, automation, and technical support for digital products.",
};
export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">NEXARIS CAPABILITIES / 01—06</span>
          <div>
            <h1>
              One idea.
              <br />
              <span className="outline-word">The next</span>
              <br />
              step.
            </h1>
            <p>
              We combine strategy, design, and development to build
              solutions grounded in real needs.
            </p>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <SectionIntro
            index="01"
            label="OUR CAPABILITIES"
            title={
              <>
                We choose the path
                <br />
                that makes sense.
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
                  aria-label={`Enquire about ${service.title}`}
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
