# ADR-002: Local-First Delivery

- Status: Accepted
- Date: 2026-11-30

## Context

The first website and full-stack application must be built and validated on the founders' development machine before production infrastructure is selected.

## Decision

Build and verify locally first. Paid resources, domain registration, and production deployment require separate explicit authorization.

## Consequences

Local setup must be reproducible, ports must be checked safely, and deployment must not be silently triggered by CI.
