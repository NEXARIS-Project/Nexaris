import Link from "next/link";
import Image from "next/image";
import { services, processSteps } from "@nexaris/content";
import { Arrow, ServiceIcons } from "@/components/icons";
import { ProjectCta, SectionIntro } from "@/components/sections";
import { CapabilitySystem } from "@/components/capability-system";

export default function HomePage() {
  return (
    <>
      <section className="hero hero-signature">
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="hero-kicker-index">N / 01</span>
              ESTRATEGIA / DISEÑO / DESARROLLO
            </div>
            <h1>
              Convertimos
              <br />
              retos reales
              <br />
              en <em>soluciones.</em>
            </h1>
            <p className="hero-description">
              Diseñamos y desarrollamos sitios web, software a medida y
              automatizaciones para que las ideas se conviertan en herramientas
              que sí funcionan.
            </p>
            <div className="hero-actions">
              <Link href="/contacto" className="button button-dark">
                Cuéntanos tu proyecto <Arrow />
              </Link>
              <Link href="#servicios" className="text-link">
                Ver qué podemos construir <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <p className="hero-signature-note">
              Equipo fundador involucrado. Proceso claro. Tecnología útil.
            </p>
          </div>
          <CapabilitySystem />
        </div>
      </section>
      <section className="manifesto section-pad">
        <div className="container manifesto-grid">
          <span className="eyebrow">NUESTRO ENFOQUE</span>
          <p>
            No vendemos tecnología por acumular herramientas. Construimos
            <em> lo que resuelve el problema</em>, con decisiones claras desde
            el primer paso.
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
            label="LO QUE PODEMOS CONSTRUIR"
            title={
              <>
                Capacidades reales.
                <br />
                Soluciones concretas.
              </>
            }
          >
            Estas son las áreas en las que trabaja NEXARIS. Definimos el alcance
            según el reto, el contexto y lo que necesita cada proyecto.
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
            <span>DEL RETO AL PRIMER PLAN DE TRABAJO.</span>
            <Link href="/contacto">
              Hablemos de tu proyecto <Arrow />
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
                Un proceso claro.
                <br />
                Avances visibles.
              </>
            }
          >
            Trabajamos en etapas cortas para que sepas qué estamos resolviendo,
            qué sigue y por qué tomamos cada decisión.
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
            <span className="eyebrow">TRABAJO EN EQUIPO</span>
            <p>
              Hablas directamente con las personas que diseñan y construyen tu
              solución.
            </p>
          </div>
        </div>
      </section>
      <section className="portfolio-section section-pad" id="proyectos">
        <div className="container">
          <SectionIntro
            index="03"
            label="PRODUCTO PROPIO · NEXARIS"
            title={
              <>
                Tecnología que
                <br />
                <span className="outline-word">ya está funcionando.</span>
              </>
            }
          >
            No vamos a presentar conceptos como si fueran trabajos de clientes.
            Este es un desarrollo interno real: el sistema que recibe y organiza
            las solicitudes que llegan a nuestra propia web.
          </SectionIntro>
          <article className="real-case-card">
            <div className="real-case-visual">
              <div className="real-case-visual-top">
                <span>N / X</span>
                <span>INTERNAL PRODUCT · 001</span>
              </div>
              <div className="real-case-screen">
                <span className="eyebrow">NEXARIS / ENQUIRY SYSTEM</span>
                <strong>
                  New project
                  <br />
                  enquiry<span>_</span>
                </strong>
                <div className="real-case-screen-lines">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="real-case-screen-footer">
                  <span>API · DATABASE · NOTIFICATIONS</span>
                  <span>LIVE</span>
                </div>
              </div>
              <div className="real-case-visual-bottom">
                <span>BUILT IN-HOUSE</span>
                <span>WE ARE NEXT.</span>
              </div>
            </div>
            <div className="real-case-copy">
              <span className="eyebrow">
                PLATAFORMA INTERNA · EN PRODUCCIÓN
              </span>
              <h3>Un solo flujo para recibir nuevas oportunidades.</h3>
              <p>
                Construimos un formulario conectado a una API que valida los
                datos, registra cada solicitud en PostgreSQL y notifica al
                equipo por Telegram. Así podemos revisar cada requerimiento y
                preparar una respuesta con criterio.
              </p>
              <ul className="real-case-features">
                <li>
                  <span>01</span> Captura y validación de solicitudes
                </li>
                <li>
                  <span>02</span> Persistencia en PostgreSQL
                </li>
                <li>
                  <span>03</span> Notificaciones al equipo por Telegram
                </li>
              </ul>
              <div className="real-case-tags">
                <span>NEXT.JS</span>
                <span>NESTJS</span>
                <span>PRISMA</span>
                <span>POSTGRESQL</span>
                <span>TELEGRAM API</span>
              </div>
              <Link href="/proyectos" className="underlined-link">
                Ver ficha del desarrollo <Arrow />
              </Link>
            </div>
          </article>
          <p className="portfolio-honesty-note">
            Caso de uso propio de NEXARIS. No es un proyecto realizado para un
            cliente.
          </p>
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
