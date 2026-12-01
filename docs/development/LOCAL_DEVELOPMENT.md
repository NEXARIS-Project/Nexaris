# Local Development Runbook

## Requirements

- Node.js 24 or newer (the inspected machine has Node.js 26.13.1) and npm.
- PostgreSQL through Docker Compose, or the included embedded PGlite wire-protocol service.
- A modern browser. Playwright Chromium is used by the E2E checks.

No real credentials, paid services, outbound email provider, or production deployment are needed.

## First-time PowerShell setup

From the repository root:

```powershell
Copy-Item .env.example .env
npm ci
npm run db:generate
```

The committed sample values are for loopback-only local development. Keep `.env` private and ignored. When using Compose, change `POSTGRES_PASSWORD` and the password in `DATABASE_URL` together.

### Embedded local database (works without Docker)

Terminal 1:

```powershell
npm run dev:db
```

Wait for `Local embedded PostgreSQL is listening on 127.0.0.1:5432`.

Terminal 2:

```powershell
npm run db:migrate
npm run dev
```

The app processes bind to loopback. Leave both terminals open while developing. `npm run dev` starts the API and Next.js website together.

### Docker Compose PostgreSQL

Install/start Docker Desktop yourself if desired, then use:

```powershell
npm run db:compose:up
npm run db:migrate
npm run dev
```

Compose listens on `127.0.0.1:5432`, includes a readiness health check, and stores its data in the `nexaris-postgres` named volume. Stop this service with `npm run db:compose:down`. It stops the service but preserves its volume. Avoid database reset commands unless you intentionally want to discard local records.

## URLs and useful commands

- Web: `http://127.0.0.1:3000`
- API readiness, including database: `http://127.0.0.1:4000/api/health`
- Create enquiry: `POST http://127.0.0.1:4000/api/enquiries`
- Swagger UI: `http://127.0.0.1:4000/api/docs`
- OpenAPI JSON: `http://127.0.0.1:4000/api/docs-json`
- Prisma Studio: `npm run db:studio`
- Verify an enquiry by its returned UUID without printing personal fields: `npm run db:verify -- <uuid>`

## Site features

The public routes are Inicio (`/`), Servicios, Proyectos, Nosotros, Contacto and Privacidad. The mobile navigation is a full-screen dialog with keyboard dismissal and focus restoration. The brief brand intro appears once per tab session, can be skipped, and respects reduced motion. The home hero presents the six service areas from the shared content package. Project examples are labeled as concepts.

The official monochrome brand-kit assets are documented in `docs/branding/ASSET_REGISTER.md`. Do not substitute the retained provisional SVG drafts for the approved logo.

## Checks

With the DB running and migration applied:

```powershell
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
npm audit --audit-level=moderate
```

`npm test`, `npm run typecheck`, and `npm run build` regenerate the Prisma client first. Playwright starts API/web servers if none are already available; it expects the database and migration to be ready. Tests create synthetic enquiries in the local database.

The E2E suite exercises each public route at 320×700, 360×800, 390×844, 430×932, 768×1024 and 1440×900. It checks horizontal overflow at every size and runs Axe WCAG scans on mobile and desktop. Screenshots and traces are written under ignored `.data/` and `test-results/` paths.

## Local data and privacy

PGlite files live under `.data/postgres/`; do not delete them if you want to retain local submissions. Compose data is in a named volume. Neither path is tracked by Git. No email or external notification is sent. The current privacy page is a template requiring legal review before any public launch. Decide and implement data retention, deletion, access, and an approved privacy contact before accepting real public submissions.

## Troubleshooting

- `DATABASE_URL is required`: copy `.env.example` to `.env` in the repository root.
- API health is unavailable or reports a DB error: start the chosen PostgreSQL service, then run `npm run db:migrate`.
- Port occupied: inspect the listener and change the app port in `.env`; do not stop unrelated processes.
- Docker is absent: use the embedded database commands above.
- PGlite data is valuable: preserve `.data/postgres/`; do not run reset/clean commands on it.
- E2E form rate-limited: public enquiry writes allow three submissions per minute per source. Wait for the window to expire before retrying.

## Before production

Supply and approve a real domain and configure `NEXT_PUBLIC_SITE_URL`; provide legal identity, jurisdiction, privacy notice and retention rules; obtain the editable logo master if one exists; replace conceptual portfolio examples only with authorized real work; add a verified contact channel; and review hosting, database backups, TLS, operations, and legal requirements. None of those inputs are invented in this local release.
