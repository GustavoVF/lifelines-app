# 002 - Player-Local Timezone Daily Reset

## Status

Accepted

## Context

The MVP targets a general audience. A local-time reset feels intuitive for casual players but can complicate abuse controls and caching.

## Decision

- A new daily challenge is available at local midnight for each player.
- The server remains authoritative for determining current playable day.
- The portal may display countdown and day labels using local time for UX consistency.

## Alternatives Considered

- UTC global reset.
  - Rejected for reduced user intuitiveness in many regions.
- Single product timezone reset.
  - Rejected because it creates off-hours reset experiences for broad audiences.

## Consequences

- Server must normalize and validate day boundaries per player context.
- Analytics must segment by local-day semantics rather than one global rollover.
- Extra anti-abuse checks may be required if players manipulate timezone signals.
