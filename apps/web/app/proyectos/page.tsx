import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { ProjectCta } from "@/components/sections";

export const metadata: Metadata = {
  title: "In-house development",
  description:
    "A real in-house product: the NEXARIS platform for receiving, validating, and organizing project enquiries.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">IN-HOUSE PRODUCT / 001</span>
          <div>
            <h1>
              We build.
              <br />
              <span className="outline-word">And put it</span>
              <br />to work.
            </h1>
            <p>
              We showcase real work and clearly distinguish in-house development
              from projects delivered for clients.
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
              <span className="eyebrow">IN-HOUSE CASE STUDY · INTERNAL WORKFLOW</span>
              <h2>Project enquiry platform</h2>
              <p>
                We designed and built the workflow NEXARIS's own website uses to
                receive new project enquiries. It combines a contact interface,
                server-side validation, persistent storage, and internal
                notifications.
              </p>
              <h3>What it does</h3>
              <ul>
                <li>Collects contact details and project context.</li>
                <li>Validates and normalizes information before storing it.</li>
                <li>
                  Stores the enquiry in PostgreSQL and returns a confirmation.
                </li>
                <li>
                  Sends a summary to the team's private Telegram channel.
                </li>
              </ul>
              <h3>Technology stack</h3>
              <div className="project-detail-tags">
                <span>Next.js</span>
                <span>NestJS</span>
                <span>Prisma</span>
                <span>PostgreSQL</span>
                <span>Telegram Bot API</span>
              </div>
              <p className="project-detail-disclaimer">
                This is an internal NEXARIS product, not a commissioned project
                or a client success story.
              </p>
              <Link href="/contacto" className="underlined-link">
                Let's build something for your business <Arrow />
              </Link>
            </div>
          </article>
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
