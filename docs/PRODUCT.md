# PRODUCT

## Purpose

LifeLines is a daily browser game where players identify a mystery person from progressively more helpful biographical clues.

## Intended Users

- General audience players who enjoy short daily knowledge games.
- Casual players who may not have deep history expertise.

## Problem

Many trivia games are either too broad, too hard at the start, or require long sessions. Players want a fast daily challenge that is fair, learnable, and easy to share.

## Core Experience

- A player gets one mystery person per day.
- The player submits guesses through autocomplete-validated input.
- Each wrong guess unlocks the next clue.
- Clues follow a fixed five-step map-pin progression from unnamed life pins to named achievements.
- The daily game ends on correct guess or after 5 total guesses.
- If the player fails, the game reveals the full answer and all clue context.
- Post-game includes educational links for additional biography context.
- The player can share a spoiler-safe score summary.

## Product Principles

- Daily-first: one meaningful challenge per day.
- Learn through play: clues become more specific with each miss.
- Fairness: only valid catalog names can be guessed.
- Shareable without spoilers: social output does not reveal the answer.
- Mobile-friendly web UX from day one.

## Success Criteria (MVP)

- Players can complete a full daily loop on desktop and mobile web.
- Daily puzzle logic is consistent and authoritative server-side.
- Share output communicates result and attempts without answer leakage.
- At least 90% of submitted guesses are valid autocomplete selections.

## Constraints

- Web-only MVP.
- Monorepo delivery with separate `portal` and `server` components.
- Portal uses Angular.
- Server uses Express.js with TypeScript.
- PostgreSQL is used in local, staging, and production environments.
- Prisma is the default ORM/query layer for server persistence.
- Initial deployment target is Render Hobby for MVP validation.
- Curated internal person catalog for initial content.
- Initial launch catalog target is 180 people.
- Player-local timezone drives daily reset behavior.
- Anonymous player identity is cookie-based with a 90-day retention window for MVP.
- Privacy and cookie disclosures must document retention rationale before launch.
- No leakage of unrevealed answers or clues in client payloads.

## Non-Goals (MVP)

- User accounts and cross-device sync.
- Community puzzle creation.
- Automated external data ingestion pipeline.
- Native mobile apps.
