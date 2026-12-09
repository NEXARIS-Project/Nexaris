# System Overview

## Architecture

```mermaid
flowchart LR
  Visitor[Visitor browser] --> Web[Next.js App Router :3000]
  Web -->|JSON POST /api/enquiries| API[NestJS REST API :4000]
  API -->|Prisma 7 adapter-pg| DB[(PostgreSQL)]
  DB -. local no-Docker option .-> PGlite[PGlite wire-protocol server :5432]
  DB -. standard local/shared option .-> Compose[PostgreSQL 17 Compose service]
```

The API is authoritative for enquiry validation and persistence. Public content is separated into the `@nexaris/content` workspace. Prisma schema, migrations, and connection setup live in `packages/database`; generated client code is emitted to an ignored API source directory.

## Local services and routes

| Service      | Local URL                          | Purpose                                   |
| ------------ | ---------------------------------- | ----------------------------------------- |
| Web          | `http://127.0.0.1:3000`            | Public Spanish site                       |
| Health       | `GET /api/health` on port 4000     | API and database readiness                |
| Enquiries    | `POST /api/enquiries` on port 4000 | Validated public enquiry write            |
| Swagger      | `/api/docs` on port 4000           | Interactive OpenAPI docs                  |
| OpenAPI JSON | `/api/docs-json` on port 4000      | API contract                              |
| PostgreSQL   | `127.0.0.1:5432`                   | PGlite local option or Compose PostgreSQL |

Only the contact enquiry is currently a write endpoint. There is no public read API, admin endpoint, auth module, CMS, email integration, or analytics. When Telegram credentials are configured, the API sends enquiry contact details and project context to the configured team chat after persistence; delivery is best-effort and failures do not change the successful database receipt. Treat the destination as an approved, access-controlled channel.

## Enquiry data

`enquiries` stores UUID, name (100 chars), email (254 chars, normalized lowercase), optional company (120 chars), project type, optional budget range, project description (20–4000 chars), privacy acknowledgement, status (`NEW`, `IN_REVIEW`, `CONTACTED`, `CLOSED`), and creation timestamp. Indexes support date and status/date filtering. No enquiry content is written to logs or project memory.

The API applies strict DTO validation, rejects unknown fields, checks consent, screens a honeypot, uses a 60-per-minute global API limit and a three-per-minute contact limit, and returns a receipt only after Prisma confirms the database write. Global throttling also protects API requests. CORS accepts the explicitly configured local web origin. Helmet sets API security headers.

## Trust and deployment boundaries

- The browser is untrusted; DTO validation and normalization run on the API.
- No management endpoint exists, so there are no default admin credentials or unauthenticated content controls.
- PGlite is an optional local verification aid, not a production database service. Compose provides standard local PostgreSQL.
- The website’s robots metadata disallows crawlers by default and allows indexing only when production mode and an approved `NEXT_PUBLIC_SITE_URL` are configured.
- Legal copy and identity facts remain placeholders for founder review.
