import Link from "next/link";
import { Arrow } from "@/components/icons";

const flow = [
  { number: "01", title: "Solicitud recibida", detail: "Formulario web" },
  { number: "02", title: "Validación segura", detail: "API · NestJS" },
  { number: "03", title: "Registro persistente", detail: "PostgreSQL" },
  { number: "04", title: "Aviso al equipo", detail: "Telegram" },
];

export function CapabilitySystem() {
  return (
    <aside
      className="production-panel"
      aria-label="Sistema de solicitudes NEXARIS en producción"
    >
      <div className="production-panel-head">
        <span>NEXARIS / SISTEMA PROPIO</span>
        <span className="production-status">
          <i /> EN PRODUCCIÓN
        </span>
      </div>
      <div className="production-panel-title">
        <span className="eyebrow">CASO REAL · OPERACIÓN INTERNA</span>
        <h2>De una idea a una solicitud lista para atender.</h2>
        <p>
          Así funciona el sistema que construimos para recibir y organizar
          oportunidades de proyecto.
        </p>
      </div>
      <div className="production-flow">
        {flow.map((step, index) => (
          <div className="production-flow-step" key={step.number}>
            <span className="production-flow-number">{step.number}</span>
            <div>
              <strong>{step.title}</strong>
              <small>{step.detail}</small>
            </div>
            <span
              className="production-flow-check"
              aria-label="Etapa implementada"
            >
              ✓
            </span>
            {index < flow.length - 1 && (
              <span className="production-flow-connector" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
      <div className="production-panel-foot">
        <span>
          <b>API</b> RESPONDIENDO
        </span>
        <span>
          <b>DB</b> CONECTADA
        </span>
        <span>
          <b>01</b> FLUJO INTEGRADO
        </span>
      </div>
      <Link href="/proyectos" className="production-panel-link">
        Ver cómo lo construimos <Arrow />
      </Link>
    </aside>
  );
}
