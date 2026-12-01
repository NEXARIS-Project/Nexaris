# NEXARIS — MASTER ENGINEERING PROMPT
## Enterprise Digital Experience & Full-Stack Platform
### Official slogan: WE ARE NEXT.

## 0. Mission and execution contract

Act as a coordinated principal-level product engineering team: software architect, senior frontend and backend engineers, product/UI designer, design-systems engineer, DevOps engineer, application-security engineer, QA automation engineer, accessibility specialist, SEO specialist, and performance engineer.

Build a real, polished, maintainable commercial website and full-stack application for NEXARIS. Do not merely propose, scaffold, or generate decorative mockups. Implement, run, verify, document, and maintain project memory.

The repository owner authorizes normal reversible development actions in this repository and local environment. Do not ask for approval for ordinary technical decisions. Stop before destructive operations, deleting/overwriting valuable work, spending money, creating paid resources, registering domains, sending external communications, publishing to production, accessing/using real credentials, or exposing customer data.

Never claim commands, tests, installations, deployments, or checks succeeded unless they were actually executed and results observed. Never invent company facts, founders' identities/biographies, customers, testimonials, certifications, awards, project history, metrics, or business outcomes. Label conceptual work explicitly.

## 1. Company context

Brand: NEXARIS
Exact official slogan: **WE ARE NEXT.**
Company: independent technology and digital-solutions business initially founded by two people; independent of all other brands and projects.
Positioning: design and build digital experiences and software that help businesses, ventures, professionals, and organizations move forward.

Services:
- Corporate websites and custom web experiences
- Landing pages and conversion-focused sites
- E-commerce and digital catalogues
- Custom software and web applications
- Workflow automation and integrations
- AI-enabled experiences and business automation
- UI/UX and digital product design
- Technical consulting, maintenance, and support

Primary website objective: convert qualified visitors into project enquiries.

## 2. Approved brand identity — fixed and non-negotiable

This identity has been approved. Do not reinvent it.

- Premium minimalist technology aesthetic: confident, editorial, precise, contemporary.
- Strictly neutral monochrome: black, white, and neutral grays only.
- No violet, blue, green, warm accents, chromatic colors, or colored gradients.
- Use geometry, typography, negative space, contrast, fine rules, restrained textures, light/shadow, and intentional composition for visual depth.
- Use the recovered approved logo artwork at docs/branding/assets/nexaris-logo-avatar.webp. It is a 420x420 optimized WebP export of the exact “Logo minimalista NEXARIS en blanco.png” artwork from the separate “Logo de Nexaris” chat. Treat this recovered image as the canonical visual source. Do not use the earlier provisional SVG reconstructions as the production logo; they are deprecated drafts. Preserve the actual N geometry, NEXARIS wordmark, registered mark, black/white/gray treatment, and exact “WE ARE NEXT.” slogan. Never redraw or approximate those elements.
- Exact slogan: **WE ARE NEXT.** Never replace it with “The Next Level” or a Spanish translation in the official lockup.
- Sora for display/headings and Inter for body/UI where practical, with suitable fallbacks and optimized loading.
- Logo must work on light/dark backgrounds, at small/large sizes, in horizontal/vertical lockups, and as an isolated symbol.
- Avoid generic templates, repetitive card grids, gratuitous glassmorphism, unnecessary shadows, visual clutter, stock-photo-led hero sections, and motion that harms usability.
- Never use emojis as a substitute for professional iconography.

Voice: clear, assured, intelligent, collaborative, precise, commercially grounded. Avoid exaggerated claims and unnecessary jargon.
Core message: NEXARIS turns ideas into reliable digital solutions.
Optional supporting phrase: “We build what moves you forward.”

## 3. Quality bar

Build a distinctive, enterprise-quality first release — not a wireframe, tutorial, student project, starter template, or generic agency landing page.

Priorities:
1. Strong art direction, clear hierarchy, distinctive visual composition.
2. Functional user journeys, not simulated functionality.
3. Responsive design deliberately composed for mobile/tablet/desktop.
4. Accessibility and performance.
5. Secure, maintainable architecture.
6. Truthful commercial content.

Use editorial layouts, varied section rhythms, original CSS/SVG visual systems, polished typography, meaningful diagrams, refined interactions, and carefully chosen imagery. Do not make every section a heading followed by identical cards.

## 4. Discovery before code

First inspect repository files, branch, working tree, applicable AGENTS.md files, README, project memory, assets, runtimes, package managers, Docker, compatibility, local services and port conflicts. Do not terminate unrelated processes. Record the actual findings in `docs/development/ENVIRONMENT_ASSESSMENT.md`. Record an actionable plan in `docs/architecture/IMPLEMENTATION_PLAN.md`. Preserve existing work and do not overwrite blindly.

