# NEXARIS Implementation Plan

## Phase 0 — Discovery (complete)

Repository, host, package tooling, existing assets, branch state and requested ports were inspected. See `docs/development/ENVIRONMENT_ASSESSMENT.md`.

## Phase 1 — Architecture and foundation (active)

Use npm workspaces with a Next.js App Router web application and a NestJS REST API, both strict TypeScript. Keep one deployable product and share a PostgreSQL database through Prisma. Include Compose for standard PostgreSQL and a local PostgreSQL-wire-compatible embedded option because Docker/PostgreSQL are absent on the inspected host. Add OpenAPI, shared validation/content packages, CI, setup docs and ADRs. Do not add paid services or production deployment.

## Phase 2 — Brand system

Preserve the provisional monochrome SVG system; add design tokens, accessible primitives, typography, responsive behavior and usable iconography. Logo artwork stays explicitly provisional.

## Phase 3 — Frontend

Build Spanish public routes for home, services, projects, about, contact and privacy. Implement distinct editorial compositions, mobile navigation, truthful content and all form states.

## Phase 4 — Backend and persistence

Build NestJS health and enquiry endpoints, server-side validation, normalization, consent capture, honeypot, rate limiting, Prisma schema/migration, PostgreSQL health, OpenAPI, and safe redacted errors. No email delivery or admin account.

## Phase 5 — Integration

Connect the form to the API. Verify persisted enquiry using a local database; test invalid requests and persistence failure.

## Phase 6 — Quality and hardening

Add and run relevant unit/integration/browser tests, type checks, lint, production builds, keyboard/responsive/accessibility review, SEO and dependency audit. Record only observed outcomes.

## Phase 7 — Local run

Document and run exact Windows PowerShell commands and local URLs, including the Docker Compose path and supported no-Docker local path.

## Phase 8 — Handoff

Reconcile README, runbook, repository state and `project-memory/PROJECT_STATE.json`. Report tested functionality and remaining founder/legal inputs.

## Approval gates

Do not overwrite valuable files, spend money, use real credentials, send external messages or deploy production without explicit authorization. Do not stop unrelated processes or reset a database containing data.
