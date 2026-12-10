import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { ProjectCta } from "@/components/sections";

export const metadata: Metadata = {
  title: "Desarrollos propios",
  description:
    "Un caso real de producto interno: la plataforma NEXARIS para recibir, validar y organizar solicitudes de proyectos.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">PRODUCTO PROPIO / 001</span>
          <div>
            <h1>
              Construimos.
              <br />
              <span className="outline-word">Lo ponemos</span>
              <br />a funcionar.
            </h1>
            <p>
              Mostramos trabajo real y distinguimos con claridad los desarrollos
              internos de los proyectos para clientes.
            </p>
          </div>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <article className="project-detail-card">
            <div className="project-detail-visual">
              <span className="eyebrow">NEXARIS / ENQUIRY SYSTEM</span>
              <div className="project-detail-flow">
                <span>WEB FORM</span>
                <i>↓</i>
                <span>API VALIDATION</span>
                <i>↓</i>
                <span>POSTGRESQL</span>
                <i>↓</i>
                <span>TELEGRAM ALERT</span>
              </div>
              <div className="project-detail-status">
                <i /> PRODUCTION WORKFLOW
              </div>
            </div>
            <div className="project-detail-copy">
              <span className="eyebrow">CASO INTERNO · EN PRODUCCIÓN</span>
              <h2>Plataforma de recepción de solicitudes</h2>
              <p>
                Diseñamos y desarrollamos el flujo que utiliza la propia web de
                NEXARIS para recibir nuevos requerimientos. La solución combina
                una interfaz de contacto, validación del lado del servidor,
                almacenamiento persistente y notificaciones internas.
              </p>
              <h3>Qué resuelve</h3>
              <ul>
                <li>Recopila datos de contacto y contexto del proyecto.</li>
                <li>Valida y normaliza la información antes de registrarla.</li>
                <li>
                  Guarda la solicitud en PostgreSQL y devuelve una confirmación.
                </li>
                <li>
                  Envía un resumen al canal privado del equipo mediante
                  Telegram.
                </li>
              </ul>
              <h3>Arquitectura utilizada</h3>
              <div className="project-detail-tags">
                <span>Next.js</span>
                <span>NestJS</span>
                <span>Prisma</span>
                <span>PostgreSQL</span>
                <span>Telegram Bot API</span>
              </div>
              <p className="project-detail-disclaimer">
                Este es un producto interno de NEXARIS. No corresponde a un
                encargo ni a un caso de éxito de un cliente.
              </p>
              <Link href="/contacto" className="underlined-link">
                Construyamos algo para tu negocio <Arrow />
              </Link>
            </div>
          </article>
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