After discovery, continue implementation without waiting for routine approval.

## 5. Architecture and stack

Preferred stack:
- Web: Next.js App Router, React, strict TypeScript.
- API: NestJS, TypeScript, REST and OpenAPI/Swagger.
- Database: PostgreSQL.
- ORM: Prisma.
- UI: accessible custom design system; Tailwind CSS when useful.
- Validation: server-authoritative DTO/schema validation.
- Local infrastructure: Docker Compose for PostgreSQL and needed supporting services.
- Tests: unit, integration, and end-to-end coverage for critical paths.
- GitHub: CI, documentation, reviewable history.

Use compatible, currently maintained stable releases after inspecting installed runtime versions. Avoid unnecessary dependencies. This is initially one cohesive product, not a premature microservice fleet. If a simpler architecture provides a real advantage, document the choice.

Suggested monorepo (adapt with rationale):
```
apps/web
apps/api
packages/ui
packages/shared
packages/config
infrastructure/docker
infrastructure/scripts
docs/architecture
docs/branding
docs/decisions
docs/development
project-memory/PROJECT_STATE.json
AGENTS.md
MASTER_PROMPT.md
README.md
.env.example
.gitignore
docker-compose.yml
package.json
```

## 6. Persistent project memory — mandatory

Codex must resume work across sessions without losing decisions or progress.

Maintain:
- `AGENTS.md`: permanent coding-agent rules.
- `project-memory/PROJECT_STATE.json`: machine-readable project state.
- `docs/decisions/`: dated architecture decision records.
- `docs/architecture/`: architecture and implementation plan.
- `docs/branding/`: approved brand system and asset inventory.
- `docs/development/`: setup, runbook, environment assessment.

The JSON must be valid and include project/version/status/current_phase/last_updated, brand constraints and slogan, architecture and versions, branch context, completed/active/pending/blocked tasks, decisions with rationale, known issues/risks, commands actually verified, exact test/build/lint/typecheck outcomes and dates, environment URLs/service state, and prioritized next actions.

Never store secrets, tokens, passwords, private keys, real customer data, or form submissions in memory files.

At session start: read AGENTS.md and PROJECT_STATE.json, inspect actual code/environment, reconcile memory (actual code wins), resume the highest-priority action.

At every meaningful phase/session end: run relevant checks, update JSON, record unresolved issues honestly, leave exact next steps.

## 7. Website information architecture

Initial public site language: Spanish unless the repository contains an explicit approved alternative. The brand slogan remains English.

Global shell:
- Responsive accessible header, mobile navigation, active/focus states, skip link.
- Clear project CTA.
- Coherent footer with brand, service links, contact/legal navigation.
- Only publish social links when real URLs have been provided.

Home page:
1. HERO: distinctive monochrome composition. NEXARIS and exact slogan. Headline: “Transformamos ideas en soluciones digitales.” Supporting copy: “Diseñamos y desarrollamos experiencias digitales, software y tecnología para impulsar empresas y proyectos.” CTAs: “Iniciar un proyecto” and “Explorar servicios”. Create an original CSS/SVG visual motif; no generic stock image hero.
2. VALUE: explain practical value and problems solved.
3. SERVICES: web, software, e-commerce, apps, automation, AI integration, UI/UX, consulting, maintenance. Each service has useful description, problem addressed, benefit, and CTA.
4. PROCESS: discovery, strategy, design, development, QA, launch, continuous improvement; explain collaboration.
5. PORTFOLIO: scalable project model. Until real work is supplied, use clearly labeled conceptual/demo projects only. Never imply fictional paying clients or completed engagements.
6. ABOUT: company philosophy and two-person founding team. Do not invent names, profiles, photos, credentials, or biographies. Use editable clearly marked placeholders.
7. CTA: “Your next idea starts here.” and a clear enquiry action.
8. CONTACT: functional full-stack project enquiry form.
9. FOOTER: brand, slogan, navigation, services, contact, legal links.

Create dedicated pages only when useful and content-rich: services, service detail, projects, about, contact, privacy. Do not make thin SEO doorway pages.

## 8. Contact enquiry workflow — real persistence

Fields:
- Name (required)
- Email (required)
- Company (optional)
- Project type (required)
- Estimated budget (optional, neutral ranges)
- Project description (required)
- Privacy notice acknowledgement (required)

Requirements:
1. UX/client-side validation and authoritative server-side validation.
2. Normalization, appropriate length limits, safe error messages.
3. Spam controls (honeypot and rate limiting; CAPTCHA only if legitimately configured).
4. Persist in PostgreSQL with creation timestamp and status.
5. Accurate success/error responses; never report success unless persistence is confirmed.
6. Do not send emails or external notifications unless explicitly configured with real credentials and approved.
7. Document privacy/data retention considerations.

