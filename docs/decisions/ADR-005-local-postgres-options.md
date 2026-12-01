# ADR-005: Local PostgreSQL without Docker

- Status: accepted for local development, 2026-11-30.
- Context: host discovery found neither Docker nor a PostgreSQL server. The app still needs a real PostgreSQL-compatible persistence path to verify enquiries.
- Decision: provide Compose for standard PostgreSQL as the recommended environment and a separate, optional embedded PostgreSQL-wire-compatible local service for machines without Docker. Keep both bound to loopback; persist local data under an ignored directory; use the same PostgreSQL connection URL for the Nest API and Prisma migrations.
- Consequences: the embedded server is a local development/test convenience, not a production database recommendation; tests must verify the Prisma migration and CRUD behavior against it. Compose remains the standard PostgreSQL path.
