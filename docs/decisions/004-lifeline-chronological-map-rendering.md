# 004 - LifeLine Chronological Map Rendering

## Status

Accepted

## Context

The product identity depends on map-based progression and the concept of a person's life path. Clustering can hide key spatial clues and weaken this identity.

## Decision

- Map pins must not be clustered at any clue step.
- Revealed pins are connected with visible line segments in chronological order.
- Only revealed pins are included in line rendering.
- Ordering metadata is authoritative from server data and consumed by the portal renderer.
- For approximate or uncertain dates, server provides best-known sortable proxy year values for ordering while portal preserves approximate date display text.
- Map pan and zoom interactions are always enabled and never locked by clue stage.
- Pin interactions follow familiar map-app patterns, with tap/click opening detail cards.
- Detail cards must enforce clue-step visibility gates and never expose unrevealed information.
- Unrevealed clue points remain plain pins without labels, dates, or descriptive card content.

## Alternatives Considered

- Cluster pins at low zoom.
  - Rejected because it obscures clue clarity and weakens LifeLines identity.
- Show pins without connecting lines.
  - Rejected because it removes the core LifeLine mechanic.

## Consequences

- Portal map rendering must handle overlapping pins without cluster abstraction.
- Server payloads must include chronology metadata for deterministic ordering.
- Chronology metadata must include both display date values and sortable proxy year values.
- QA must validate no-cluster behavior and correct line order across all clue stages.
- QA must validate pan and zoom are available in all game states.
- QA must validate pin detail cards only show currently revealed data.
