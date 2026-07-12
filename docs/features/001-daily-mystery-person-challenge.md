# 001 - Daily Mystery Person Challenge

## Status

Proposed

## User Outcome

As a general-audience player, I can solve one daily mystery person challenge in a few minutes by using progressively revealed clues and valid name guesses.

## Context

The product launches as a web-only daily game. The first version prioritizes a smooth daily habit loop, clue-driven learning, and spoiler-safe sharing.
The initial curated catalog target for launch is 180 people.
Technical baseline for MVP is Angular portal, Express.js server with TypeScript, PostgreSQL in all environments, and Prisma for persistence access.

## User Flow

1. Player opens the game and sees clue 1: two unnamed pins for birth and death locations.
2. Player types in an autofill-only input and selects a recognized valid person name suggestion.
3. Player submits a guess.
4. If incorrect, remaining guesses decrease and the next clue in the fixed sequence is revealed.
5. If correct, game ends in win state and shows attempts used.
6. If 5 guesses are used without success, game ends in loss state and reveals full answer plus all clues.
7. Player can use a spoiler-safe share action that includes outcome and attempts, but never the answer.
8. After resolution, player can access educational biography links related to the mystery person.

Fixed clue sequence:

1. Clue 1: show unnamed birth and death map pins with no labels and no dates.
2. Clue 2: add one date to either the birth or death pin, still unnamed.
3. Clue 3: add the remaining date and explicitly label birth and death pins.
4. Clue 4: add up to three unnamed pins for notable achievements.
5. Clue 5: reveal achievement labels and dates for the achievement pins shown in clue 4.

## Product Rules

- Exactly one daily puzzle per player-local day.
- Tomorrow countdown is based on player local midnight.
- Anonymous player identity is tracked by a cookie-based ID with 90-day retention in MVP.
- Maximum 5 guesses per day.
- Clues reveal only after wrong guesses and must follow the fixed five-clue order.
- Accepted guesses must come from an autofill-only input with catalog-backed suggestions.
- Autofill matching must be accent-insensitive and support fuzzy typo tolerance.
- When multiple suggestions match, ordering must be strict alphabetical after filtering.
- Wrong guesses must be recorded in per-day guess history.
- A previously wrong guess cannot be submitted again for the same daily puzzle.
- Daily puzzle cannot be replayed for score once resolved.
- Loss state reveals answer name and all clue context.
- Share content must omit answer and unrevealed clue data.
- Share content uses a compact multi-line format with puzzle number, result, emoji progress, and game URL.
- Default share emoji legend is: 📍 for each wrong guess and 🧠 for the solved guess.
- Educational links are shown only after puzzle resolution.
- Clue 1 and clue 2 must not expose birth/death labels.
- Clue 4 must not expose achievement names.
- Clue 4 shows a maximum of three achievement pins.
- If reliable historical achievement data is limited, clue 4 and clue 5 may include fewer than three achievement pins.
- Approximate dates and locations are allowed and must be represented in puzzle data.
- Map pins must never be clustered.
- Revealed pins must be linked by visible lines in chronological order to form the LifeLine.
- Chronological ordering uses best-known sortable proxy year values internally when dates are approximate.
- Map pan and zoom interactions are always available to the player at every clue step.
- Map interaction model should feel familiar to mainstream map apps (tap pin, inspect details, continue navigating).
- Pin detail cards may open at any clue step but must only show fields that are already revealed for that step.
- Unrevealed clue elements remain as plain pins without labels, dates, or descriptive card content.

## Server Responsibilities

- Select and serve the authoritative daily person and clue sequence.
- Enforce 5-guess limit and resolution rules.
- Validate submitted guess identifiers against catalog.
- Resolve selected suggestions to canonical person identifiers despite accent and typo variations.
- Reject duplicate wrong-guess submissions for the same player-day state.
- Determine clue progression based on guess outcomes.
- Persist player-day state in PostgreSQL using Prisma-backed models.
- Return only clue data currently unlocked for that player-day state.
- Generate response payloads that prevent hidden-information leakage.
- Store and return approximation markers for uncertain dates and locations.
- Return ordering metadata so portal can render chronological LifeLine links only for revealed pins.
- Return proxy chronology fields and approximation flags for deterministic ordering and transparent UI.

## Portal Responsibilities

