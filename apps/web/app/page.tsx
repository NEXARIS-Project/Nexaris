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
              STRATEGY / DESIGN / DEVELOPMENT
            </div>
            <h1>
              We turn
              <br />
              real challenges
              <br />
              into <em>solutions.</em>
            </h1>
            <p className="hero-description">
              We design and build websites, custom software, and automations that turn
              ideas into practical tools that work.
            </p>
            <div className="hero-actions">
              <Link href="/contacto" className="button button-dark">
                Tell us about your project <Arrow />
              </Link>
              <Link href="#servicios" className="text-link">
                Explore what we can build <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <p className="hero-signature-note">
              Founder-led. Clear process. Useful technology.
            </p>
          </div>
          <CapabilitySystem />
        </div>
      </section>
      <section className="manifesto section-pad">
        <div className="container manifesto-grid">
          <span className="eyebrow">OUR APPROACH</span>
          <p>
            We do not use technology for its own sake. We build
            <em> what solves the problem</em>, making clear decisions from
            the very first step.
          </p>
          <Link
            href="/nosotros"
            className="round-arrow"
            aria-label="Discover how we work"
          >
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="services-section section-pad" id="servicios">
        <div className="container">
          <SectionIntro
            index="01"
            label="WHAT WE CAN BUILD"
            title={
              <>
                Real capabilities.
                <br />
                Practical solutions.
              </>
            }
          >
            These are the areas NEXARIS works across. We define the scope
            around each project's challenge, context, and needs.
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
            <span>FROM CHALLENGE TO A CLEAR PLAN.</span>
            <Link href="/contacto">
              Let's discuss your project <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section className="process-section section-pad" id="proceso">
        <div className="container">
          <SectionIntro
            index="02"
            label="HOW WE WORK"
            title={
              <>
                A clear process.
                <br />
                Visible progress.
              </>
            }
          >
            We work in focused stages so you always know what we are solving,
            what comes next, and why each decision is made.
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
            <span className="eyebrow">COLLABORATION</span>
            <p>
              You work directly with the people designing and building your
              solution.
            </p>
          </div>
        </div>
      </section>
      <section className="portfolio-section section-pad" id="proyectos">
        <div className="container">
          <SectionIntro
            index="03"
            label="NEXARIS IN-HOUSE PRODUCT"
            title={
              <>
                Technology that
                <br />
                <span className="outline-word">is already at work.</span>
              </>
            }
          >
            We do not present concepts as client work. This is a real in-house
            development: the system that receives and organizes enquiries
            submitted through our own website.
          </SectionIntro>
          <article className="real-case-card">
            <div className="real-case-visual">
              <div className="real-case-visual-top">
                <span>N / X</span>
                <span>IN-HOUSE PRODUCT · 001</span>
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
                  <span>INTERNAL WORKFLOW</span>
                </div>
              </div>
              <div className="real-case-visual-bottom">
                <span>BUILT IN-HOUSE</span>
                <span>WE ARE NEXT.</span>
              </div>
            </div>
            <div className="real-case-copy">
              <span className="eyebrow">
                IN-HOUSE PLATFORM · INTERNAL WORKFLOW
              </span>
              <h3>One streamlined way to receive new opportunities.</h3>
              <p>
                We built a form connected to an API that validates submissions,
                stores each enquiry in PostgreSQL, and notifies the team
                through Telegram. This lets us review each request and
                prepare a considered response.
              </p>
              <ul className="real-case-features">
                <li>
                  <span>01</span> Enquiry capture and validation
                </li>
                <li>
                  <span>02</span> Persistent PostgreSQL storage
                </li>
                <li>
                  <span>03</span> Team notifications through Telegram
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
                View the project overview <Arrow />
              </Link>
            </div>
          </article>
          <p className="portfolio-honesty-note">
            An in-house NEXARIS case study. This was not a client project.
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
            <span className="eyebrow">AN INDEPENDENT COMPANY</span>
            <h2>
              Technology
              <br />
              matters when it
              <br />
              <em>moves things forward.</em>
            </h2>
            <p>
              NEXARIS is an independent digital solutions company.
              We bring strategy, design, and technology together to create
              experiences, software, and automations that address real needs.
              Our founding team is directly involved in every project, from
              the first conversation through ongoing evolution.
            </p>
            <Link href="/nosotros" className="underlined-link">
              Discover our approach <Arrow />
            </Link>
            <span className="about-note">FOUNDING TEAM · 02 PEOPLE</span>
          </div>
        </div>
      </section>
      <section className="capabilities section-pad">
        <div className="container capabilities-inner">
          <span className="eyebrow">ONE FOUNDATION, MANY POSSIBILITIES</span>
          <h2>
            The right tool
            <br />
            <span>for the right question.</span>
          </h2>
          <div className="capability-stamps">
            <span>DESIGN</span>
            <span>DEVELOPMENT</span>
            <span>INTEGRATION</span>
            <span>EVOLUTION</span>
          </div>
        </div>
      </section>
      <ProjectCta />
    </>
  );
}
