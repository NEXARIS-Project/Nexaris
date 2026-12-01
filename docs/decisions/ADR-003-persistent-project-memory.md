# ADR-003: Persistent Coding-Agent Memory

- Status: Accepted
- Date: 2026-11-30

## Context

Multiple Codex sessions must be able to continue implementation without losing context.

## Decision

Use AGENTS.md for durable agent instructions and project-memory/PROJECT_STATE.json for machine-readable state, with actual repository/environment inspection on every session.

## Consequences

Memory is updated after meaningful phases and never stores secrets or customer data. Actual code and observed environment supersede stale memory.