- Render current unlocked clues and guess UI.
- Render map pins with correct hidden or visible labels based on clue step.
- Provide responsive autofill input experience without a dropdown-style picker dependency.
- Support accent-insensitive and fuzzy typo-tolerant suggestion matching.
- Render suggestion results in strict alphabetical order.
- Render pins without clustering.
- Draw chronological connecting lines between currently revealed pins.
- Keep pan and zoom enabled at all times.
- Support tap/click pin interaction with map-style detail cards.
- Ensure detail card content is visibility-gated by clue step.
- Submit only catalog-backed selections.
- Persist and send anonymous cookie-based player ID for daily-state continuity.
- Show visible wrong-guess history for the active daily puzzle.
- Prevent selecting previously wrong guesses in the autocomplete flow.
- Display win/loss, attempts used, and resolved daily state.
- Provide spoiler-safe share text generation based on resolved result.
- Manage non-authoritative local UI state (input focus, animations, disabled controls).

## API Implications

- Need endpoint for daily challenge state retrieval.
- Need endpoint for submitting a guess.
- API requests use anonymous cookie-based player identity rather than login credentials in MVP.
- Guess submission must use stable person identifier resolved from autofill suggestion selection, not raw freeform text.
- Suggestion query behavior must support accent-insensitive and fuzzy typo-tolerant matching while returning canonical identifiers.
- Suggestion responses must be returned in strict alphabetical order for deterministic UX.
- Response model must include: result status, remaining guesses, unlocked clues, resolved state, and share metadata.
- Response model must include prior wrong guesses for the current player-day state.
- Response model must include share-ready fields: puzzle index, solved state, guesses used, max guesses, and per-guess emoji tokens.
- Response model must exclude: answer identifiers prior to resolution, future clues, debug fields containing hidden data.
- Clue payload must support pin coordinates, display label state, optional dates, and approximation flags.
- Achievement payload must support hidden labels before clue 5 and revealed labels at clue 5, with up to three entries.
- Payload must include chronology fields required to draw ordered line segments between revealed pins.
- Chronology fields must support both display date text and internal sortable proxy year values.

## Acceptance Criteria

- A player can complete one daily challenge end-to-end on desktop and mobile web.
- A wrong guess always reveals exactly one additional clue.
- A correct guess resolves the game immediately.
- After fifth incorrect guess, game resolves with answer and full clue context visible.
- Input text that does not resolve to a catalog suggestion cannot be submitted.
- Inputs with accent variation or minor spelling mistakes can still resolve to valid suggestions.
- Matching suggestion lists are alphabetically ordered.
- Wrong guesses are listed in the UI in the order submitted.
- Re-submitting a previously wrong guess is blocked and does not consume an additional attempt.
- Player progress persists across visits for the same browser via anonymous cookie ID for up to 90 days.
- Share output includes attempts/outcome and is spoiler-safe.
- Share output follows a stable format suitable for social copy/paste:
  - line 1: LifeLines #{puzzleNumber} {guessesUsed}/{maxGuesses} (or X/{maxGuesses} on loss)
  - line 2: emoji sequence for each guess outcome
  - line 3: optional streak and average guesses summary
  - line 4: canonical game URL
- Default line 2 emoji sequence uses 📍 for misses and ends with 🧠 on a solved attempt.
- Returning to the game the same day shows already-resolved state.
- Educational links are visible and functional after win or loss.
- Clue steps always match the defined order from unnamed life pins through named achievements.
- Before clue 3, birth and death labels are not visible.
- Before clue 5, achievement labels are not visible.
- Clue 4 never shows more than three achievement pins.
- For entries with limited reliable data, clue 4 and clue 5 can present one or two achievement pins.
- Entries marked approximate are visibly indicated after the corresponding clue is revealed.
- Map rendering does not cluster pins at any clue step.
- When two or more pins are revealed, lines connect them in chronological order.
- Approximate dates still render in stable chronological order using proxy year values.
- Pan and zoom remain enabled from clue 1 through resolved state.
- Pin interactions feel like standard mobile/desktop map products and are intuitive without tutorial.
- Tapping a revealed pin opens a detail card that never leaks unrevealed labels or dates.
- Unrevealed pins display as plain pins only and do not expose additional context.

## Edge Cases

- Two catalog entries with similar names must remain disambiguated in autocomplete.
- Partial or accent-insensitive matching should still map to the intended catalog entry.
- Player changes device timezone mid-day.
- Catalog entry has sparse life-event data; clue sequence still must remain playable.
- Network retry after guess submission should not double-count attempts.
- Same person selected with alternate display names or diacritics should still be treated as one canonical guess identifier.
- Close misspellings that match multiple people should surface disambiguated suggestions rather than auto-selecting a guess.
- Person has uncertain birth year, uncertain birth place, or uncertain death place.
- Person has fewer than three historically notable achievements with reliable location/date evidence.
- Multiple revealed pins are geographically close or overlapping on the map.
- Anonymous cookie is missing, expired, or reset mid-day.

## Out of Scope

- User accounts and cloud save.
- Streak leaderboards.
- Community-generated clues.
- External automated data ingestion.

## Open Questions

None for MVP at this time.
