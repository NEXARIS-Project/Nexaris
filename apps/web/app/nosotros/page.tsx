import type { Metadata } from "next";
import Link from "next/link";
import { services, processSteps } from "@nexaris/content";
import { Arrow, ServiceIcons } from "@/components/icons";
import { ProjectCta } from "@/components/sections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet NEXARIS, an independent digital solutions company bringing strategy, design, and technology together to turn challenges into useful solutions.",
};

const audiences = [
  {
    number: "01",
    title: "Growing businesses",
    text: "Organizations looking to strengthen their digital presence, improve their tools, or better connect their processes.",
  },
  {
    number: "02",
    title: "Startups & ventures",
    text: "Projects looking to validate an idea, launch a service, build a product, or open a new digital channel.",
  },
  {
    number: "03",
    title: "Teams",
    text: "Businesses that want to reduce repetitive tasks, organize information, and integrate the tools they already use.",
  },
  {
    number: "04",
    title: "Established products",
    text: "Digital initiatives that need to improve their experience, add features, or prepare for their next stage.",
  },
];

const principles = [
  {
    number: "01",
    title: "Clarity over complexity",
    text: "We understand the problem and define priorities before proposing tools or features.",
  },
  {
    number: "02",
    title: "Purposeful technology",
    text: "We choose solutions for their usefulness, context, and sustainability—not to follow a trend.",
  },
  {
    number: "03",
    title: "Human-centered design",
    text: "We aim for clear, accessible, and consistent experiences for the people who use each product.",
  },
  {
    number: "04",
    title: "Collaborative development",
    text: "We keep conversations, reviews, and decisions transparent throughout development.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-page-hero">
        <div className="container page-heading">
          <span className="eyebrow">NEXARIS / ABOUT US</span>
          <div>
            <h1>
              Technology with
              <br />
              direction.
              <br />
              <em>Ideas that move forward.</em>
            </h1>
            <p>
              We are an independent digital solutions company.
              We bring strategy, design, and technology together to turn
              real needs into digital experiences, products, and processes.
            </p>
          </div>
        </div>
      </section>

      <section className="about-overview">
        <div className="container about-overview-grid">
          <div className="about-section-label">
            <span className="eyebrow">01 / WHAT IS NEXARIS</span>
            <span className="about-label-note">WE ARE NEXT.</span>
          </div>
          <div className="about-overview-copy">
            <h2>
              It's not just about creating technology. It's about making things
              <em> work better.</em>
            </h2>
            <p>
              At NEXARIS, we approach every project in context: what it needs
              to solve, who it should serve, and what change it should create.
              From there, we bring strategic thinking, visual judgment, and
              technology together to build useful solutions.
            </p>
            <p>
              We work from the initial definition through implementation and
              the ongoing evolution of each initiative. We do not rely on rigid
              packages: scope, tools, and priorities are shaped around the
              challenge.
            </p>
            <div className="about-facts">
              <div className="about-fact">
                <strong>06</strong>
                <span>SERVICE AREAS</span>
              </div>
              <div className="about-fact">
                <strong>06</strong>
                <span>WORK STAGES</span>
              </div>
              <div className="about-fact">
                <strong>02</strong>
                <span>FOUNDING TEAM MEMBERS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-purpose">
        <div className="container">
          <span className="eyebrow">02 / PURPOSE & DIRECTION</span>
          <div className="about-purpose-grid">
            <article>
              <span className="about-purpose-index">OUR MISSION</span>
              <h2>
                Turn challenges into digital solutions that create value.
              </h2>
              <p>
                We help businesses, startups, and teams solve concrete needs
                through strategy, design, and technology shaped around people
                and each project's goals.
              </p>
            </article>
            <article>
              <span className="about-purpose-index">OUR VISION</span>
              <h2>Be a technology partner for what's next.</h2>
              <p>
                Build working relationships based on trust, sound judgment, and
                continuous improvement—and develop digital solutions that grow
                alongside the people and organizations who use them.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-capabilities page-content">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">03 / WHAT WE DO</span>
            <div>
              <h2>One team. Different capabilities. One shared purpose.</h2>
              <p>
                We bring together the disciplines needed to shape a complete
                solution, from the first idea through its evolution.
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
            Explore our services <Arrow />
          </Link>
        </div>
      </section>

      <section className="about-audience">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">04 / WHO WE WORK WITH</span>
            <div>
              <h2>Challenges change. The intention stays the same.</h2>
              <p>
                We work with people and organizations who want to improve
                something, explore an opportunity, or build a new way of doing
                things.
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
            <span className="eyebrow">05 / WHAT GUIDES US</span>
            <div>
              <h2>The way we work is part of the solution.</h2>
              <p>
                We want every decision to have a reason and the process to be
                as clear as the outcome we aim to build.
              </p>
            </div>
          </div>
          <div className="about-values about-principles-grid">
            {principles.map((principle) => (
              <article key={principle.number}>
                <span className="eyebrow">{principle.number} / PRINCIPLE</span>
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
            <span className="eyebrow">06 / HOW WE WORK</span>
            <div>
              <h2>A shared path, from start to evolution.</h2>
              <p>
                We work in stages to stay focused, validate decisions, and
                ensure every delivery supports the agreed goal.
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
            <span className="eyebrow">07 / FOUNDING TEAM</span>
            <h2>A hands-on team, involved in every decision.</h2>
          </div>
          <div>
            <p>
              NEXARIS is built by a two-person founding team. Our relationship
              with every project is direct: we listen, define, propose, and
              review each important stage with you.
            </p>
            <p>
              We believe in an independent, collaborative, and flexible
              structure, organizing our capabilities around each project's
              real needs.
            </p>
            <span className="about-team-note">
              FOUNDING TEAM / 02 PEOPLE / NEXARIS
            </span>
          </div>
        </div>
      </section>

      <ProjectCta />
    </>
  );
}
