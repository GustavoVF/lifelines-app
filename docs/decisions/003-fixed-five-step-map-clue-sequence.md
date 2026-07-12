# 003 - Fixed Five-Step Map Clue Sequence

## Status

Accepted

## Context

The core game identity depends on geographically anchored clues that reveal progressively. Without a fixed progression, puzzle difficulty and player expectations become inconsistent.

## Decision

- Every daily puzzle follows this fixed clue order:
  - clue 1: two unnamed pins for birth and death locations;
  - clue 2: add one date to either birth or death pin, still unnamed;
  - clue 3: add remaining date and label both pins as birth and death;
  - clue 4: add up to three unnamed pins for notable achievements;
  - clue 5: reveal achievement labels and dates for those achievement pins.
- Each wrong guess reveals exactly one next clue.
- Hidden labels must not be exposed early through API payloads, telemetry, share output, or client debug data.
- Historical uncertainty is allowed and represented with approximation metadata for dates and locations.
- Achievement pin count may vary below three when reliable historical data is limited.

## Alternatives Considered

- Variable clue templates per person.
  - Rejected for MVP due to content complexity and inconsistent difficulty calibration.
- Text-only clues without map pins.
  - Rejected because it weakens the intended geography-first game identity.

## Consequences

- Content authoring must provide map-ready locations and achievement location data.
- API contracts must carry reveal-state and approximation markers per clue element.
- Portal rendering must support unnamed-to-named transitions without leaking hidden details.
