import type { Metadata } from "next";
import Link from "next/link";
import { services, processSteps } from "@nexaris/content";
import { Arrow, ServiceIcons } from "@/components/icons";
import { ProjectCta } from "@/components/sections";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce NEXARIS: una compañía independiente de soluciones digitales que conecta estrategia, diseño y tecnología para convertir retos en soluciones útiles.",
};

const audiences = [
  {
    number: "01",
    title: "Empresas en evolución",
    text: "Organizaciones que necesitan fortalecer su presencia digital, mejorar sus herramientas o conectar mejor sus procesos.",
  },
  {
    number: "02",
    title: "Emprendimientos",
    text: "Proyectos que buscan validar una idea, lanzar un servicio, construir un producto o abrir un nuevo canal digital.",
  },
  {
    number: "03",
    title: "Equipos de trabajo",
    text: "Negocios que quieren reducir tareas repetitivas, organizar información e integrar las herramientas que ya utilizan.",
  },
  {
    number: "04",
    title: "Productos en marcha",
    text: "Iniciativas digitales que necesitan mejorar su experiencia, incorporar funcionalidades o preparar su siguiente etapa.",
  },
];

const principles = [
  {
    number: "01",
    title: "Claridad antes que complejidad",
    text: "Entendemos el problema y definimos prioridades antes de proponer herramientas o funcionalidades.",
  },
  {
    number: "02",
    title: "Tecnología con propósito",
    text: "Elegimos soluciones por su utilidad, contexto y sostenibilidad, no por seguir una tendencia.",
  },
  {
    number: "03",
    title: "Diseño centrado en las personas",
    text: "Buscamos experiencias comprensibles, accesibles y coherentes para quienes usarán cada producto.",
  },
  {
    number: "04",
    title: "Construcción colaborativa",
    text: "Mantenemos conversaciones, revisiones y decisiones visibles durante el desarrollo.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-page-hero">
        <div className="container page-heading">
          <span className="eyebrow">NEXARIS / QUIÉNES SOMOS</span>
          <div>
            <h1>
              Tecnología con
              <br />
              dirección.
              <br />
              <em>Ideas que avanzan.</em>
            </h1>
            <p>
              Somos una compañía independiente de soluciones digitales.
              Conectamos estrategia, diseño y tecnología para ayudar a convertir
              necesidades reales en experiencias, productos y procesos
              digitales.
            </p>
          </div>
        </div>
      </section>

      <section className="about-overview">
        <div className="container about-overview-grid">
          <div className="about-section-label">
            <span className="eyebrow">01 / QUÉ ES NEXARIS</span>
            <span className="about-label-note">WE ARE NEXT.</span>
          </div>
          <div className="about-overview-copy">
            <h2>
              No se trata solo de crear tecnología. Se trata de hacer que algo{" "}
              <em>funcione mejor.</em>
            </h2>
            <p>
              En NEXARIS pensamos cada proyecto desde su contexto: qué necesita
              resolver, a quién debe servir y qué cambio debería producir. A
              partir de ahí unimos pensamiento estratégico, criterio visual y
              desarrollo tecnológico para construir soluciones útiles.
            </p>
            <p>
              Trabajamos desde la primera definición hasta la puesta en marcha y
              la evolución de cada iniciativa. No partimos de paquetes rígidos:
              el alcance, las herramientas y las prioridades se definen según el
              reto.
            </p>
            <div className="about-facts">
              <div className="about-fact">
                <strong>06</strong>
                <span>ÁREAS DE SERVICIO</span>
              </div>
              <div className="about-fact">
                <strong>06</strong>
                <span>ETAPAS DE TRABAJO</span>
              </div>
              <div className="about-fact">
                <strong>02</strong>
                <span>PERSONAS EN EL EQUIPO FUNDADOR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-purpose">
        <div className="container">
          <span className="eyebrow">02 / PROPÓSITO Y DIRECCIÓN</span>
          <div className="about-purpose-grid">
            <article>
              <span className="about-purpose-index">NUESTRA MISIÓN</span>
              <h2>
                Convertir retos en soluciones digitales que aporten valor.
              </h2>
              <p>
                Acompañar a empresas, emprendimientos y equipos a resolver
                necesidades concretas mediante estrategia, diseño y tecnología
                pensados para las personas y para los objetivos de cada
                proyecto.
              </p>
            </article>
            <article>
              <span className="about-purpose-index">NUESTRA VISIÓN</span>
              <h2>Ser un aliado tecnológico para lo que viene.</h2>
              <p>
                Construir relaciones de trabajo basadas en confianza, criterio y
                evolución continua; y desarrollar soluciones digitales capaces
                de crecer junto a las personas y organizaciones que las
                utilizan.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-capabilities page-content">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">03 / QUÉ HACEMOS</span>
            <div>
              <h2>Un equipo. Distintas capacidades. Un mismo propósito.</h2>
              <p>
                Integramos las disciplinas necesarias para dar forma a una
                solución completa, desde la primera idea hasta su evolución.
              </p>
            </div>
          </div>
          <div className="about-capabilities-grid">
            {services.map((service) => (
              <article className="about-capability-card" key={service.slug}>
                <div className="about-capability-top">
                  <span className="about-capability-number">
                    {service.number}
                  </span>
                  <ServiceIcons icons={service.icons} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="about-capability-outcome">
                  {service.outcome}
                </span>
              </article>
            ))}
          </div>
          <Link className="underlined-link" href="/#servicios">
            Ver servicios en detalle <Arrow />
          </Link>
        </div>
      </section>

      <section className="about-audience">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">04 / CON QUIÉN TRABAJAMOS</span>
            <div>
              <h2>Los retos cambian. La intención es la misma.</h2>
              <p>
                Nos interesa colaborar con personas y organizaciones que quieren
                mejorar algo, explorar una oportunidad o construir una nueva
                forma de hacer las cosas.
              </p>
            </div>
          </div>
          <div className="about-audience-grid">
            {audiences.map((item) => (
              <article key={item.number}>
                <span className="eyebrow">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-principles page-content">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">05 / LO QUE NOS GUÍA</span>
            <div>
              <h2>La forma de trabajar también es parte de la solución.</h2>
              <p>
                Buscamos que cada decisión tenga una razón y que el proceso sea
                tan claro como el resultado que queremos construir.
              </p>
            </div>
          </div>
          <div className="about-values about-principles-grid">
            {principles.map((principle) => (
              <article key={principle.number}>
                <span className="eyebrow">{principle.number} / PRINCIPIO</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-process">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">06 / CÓMO LO HACEMOS</span>
            <div>
              <h2>Un camino compartido, de principio a evolución.</h2>
              <p>
                Trabajamos por etapas para mantener el foco, validar decisiones
                y asegurar que cada entrega responda al objetivo acordado.
              </p>
            </div>
          </div>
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
        </div>
      </section>

      <section className="about-team">
        <div className="container about-team-grid">
          <div>
            <span className="eyebrow">07 / EQUIPO FUNDADOR</span>
            <h2>Un equipo cercano, involucrado en cada decisión.</h2>
          </div>
          <div>
            <p>
              NEXARIS está construido por un equipo fundador de dos personas. La
              relación con cada proyecto es directa: escuchamos, definimos,
              proponemos y revisamos contigo cada etapa importante.
            </p>
            <p>
              Creemos en una estructura independiente, colaborativa y flexible,
              donde las capacidades se organizan alrededor de las necesidades
              reales de cada proyecto.
            </p>
            <span className="about-team-note">
              EQUIPO FUNDADOR / 02 PERSONAS / NEXARIS
            </span>
          </div>
        </div>
      </section>

      <ProjectCta />
    </>
  );
}
