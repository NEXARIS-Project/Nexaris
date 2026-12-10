import Link from "next/link";
import { Arrow } from "@/components/icons";

const flow = [
  { number: "01", title: "Enquiry received", detail: "Web form" },
  { number: "02", title: "Secure validation", detail: "API · NestJS" },
  { number: "03", title: "Persistent record", detail: "PostgreSQL" },
  { number: "04", title: "Team notification", detail: "Telegram" },
];

export function CapabilitySystem() {
  return (
    <aside
      className="production-panel"
      aria-label="NEXARIS in-house enquiry workflow"
    >
      <div className="production-panel-head">
        <span>NEXARIS / IN-HOUSE SYSTEM</span>
        <span className="production-status">
          <i /> INTERNAL WORKFLOW
        </span>
      </div>
      <div className="production-panel-title">
        <span className="eyebrow">REAL CASE · INTERNAL OPERATIONS</span>
        <h2>From an idea to an enquiry ready for review.</h2>
        <p>
          This is how the system we built receives and organizes
          new project enquiries.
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
              aria-label="Step implemented"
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
          <b>API</b> CONNECTED
        </span>
        <span>
          <b>DB</b> CONNECTED
        </span>
        <span>
          <b>01</b> INTEGRATED FLOW
        </span>
      </div>
      <Link href="/proyectos" className="production-panel-link">
        See how we built it <Arrow />
      </Link>
    </aside>
  );
}
