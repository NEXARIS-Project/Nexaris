import type { Metadata } from "next";
import { projectConcepts } from "@nexaris/content";
import { ProjectCta } from "@/components/sections";
export const metadata: Metadata = {
  title: "Exploraciones conceptuales",
  description:
    "Ideas de demostración que muestran cómo NEXARIS piensa problemas y productos digitales.",
};
export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">IDEAS EN EXPLORACIÓN</span>
          <div>
            <h1>
              Posibilidades
              <br />
              en <span className="outline-word">contexto.</span>
            </h1>
            <p>
              Estas piezas conceptuales exploran problemas y respuestas
              posibles. No representan proyectos realizados para clientes.
            </p>
          </div>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <div className="project-page-grid">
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
          <div
            style={{
              borderTop: "1px solid var(--line)",
              marginTop: 75,
              paddingTop: 24,
            }}
          >
            <span className="eyebrow">EL PORTAFOLIO REAL ESTÁ POR VENIR</span>
            <p>
              Aquí mostraremos trabajo realizado cuando existan proyectos y
              autorización para compartirlos. Mientras tanto, estas
              exploraciones son únicamente demostrativas.
            </p>
          </div>
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
