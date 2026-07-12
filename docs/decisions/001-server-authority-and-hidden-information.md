# 001 - Server Authority and Hidden Information

## Status

Accepted

## Context

The product depends on daily puzzle integrity and progressive clue reveal. If answer data or future clues leak to the client, the daily challenge loses fairness and share value.

## Decision

- The server is authoritative for:
  - daily puzzle selection;
  - clue progression;
  - attempt counting and limit enforcement;
  - completion and reveal rules.
- The portal is presentation-only for game logic and cannot determine correctness or clue unlocks.
- API responses must only include currently unlocked clues and resolved-safe metadata.
- Answer identifiers and unrevealed clues must never be exposed before resolution through API payloads, logs, analytics, or debug fields.

## Alternatives Considered

- Client-side puzzle logic with signed payloads.
  - Rejected due to easier reverse engineering and higher leakage risk.
- Mixed authority where portal computes clue progression.
  - Rejected due to consistency and anti-cheat risks.

## Consequences

- Server contract design becomes central to anti-spoiler guarantees.
- Portal work can move quickly without risking rule divergence.
- Additional testing is required for hidden-data leakage and response shape hardening.
