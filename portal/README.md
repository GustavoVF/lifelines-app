# Portal Component

## Purpose

Deliver the web user experience for the daily mystery person challenge.

## Responsibilities

- Responsive game interface for desktop and mobile web.
- Autofill-only text input guess selection and submission flow (no dropdown-dependent interaction), with accent-insensitive and fuzzy typo-tolerant matching.
- Visible wrong-guess history and duplicate-wrong-guess prevention in the UI.
- Clue presentation and progression feedback.
- Win/loss state presentation and spoiler-safe share action.

## Boundaries

- Do not implement authoritative correctness or clue unlock logic in the client.
- Treat server responses as source of truth for game state.

## MVP Scope (Foundation)

- Angular TypeScript baseline with build and dev-serve scripts.
- Minimal standalone root component scaffold.

## Environment Variables

No required runtime environment variables for this baseline.

## Local Development

From repository root:

```bash
npm install
```

Run portal from repository root:

```bash
npm run start -w portal
```

Default local URL:

- `http://localhost:4200`

## Build

```bash
npm run build -w portal
```

## Testing

Must include:

- mobile and desktop interaction checks;
- accessibility baseline (keyboard and screen-reader labels);
- no-spoiler rendering before resolution.
