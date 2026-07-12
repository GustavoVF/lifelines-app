# 005 - MVP Technical Baseline and Anonymous Identity

## Status

Accepted

## Context

The MVP requires a stack that is reliable for agent-driven implementation, supports authoritative server rules, and stays cost-conscious during validation.

## Decision

- Repository remains a monorepo with separate `portal` and `server` components.
- `portal` uses Angular.
- `server` uses Express.js with TypeScript.
- PostgreSQL is used in local, staging, and production.
- Prisma is the default ORM/query layer for server persistence.
- Initial deployment target is Render Hobby for MVP validation.
- Anonymous player identity is cookie-based with 90-day retention in MVP.

## Alternatives Considered

- Different frontend and backend frameworks.
  - Rejected for MVP because selected stack offers strong structure for multi-agent execution.
- SQLite local with PostgreSQL in deploy environments.
  - Rejected to avoid environment divergence.
- No database in MVP.
  - Rejected due to state integrity needs for daily progression and validation.
- Immediate paid hosting baseline.
  - Rejected in favor of cost-conscious validation on Render Hobby first.

## Consequences

- Development and deployment flows should stay consistent across environments.
- Data model, migrations, and query behavior are centralized through Prisma.
- Cookie-retention rationale and disclosure requirements must be covered in privacy documentation before launch.
- M2 must include hosting-cost review and upgrade trigger definition as usage scales.
