# ADR-004: Cohesive web and API monorepo

- Status: accepted, 2026-11-30.
- Decision: use npm workspaces with Next.js App Router for public experience and NestJS for a separately runnable REST API, plus a shared Prisma data layer and small shared-content/validation packages.
- Rationale: aligns with the requested stack and permits clear web/API boundaries while keeping one product and one local setup. Strict TypeScript and explicit server input validation apply throughout.
- Consequences: additional local processes and workspace wiring are required. Avoid duplicating business rules; the API remains authoritative for enquiry writes.
