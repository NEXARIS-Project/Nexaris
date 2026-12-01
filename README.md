# NEXARIS

**WE ARE NEXT.**

NEXARIS is an independent technology and digital-solutions company. This repository contains its Spanish-language public website and a local full-stack project-enquiry application.

## Product status

The first complete local implementation is in progress on `feat/full-stack-nexaris`. It includes an editorial monochrome website, a NestJS REST API, Prisma migrations, and persistent PostgreSQL-compatible local storage. The provisional SVG mark and wordmark are reconstructions, not original master artwork. Projects on the website are explicitly conceptual demonstrations.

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

The Compose service binds only to `127.0.0.1:5432` and stores data in a named volume. Stop only this project’s database with `npm run db:compose:down`. Do not use a reset command against data you need to keep.

## Quality checks

With the database running and migration applied:

```powershell
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
npm audit
```

The Playwright config starts the API and web dev servers when they are not already available. The database must already be up and migrated. E2E submissions use synthetic local test data.

## Product and data boundaries

- Contact enquiries are validated on the server, normalized, rate limited, screened by a honeypot, and written to PostgreSQL before a success receipt is returned.
- The form does not send email or external notifications. API logs do not include request bodies.
- The privacy page is a review-needed template; legal identity, jurisdiction, retention, and privacy contact are not yet supplied.
- There is no admin interface, analytics, social profile, public contact address, or production deployment.
- Robots are configured to disallow indexing unless a real production `NEXT_PUBLIC_SITE_URL` is explicitly configured. Set that to an approved domain before launch.
- The monochrome logo reconstruction needs founder review against the original approved reference.

See [the local development runbook](docs/development/LOCAL_DEVELOPMENT.md), [the system overview](docs/architecture/SYSTEM_OVERVIEW.md), [the implementation plan](docs/architecture/IMPLEMENTATION_PLAN.md), and [project memory](project-memory/PROJECT_STATE.json) for details.
