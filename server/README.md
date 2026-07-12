# Server Component

## Purpose

Own authoritative game behavior for the daily mystery person challenge.

## Responsibilities

- Daily puzzle selection.
- Guess validation and attempt counting, including canonical resolution for accent-insensitive and fuzzy typo-tolerant input.
- Wrong-guess history tracking and duplicate-wrong-guess rejection.
- Clue progression logic.
- Win/loss resolution.
- Hidden-information protection in API responses.

## Boundaries

- Do not delegate authoritative game rules to the portal.
- Do not return answer data or unrevealed clues before resolution.

## MVP Scope (Foundation)

- Express + TypeScript runtime.
- PostgreSQL + Prisma baseline.
- Anonymous 90-day cookie identity middleware.
- Foundation session endpoint: `GET /api/v1/foundation/session`.

## Environment Variables

Copy `.env.example` to `.env` and adjust values as needed.

- `NODE_ENV`: `development`, `test`, or `production`.
- `PORT`: API port, default `3000`.
- `PORTAL_ORIGIN`: allowed portal origin, default `http://localhost:4200`.
- `DATABASE_URL`: PostgreSQL connection string.
- `ANONYMOUS_COOKIE_NAME`: anonymous cookie key, default `lifelines_aid`.
- `ANONYMOUS_COOKIE_RETENTION_DAYS`: cookie retention in days, default `90`.

## Local Development

From repository root:

```bash
npm install
npm run db:up
```

From `server` directory, prepare Prisma client/migrations:

```bash
npm run prisma:generate
npm run prisma:deploy
```

Run server from repository root:

```bash
npm run dev -w server
```

Health check:

```bash
curl http://localhost:3000/api/v1/health
```

Foundation session check:

```bash
curl -i http://localhost:3000/api/v1/foundation/session
```

## Build and Start

```bash
npm run build -w server
npm run start -w server
```

## Testing

Must include:

- game rule enforcement;
- attempt-limit behavior;
- clue progression correctness;
- hidden-information leakage checks.
