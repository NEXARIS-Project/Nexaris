# NEXARIS

**WE ARE NEXT.**

NEXARIS is an independent digital-solutions company. This repository contains its Spanish-language website and a local full-stack project-enquiry application built with Next.js, NestJS, Prisma, and PostgreSQL-compatible storage.

## Release status

The first complete implementation is available locally and prepared on a GitHub feature branch. It includes the six public routes, the official monochrome brand-kit assets, a full-screen mobile menu, a short first-session brand intro, a responsive six-service hero, accessible contact form, API validation, and persisted local enquiries. The three project cards are demonstrations only; no client work is claimed. This application is not deployed to production.

The official logo source is the recovered artwork and derivatives documented in [`docs/branding/ASSET_REGISTER.md`](docs/branding/ASSET_REGISTER.md). Earlier provisional SVGs remain historical and are not production assets.

## Local setup (PowerShell)

Requirements: Node.js 24 or newer and npm. Docker is optional; the default local database is embedded PGlite over the PostgreSQL wire protocol.

```powershell
Copy-Item .env.example .env
npm ci
npm run db:generate
```

Start the local database in terminal 1:

```powershell
npm run dev:db
```

After it reports that it is listening, apply the migration and start the API and website in terminal 2:

```powershell
npm run db:migrate
npm run dev
```

Open:

- Website: http://127.0.0.1:3000
- API health: http://127.0.0.1:4000/api/health
- OpenAPI / Swagger UI: http://127.0.0.1:4000/api/docs
- OpenAPI JSON: http://127.0.0.1:4000/api/docs-json

PGlite stores local database files under `.data/postgres/`, which is ignored by Git. Keep that directory if you want to retain local enquiries. This embedded option is for local development and verification; use standard PostgreSQL for a shared or production database.

### Standard PostgreSQL with Docker Compose

If Docker Desktop and Compose are installed, edit `.env` so `DATABASE_URL` and `POSTGRES_PASSWORD` use the same local password, then run:

```powershell
npm run db:compose:up
npm run db:migrate
npm run dev
```

The Compose service binds only to `127.0.0.1:5432` and stores data in a named volume. Stop only this project's database with `npm run db:compose:down`. Do not reset data you need to keep.

## Quality checks

With the database running and migration applied:

```powershell
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm audit --audit-level=moderate
```

Playwright starts the API and web dev servers when they are not already available. E2E submissions use synthetic local test data. The E2E suite checks all six routes at 320×700, 360×800, 390×844, 430×932, 768×1024, and 1440×900, including horizontal overflow and automated Axe scans at mobile and desktop sizes.

## Product and data boundaries

- Contact enquiries are validated and normalized on the server, rate limited, screened by a honeypot, and stored in PostgreSQL before a success receipt is returned.
- The API can optionally send new enquiry details to a configured Telegram group when both `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set. This includes contact details and the project description, so configure only an access-controlled team group after reviewing the privacy notice. Telegram delivery is best-effort and does not change whether a database-persisted enquiry receives its success receipt. No email is sent. API logs do not include request bodies.
- The privacy page is a template pending legal review; legal identity, jurisdiction, retention, and privacy contact are not yet supplied.
- There is no admin interface, analytics, approved public contact address, or production deployment.
- Robots are configured to disallow indexing unless a real production `NEXT_PUBLIC_SITE_URL` is explicitly configured. Set it to an approved domain before launch.

See the [local development runbook](docs/development/LOCAL_DEVELOPMENT.md), [local staging runbook](docs/development/STAGING.md), [release readiness](RELEASE_READINESS.md), [system overview](docs/architecture/SYSTEM_OVERVIEW.md), [implementation plan](docs/architecture/IMPLEMENTATION_PLAN.md), and [project memory](project-memory/PROJECT_STATE.json) for verified status and remaining inputs.
