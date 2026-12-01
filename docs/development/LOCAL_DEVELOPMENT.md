# Local Development Runbook

This runbook must be completed after Codex inspects the local machine and selects compatible dependency versions.

## Expected local endpoints
- Web: http://localhost:3000
- API: http://localhost:4000
- OpenAPI docs: http://localhost:4000/api/docs (confirm actual configured route)
- PostgreSQL: local Docker Compose service, not publicly exposed.

## First-time setup
Codex must fill exact, tested commands after environment discovery. Do not copy commands based on assumed OS or package manager.

Expected steps:
1. Install compatible dependencies.
2. Copy .env.example to a local .env and set local-only values.
3. Start PostgreSQL using Docker Compose if Docker is available.
4. Run database migrations.
5. Start API and web applications.
6. Run unit, integration and E2E checks.

## Safety
- Never commit .env.
- Never put credentials in GitHub or project memory.
- Do not terminate unrelated processes to free ports.
- Do not run destructive database resets when data may exist.
- Do not deploy to production or create paid resources without explicit approval.