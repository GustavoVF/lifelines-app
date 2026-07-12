# 001 - Technical Foundation Baseline

## Status

Accepted

## Scope

This document records the initial technical foundation for issue #18 and aligns local development with the MVP deployment baseline.

## Monorepo Baseline

- Root workspace uses npm workspaces with two components: `portal` and `server`.
- `portal` is an Angular TypeScript application.
- `server` is an Express TypeScript API with Prisma and PostgreSQL.

## Authoritative Ownership and Hidden Information

- Server remains authoritative for game outcomes, validation, attempt limits, clue progression, and completion.
- Portal only renders server-provided state.
- Foundation endpoints must not expose answer data or unrevealed clue content.

## Deployment Baseline (Render Hobby)

Assumptions for MVP deployment:

- `portal` deploys as a static web service.
- `server` deploys as a web service.
- PostgreSQL uses a managed PostgreSQL service.
- Build/start commands are component-local and run independently.

## Required Environment Variables

### Server

- `NODE_ENV` (`development`, `test`, `production`)
- `PORT` (default `3000`)
- `PORTAL_ORIGIN` (CORS origin for portal)
- `DATABASE_URL` (PostgreSQL connection string)
- `ANONYMOUS_COOKIE_NAME` (default `lifelines_aid`)
- `ANONYMOUS_COOKIE_RETENTION_DAYS` (default `90`)

### Portal

No required runtime environment variables for this baseline.

## Local Development Baseline

- Local PostgreSQL runs via `docker-compose.yml`.
- Server uses Prisma schema and migration from `server/prisma`.
- Foundation session endpoint:
  - `GET /api/v1/foundation/session`
  - Sets or returns 90-day anonymous cookie identity.

## Operational Notes

- Cookie policy: `httpOnly=true`, `sameSite=lax`, `secure` only in production.
- Foundation responses use `Cache-Control: no-store`.
- Anonymous identity persistence is tracked in PostgreSQL for day-state groundwork.