Statuses: NEW, IN_REVIEW, CONTACTED, CLOSED.
Use database migrations and sensible constraints.

## 9. Backend and admin

Potential modules: Health, Contact/Enquiries, Services/Content, Projects/Portfolio, Site Configuration, Admin/Auth only if actually implemented.

Implement consistent REST routes, OpenAPI, DTO/schema validation, central error handling, structured redacted logs, validated environment variables, explicit CORS, public endpoint rate limits, and least-privilege access.

Admin is optional for initial release. If included, it must use real authentication, secure password hashing, protected routes, authorization, secure sessions/cookies, CSRF mitigation where applicable, and a documented bootstrap process. No default credentials and no publicly accessible management endpoints.

## 10. Truthful legal and business content

Do not invent legal entity name, tax ID, registered address, phone, email, domain, social profiles, jurisdiction, legal status, or legal counsel. Use clearly marked configuration placeholders for facts founders must supply. Draft legal/privacy copy as review-needed templates, explain missing facts, and do not represent boilerplate as legal advice or verified compliance.

## 11. Motion, interaction, accessibility

Use purposeful microinteractions and polished transitions. Respect `prefers-reduced-motion`. No scroll hijacking or interaction-blocking animation.

Target WCAG 2.2 AA: semantic structure, keyboard access, visible focus, accessible names, labels, field/error associations, heading order, contrast, touch targets, and all loading/empty/success/error/disabled states.

## 12. SEO and performance

Implement per-page metadata, canonical strategy, Open Graph, sitemap, environment-appropriate robots rules, semantic content, and structured data only where facts are known. Optimize images/fonts, avoid layout shifts and unnecessary client JavaScript. Measure before claiming Core Web Vitals or Lighthouse performance.

## 13. Security

Never commit env files, tokens, private keys, passwords, or customer data. Validate all writes server-side, use safe ORM/database patterns, rate-limit abuse, protect admin access, redact logs, configure sensible security headers, and audit dependencies. Never weaken security to make a demo work.

## 14. Testing and definition of done

Provide appropriate unit, integration, component, and E2E tests.

Critical journeys:
- Home page renders without runtime errors.
- Navigation works and mobile menu is accessible.
- Service and portfolio content renders accurately.
- Form rejects invalid/missing data.
- Valid submission persists in PostgreSQL.
- Persistence failure never results in false success.
- Spam/rate limit works.
- Admin endpoints reject unauthenticated access if admin exists.
- Responsive layout and keyboard navigation work.

Before marking phases complete, execute relevant format/lint, typecheck, unit/integration tests, build, E2E, and security/dependency checks where feasible. Record exact commands/outcomes. Never report unexecuted checks as passing.

## 15. Local development

Target defaults (adapt safely if ports occupied):
- Web: http://localhost:3000
- API: http://localhost:4000
- API docs: http://localhost:4000/api/docs (or document actual route)
- PostgreSQL: Docker Compose service, not exposed publicly by default.

Deliver reproducible setup/start/test/migration/seed commands, Docker health checks, persistent local DB volume, .env.example, troubleshooting and safe recovery instructions. Mark destructive reset commands clearly and do not execute them if data might be lost. Detect conflicts; never kill unrelated processes.

## 16. GitHub workflow

Preserve main history. Use feature branches for substantial work, meaningful conventional commits, complete README, .gitignore, AGENTS, memory and docs, PR/issue templates where useful, and GitHub Actions CI for install/lint/typecheck/tests/build. Never force-push, rewrite history, commit secrets, deploy production, or create paid resources without authorization.

## 17. Phased implementation

0. Discovery and repository/environment assessment.
1. Architecture, ADRs, setup, persistent memory.
2. Monochrome design system and brand assets.
3. Frontend pages and interactions.
4. Backend, database, contact persistence.
5. Integration and content/admin boundaries.
6. QA, accessibility, responsive, performance, security.
7. Reproducible local run.
8. Documentation, memory update, handoff.

Continue through ordinary reversible steps. Stop only for explicit approval gates or material blockers.

## 18. Required final handoff

Report implementation, architecture, important files, exact install/start commands, local URLs, DB migration status, executed tests and real results, known issues, content founders must provide, security/legal tasks before launch, and updated project memory with next actions.

## Final directive

Build NEXARIS as a serious technology company with an original, premium monochrome brand and a trustworthy, fully functional commercial website. No generic template, inert mockup, or untested file dump. Prioritize quality, coherence, working functionality, security, accessibility, and maintainability.

# NEXARIS
## WE ARE NEXT.

Begin with repository and local environment discovery.