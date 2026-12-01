# NEXARIS — Agent Operating Instructions

## Every session
1. Read this file, MASTER_PROMPT.md, and project-memory/PROJECT_STATE.json.
2. Inspect actual repository state, branch, working tree, source code, assets, and environment.
3. Read relevant ADRs before changing architecture or affected modules.
4. Reconcile memory with reality; observed code and environment are authoritative.
5. Resume the highest-priority actionable task. Do not restart from scratch without cause.

## Approved product and brand
- Independent company: NEXARIS. Initially two founders.
- Exact slogan: **WE ARE NEXT.**
- Premium minimalist technology aesthetic.
- Strictly monochrome: black, white and neutral grays only. No chromatic accents or colored gradients.
- Use official production derivatives in `docs/branding/brand-kit-v1/NEXARIS_brand_assets_v1/`: horizontal black lockup on light surfaces, horizontal white lockup on dark surfaces, transparent black/white mark-only assets where a standalone symbol fits, provided favicon/PWA/device assets, and official monochrome service SVGs. The square avatar is for social/profile or other square contexts; do not repeat it as the site's header, hero, and footer logo.
- Canonical logo asset: docs/branding/assets/nexaris-logo-avatar.webp, recovered from the separate “Logo de Nexaris” chat as an optimized export of the original artwork. Preserve the real N, NEXARIS wordmark, registered mark, and exact WE ARE NEXT. slogan. The earlier provisional SVGs are deprecated historical drafts; never use them as the production logo.
- Do not invent founders, clients, testimonials, work history, certifications, awards, legal identity, contact information, or performance claims.
- Keep NEXARIS separate from any other brand or project.

## Source of truth
- Product scope and acceptance: MASTER_PROMPT.md.
- Current state: project-memory/PROJECT_STATE.json.
- Architecture: docs/architecture/.
- Decisions: docs/decisions/.
- Brand rules/assets: docs/branding/.

## Engineering rules
- Strict TypeScript for TypeScript applications.
- Prefer modular monolith architecture over premature microservices.
- Validate external input on the server.
- Persist contact enquiries in a real database; never fake successful writes.
- Keep secrets and customer data out of Git, logs, docs and memory.
- Use semantic accessible components and respect reduced-motion preferences.
- Responsive design must be deliberate, not merely scaled down.
- Use maintained, compatible dependencies and document notable tradeoffs.
- Add tests for critical behavior; report only checks actually run.
- Never disable security controls just to make a feature work.

## Git and safety
- Preserve existing work and main history.
- Never force-push or rewrite history.
- Never commit .env files, credentials, private keys, database dumps, or customer records.
- Do not delete or overwrite valuable files without inspecting and preserving them.
- Obtain explicit authorization before destructive actions, paid resources, production deployment, domain registration, external messaging, or use of real credentials.
- Do not stop unrelated processes or change unrelated machine configuration.

## Memory protocol
At every meaningful phase/session end:
- Update project-memory/PROJECT_STATE.json as valid JSON.
- Record observed status, tasks, decisions, known issues, exact checks/outcomes and next actions.
- Never put secrets or personal/customer data in memory.
- Do not mark an item complete without evidence.
- Leave exact commands to resume.

## Handoff
Summarize completed work, changed files, verified commands/tests, unresolved issues, risks and next priority.
