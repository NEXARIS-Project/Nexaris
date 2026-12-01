import Link from "next/link";
import { Arrow } from "@/components/icons";

export function SectionIntro({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-intro">
      <span className="section-index">{index}</span>
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

export function ProjectCta() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">TODO EMPIEZA CON UNA CONVERSACIÓN</span>
          <h2>
            Tu próxima idea
            <br />
            <span>empieza aquí.</span>
          </h2>
        </div>
        <Link
          className="circle-link"
          href="/contacto"
          aria-label="Iniciar un proyecto"
        >
          <Arrow />
        </Link>
        <span className="cta-side">
          NEXARIS
          <br />
          WE ARE NEXT.
        </span>
      </div>
    </section>
  );
}
