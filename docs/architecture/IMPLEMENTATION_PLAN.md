# NEXARIS — Implementation Plan

## Guiding principles
- Verify local environment and repository before implementation.
- Preserve all existing assets and work.
- Keep initial architecture modular and understandable; avoid premature microservices.
- Implement a real commercial website and actual contact persistence.
- Strictly preserve approved monochrome brand rules.
- Build locally first; no production or paid infrastructure without explicit authorization.

## Phase 0 — Discovery
- Inspect branch, working tree, files, README, instructions, assets.
- Inspect OS, Node, package manager, Docker, Git and available browser/test tooling.
- Check port conflicts without stopping unrelated processes.
- Record observed facts in docs/development/ENVIRONMENT_ASSESSMENT.md.

## Phase 1 — Architecture and foundation
- Choose versions compatible with the actual environment.
- Establish modular monorepo or document a justified simpler structure.
- Add formatting, lint, type checking, environment validation and scripts.
- Configure local database service and migrations only after Docker compatibility is confirmed.
- Create architecture diagrams and ADRs.
- Keep persistent project state accurate.

## Phase 2 — Brand system
- Inspect source logo files. Preserve the original approved asset if available.
- If missing, create clearly labeled provisional editable SVG artwork.
- Build monochrome tokens, typography, spacing, grid, buttons, forms, navigation, icon rules and responsive behavior.
- Document logo variants and asset status.

## Phase 3 — Frontend
- Build the home page and useful service, about, project, contact and legal routes.
- Create distinct editorial compositions and responsive navigation.
- Use real content where known and clearly labeled conceptual examples where not.
- Implement loading, empty, error, success and disabled states.

## Phase 4 — Backend and persistence
- Build API and PostgreSQL schema.
- Implement validated contact workflow and spam controls.
- Add migrations, safe seed data, health endpoint and API documentation.
- Do not send external email without configured credentials and approval.

## Phase 5 — Integration
- Connect website forms to API.
- Verify actual persistence and failure behavior.
- Add administration only if implemented securely and justified.

## Phase 6 — Quality and hardening
- Unit/integration/E2E tests for critical flows.
- Responsive, keyboard, accessibility and contrast checks.
- SEO metadata and semantic structure.
- Performance measurement.
- Security and dependency audit.

## Phase 7 — Local run
- Provide exact install, environment, migration, run and test commands.
- Confirm web/API/database health.
- Record exact local URLs and observed results.

## Phase 8 — Handoff
- Update README and project memory.
- List completed features, tests actually run, unresolved issues, founder-provided content needed, and next actions.

## Approval gates
Get explicit approval before destructive changes, paid resources, domain purchases, production deployment, external communication, or use of real credentials.