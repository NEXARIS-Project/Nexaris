# NEXARIS Implementation Plan

## Phase 0 — Discovery (complete)

Repository, Windows host, package tooling, existing assets, Git state, local services and requested ports were inspected. Findings are recorded in `docs/development/ENVIRONMENT_ASSESSMENT.md` and the current project memory.

## Phase 1 — Architecture and foundation (complete)

The repository uses npm workspaces, a strict TypeScript Next.js App Router web application, a NestJS REST API, Prisma, PostgreSQL-compatible persistence, OpenAPI documentation, shared content, CI, Docker Compose and a local PGlite option. No paid services or production deployment were introduced.

## Phase 2 — Brand system (complete)

The site uses the official monochrome assets from `docs/branding/brand-kit-v1/NEXARIS_brand_assets_v1/`. The black horizontal lockup appears in the header, the white lockup appears in the dark footer, appropriate mark variants appear in brand placements, and the kit supplies browser/device icons and social metadata. Monochrome service pictograms map to the six service areas. Historical provisional SVGs are retained but are not production assets.

## Phase 3 — Frontend (complete)

Spanish routes are implemented for Inicio, Servicios, Proyectos, Nosotros, Contacto and Privacidad. The interface includes the responsive monochrome signature hero, six real service areas, full-screen mobile navigation, a brief first-session brand intro, concept-only project labels, company profile, and accessible contact form states. No founder biographies or unsupported company facts are invented.

## Phase 4 — Backend and persistence (complete)

NestJS provides health and enquiry endpoints, Swagger/OpenAPI, request validation and normalization, consent capture, honeypot screening, global and route-level throttling, Prisma persistence, and redacted errors. The health endpoint checks the database. Email delivery, an admin account and production infrastructure are out of scope.

## Phase 5 — Integration (complete)

The contact form sends enquiries to the API. Local verification confirms a synthetic request can be persisted and read back by its receipt identifier without printing personal fields. Invalid submissions and missing database state have explicit error handling. No email is sent.

## Phase 6 — Quality and hardening (complete after release checks)

Lint, strict type checks, formatting, unit tests, Playwright E2E, responsive overflow checks, automated Axe scans, production builds and dependency audit are run for this release. The release report and `project-memory/PROJECT_STATE.json` record the exact results. Local verification does not constitute a complete security certification.

## Phase 7 — Local run (complete)

`README.md` and `docs/development/LOCAL_DEVELOPMENT.md` describe PowerShell setup, local database choices, migrations, API and web startup, URLs, test commands and local data preservation.

## Phase 8 — Handoff (complete for local release)

Documentation and project memory are reconciled with the observed implementation. Changes are prepared on a feature branch; the report records the commit, push and CI state when available. Production deployment is explicitly not part of this release.

## Remaining release inputs

- Founder-approved legal identity, bios and contact channels.
- Jurisdiction-specific privacy review and approved retention/deletion/access process.
- Approved domain and production infrastructure/operations plan.
- Authorized real portfolio work; the current cards are explicitly conceptual.
- Standard Docker/PostgreSQL local path has not been verified on this host; PGlite is the working local development path.

## Approval gates

Do not overwrite valuable files, spend money, use real credentials, send external messages, or deploy production without explicit authorization. Preserve unrelated processes and all local data.
