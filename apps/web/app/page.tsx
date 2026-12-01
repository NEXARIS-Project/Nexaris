import Link from "next/link";
import Image from "next/image";
import { services, processSteps, projectConcepts } from "@nexaris/content";
import { Arrow, ServiceIcons } from "@/components/icons";
import { ProjectCta, SectionIntro } from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="pulse-dot" />
              ESTUDIO DIGITAL INDEPENDIENTE
              <span className="kicker-rule" />
            </div>
            <h1>
              Transformamos
              <br />
              ideas en <span className="italic">soluciones</span>
              <br />
              <span className="outline-word">digitales.</span>
            </h1>
            <p className="hero-description">
              Diseñamos y desarrollamos experiencias digitales, software y
              tecnología para impulsar empresas y proyectos.
            </p>
            <div className="hero-actions">
              <Link href="/contacto" className="button button-dark">
                Iniciar un proyecto <Arrow />
              </Link>
              <Link href="#servicios" className="text-link">
                Explorar servicios <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Motivo geométrico abstracto NEXARIS"
          >
            <div className="art-grid" />
            <div className="art-circle art-circle-one" />
            <div className="art-circle art-circle-two" />
            <div className="art-axis" />
            <Image
              className="hero-logo"
              src="/brand/marks/nexaris-symbol-only-black-transparent.png"
              alt="Símbolo N de NEXARIS"
              width={473}
              height={412}
              priority
              sizes="(max-width: 680px) 90vw, 48vw"
            />
            <span className="art-label art-label-top">
              N—01
              <br />
              SISTEMA EN MOVIMIENTO
            </span>
            <span className="art-label art-label-bottom">
              IDEAS
              <br />
              ADELANTE <Arrow />
            </span>
            <span className="art-coordinate">06 / 24</span>
          </div>
          <div className="hero-meta">
            <span>
              ESTRATEGIA &nbsp; / &nbsp; DISEÑO &nbsp; / &nbsp; TECNOLOGÍA
            </span>
            <span>EQUIPO FUNDADOR · 02 PERSONAS</span>
            <span>01 — 06</span>
          </div>
        </div>
      </section>
      <section className="manifesto section-pad">
        <div className="container manifesto-grid">
          <span className="eyebrow">
            UNA IDEA
            <br />
            EN MOVIMIENTO
          </span>
          <p>
            Las buenas ideas merecen <em>tomar forma.</em> Combinamos diseño,
            estrategia y tecnología para convertir retos reales en soluciones
            digitales que avanzan.
          </p>
          <Link
            href="/nosotros"
            className="round-arrow"
            aria-label="Conoce nuestra forma de trabajar"
          >
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="services-section section-pad" id="servicios">
        <div className="container">
          <SectionIntro
            index="01"
            label="LO QUE HACEMOS"
            title={
              <>
                Construido para
                <br />
                lo que viene.
              </>
            }
          >
            Cada reto necesita la combinación adecuada. Empezamos por escuchar;
            después diseñamos y construimos lo que tiene sentido para ti.
          </SectionIntro>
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
                  <Arrow />
                </Link>
              </article>
            ))}
          </div>
          <div className="service-bottom">
            <span>IDEAS GRANDES. PRIMEROS PASOS CLAROS.</span>
            <Link href="/contacto">
              Cuéntanos qué tienes en mente <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section className="process-section section-pad" id="proceso">
        <div className="container">
          <SectionIntro
            index="02"
            label="CÓMO TRABAJAMOS"
            title={
              <>
                Claridad en cada
                <br />
                paso del camino.
              </>
            }
          >
            Un proceso compartido, con decisiones visibles y espacio para
            aprender a medida que avanzamos.
          </SectionIntro>
          <div className="process-track">
            {processSteps.map((step) => (
              <article className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-marker" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="process-note">
            <span className="eyebrow">SIEMPRE EN CONVERSACIÓN</span>
            <p>
              Trabajamos contigo desde la primera pregunta hasta el siguiente
              paso.
            </p>
          </div>
        </div>
      </section>
      <section className="portfolio-section section-pad" id="proyectos">
        <div className="container">
          <SectionIntro
            index="03"
            label="POSIBILIDADES EN CONTEXTO"
            title={
              <>
                Lo que podríamos
                <br />
                imaginar juntos.
              </>
            }
          >
            Exploraciones conceptuales para mostrar cómo abordamos problemas
            digitales. No representan proyectos de clientes.
          </SectionIntro>
          <div className="concept-grid">
            {projectConcepts.map((project) => (
              <article className="concept-card" key={project.index}>
                <div
                  className={`concept-art concept-art-${project.index.toLowerCase()}`}
                >
                  <span className="concept-index">{project.index} / 03</span>
                  <div className="concept-orbit" />
                  <span className="concept-bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="concept-chip">N / X</span>
                </div>
                <div className="concept-info">
                  <div>
                    <span className="eyebrow">{project.sector}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="concept-label">{project.label}</span>
                  <p>{project.text}</p>
                </div>
              </article>
            ))}
          </div>
          <Link href="/proyectos" className="underlined-link">
            Explorar las ideas <Arrow />
          </Link>
        </div>
      </section>
      <section className="about-section section-pad" id="nosotros">
        <div className="container about-grid">
          <div className="about-mark">
            <Image
              className="about-symbol"
              src="/brand/marks/nexaris-symbol-only-white-transparent.png"
              alt="Símbolo N de NEXARIS"
              width={473}
              height={412}
              sizes="(max-width: 900px) 80vw, 38vw"
            />
          </div>
          <div className="about-copy">
            <span className="eyebrow">UNA COMPAÑÍA INDEPENDIENTE</span>
            <h2>
              La tecnología
              <br />
              importa cuando
              <br />
              <em>mueve algo.</em>
            </h2>
            <p>
              NEXARIS es una compañía independiente de soluciones digitales.
              Conectamos estrategia, diseño y tecnología para crear
              experiencias, software y automatizaciones que responden a
              necesidades concretas. El equipo fundador participa directamente
              en cada proyecto, desde la primera conversación hasta su
              evolución.
            </p>
            <Link href="/nosotros" className="underlined-link">
              Conoce nuestro enfoque <Arrow />
            </Link>
            <span className="about-note">EQUIPO FUNDADOR · 02 PERSONAS</span>
          </div>
        </div>
      </section>
      <section className="capabilities section-pad">
        <div className="container capabilities-inner">
          <span className="eyebrow">UNA BASE, MUCHAS POSIBILIDADES</span>
          <h2>
            La herramienta correcta
            <br />
            <span>para la pregunta correcta.</span>
          </h2>
          <div className="capability-stamps">
            <span>DISEÑO</span>
            <span>DESARROLLO</span>
            <span>INTEGRACIÓN</span>
            <span>EVOLUCIÓN</span>
          </div>
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
