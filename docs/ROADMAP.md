# ROADMAP

## Milestone 1: Playable Daily MVP

Goal: ship a complete daily challenge loop for general audience players on web.

### Slice 0: Technical Foundation

- Angular portal and Express.js server scaffolding in monorepo.
- TypeScript-first setup for both components.
- PostgreSQL and Prisma integration for MVP persistence.
- Render Hobby deployment baseline for MVP validation.
- Anonymous cookie-based identity with 90-day retention.

Validation:

- Fresh clone can run portal/server locally against PostgreSQL.
- MVP environments deploy successfully with documented env configuration.

### Slice 1: Daily Challenge Core

- Authoritative daily puzzle selection.
- 5-guess attempt limit.
- Wrong-guess clue progression.
- Win/loss resolution and post-game answer reveal.

Validation:

- End-to-end test proves one complete day cycle from first clue to resolved state.

### Slice 2: Guessing UX and Fair Input

- Autocomplete-only accepted guesses from curated catalog.
- Fast typeahead on desktop and mobile web.
- Clear validation and error feedback for invalid input attempts.

Validation:

- Usability check confirms users can submit valid guesses without confusion.

### Slice 3: Share and Retention Loop

- Spoiler-safe share summary with attempt count and outcome.
- Daily reset by player-local timezone.
- Return-state messaging for already-completed day.

Validation:

- Shared text never includes answer name or hidden clues.

## Milestone 2: Content and Quality Expansion

Goal: improve replay depth and operational confidence after MVP launch.

### Candidate Items

- Expand curated person catalog breadth and regional diversity.
- Add editorial tooling for clue quality review.
- Add telemetry dashboards for completion rate and guess distribution.
- Add anti-timezone-manipulation protections for local-reset integrity.
- Re-evaluate Render Hobby limits and define paid upgrade trigger thresholds.
- Introduce optional practice mode for non-daily play.

## Deferred Decisions

- Automated import from external data sources.
- Account system and streak sync across devices.
- Difficulty tiers beyond default general-audience mode.
