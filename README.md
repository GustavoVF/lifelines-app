# LifeLines

LifeLines is a historical-figure guessing game.

Players are initially shown a historical figure’s place of birth and place of death on a map. After each incorrect attempt, an additional clue is revealed. The player must identify the figure within five attempts.

This repository contains the complete LifeLines product:

* product documentation;
* the server application;
* the portal application;
* cross-application decisions;
* repository-wide development guidance.

The repository is a monorepo, but the server and portal remain separate applications with their own dependencies, documentation, build processes and tests.

---

## Repository structure

The intended top-level structure is:

```text
lifelines/
├── README.md
├── docs/
├── server/
│   └── README.md
├── portal/
│   └── README.md
├── .github/
│   └── copilot-instructions.md
└── .gitignore
```

Do not create a `packages/` directory.

Do not create shared packages pre-emptively.

A root `package.json` is optional and should only be introduced if repository-wide Node tooling is deliberately adopted.

---

## Repository areas

The repository is divided into three main areas:

1. Product documentation
2. Server application
3. Portal application

Each area has a distinct responsibility.

---

## Product documentation

The root `docs/` directory defines the product across both applications.

It contains information that applies to the complete LifeLines experience.

Recommended product documentation includes:

```text
docs/
├── PRODUCT.md
├── ROADMAP.md
├── features/
├── decisions/
├── architecture/
└── research/
```

### `docs/PRODUCT.md`

Defines the stable product foundation.

It should describe:

* the product purpose;
* the intended audience;
* the core player experience;
* product principles;
* success criteria;
* product-level constraints;
* non-goals.

It should explain what LifeLines is and what kind of experience it should provide.

It should not contain low-level implementation details.

### `docs/ROADMAP.md`

Defines the product delivery strategy.

It may contain:

* delivery phases;
* vertical slices;
* priorities;
* dependencies;
* validation milestones;
* deferred features;
* release themes.

The roadmap is not a detailed engineering task tracker.

### `docs/features/`

Contains one specification per user-visible capability.

Examples:

```text
001-daily-game.md
002-guessing.md
003-progressive-clues.md
004-results.md
005-player-statistics.md
```

Each feature specification should describe:

* the user outcome;
* the reason for the feature;
* the expected user flow;
* product rules;
* server responsibilities;
* portal responsibilities;
* API implications;
* acceptance criteria;
* important edge cases;
* out-of-scope behaviour;
* open questions.

Feature specifications describe observable product behaviour.

They should not become implementation logs or lists of individual code changes.

### `docs/decisions/`

Contains product-wide and cross-application decision records.

Use these records for choices that:

* affect both server and portal;
* establish long-term product behaviour;
* define data ownership;
* define authoritative state;
* affect API ownership;
* affect deployment order;
* introduce significant security or privacy constraints;
* would be expensive or confusing to reverse.

Application-specific decisions should normally be documented in the relevant application.

### `docs/architecture/`

Contains system-level architecture documentation.

Examples include:

* overall system structure;
* server-to-portal communication;
* deployment topology;
* authentication flow;
* data flow;
* environment strategy;
* cross-application constraints.

Detailed internal application architecture belongs with the relevant application.

### `docs/research/`

Contains supporting research that has not yet become an approved product requirement.

Examples include:

* competitor analysis;
* map-provider evaluation;
* historical-data source evaluation;
* prototype findings;
* usability research;
* content-quality research.

Research is not binding until its conclusions are incorporated into a product document, feature specification or accepted decision.

---

## Server application

The `server/` directory contains the LifeLines backend.

The server is authoritative for:

* historical figures;
* clue data;
* daily-game selection;
* game dates and rollover rules;
* guess validation;
* answer aliases;
* attempt limits;
* clue progression;
* game completion;
* persistence;
* security;
* public API contracts.

Rules that determine whether a player wins, loses, advances or receives a clue belong on the server.

The server must not expose hidden answers or unrevealed clues to the portal.

### `server/README.md`

The server README should explain:

* the purpose of the server;
* the technology stack;
* prerequisites;
* installation;
* environment configuration;
* local development;
* available commands;
* testing;
* build process;
* deployment;
* links to server-specific documentation.

The server README is the entry point for developers and agents working on the backend.

It should not duplicate product documentation from the root `docs/` directory.

---

## Portal application

The `portal/` directory contains the LifeLines web client.

The portal is responsible for:

* presenting game state;
* map presentation;
* clue presentation;
* player input;
* loading states;
* error states;
* completion states;
* responsive behaviour;
* accessibility;
* API consumption;
* non-authoritative client state.

The portal must not independently define authoritative game rules.

It should not duplicate:

* answer-validation logic;
* clue-progression rules;
* attempt-limit rules;
* game-completion rules;
* daily-game selection rules.

### `portal/README.md`

The portal README should explain:

* the purpose of the portal;
* the technology stack;
* prerequisites;
* installation;
* environment configuration;
* local development;
* available commands;
* testing;
* build process;
* deployment;
* links to portal-specific documentation.

The portal README is the entry point for developers and agents working on the frontend.

It should not duplicate product documentation from the root `docs/` directory.

---

## Application boundaries

The server and portal are separate applications even though they share one repository.

Do not:

* place server code inside `portal/`;
* place portal code inside `server/`;
* create direct source imports between the applications;
* duplicate authoritative game rules;
* assume both applications must use the same framework;
* assume both applications must be deployed together;
* assume both applications must share dependency versions;
* introduce shared code before a real requirement exists.

Communication between the applications must happen through an explicit API contract.

The server owns that contract.

The portal consumes it.

Where practical, portal API types should be generated from or validated against the server contract instead of being maintained independently.

---

## Root package configuration

A root `package.json` is optional.

Do not create one merely because this repository is a monorepo.

A root `package.json` should only be introduced when the repository deliberately adopts root-level Node tooling, such as:

* workspace management;
* shared linting;
* shared formatting;
* root-level build orchestration;
* root-level test orchestration.

Until then, the server and portal should manage their own dependencies and commands independently.

---

## Source-of-truth hierarchy

When information conflicts, use the following priority:

1. Explicit instructions in the current task
2. Accepted decision records
3. Relevant feature specifications
4. `docs/PRODUCT.md`
5. Root agent instructions
6. Application README and documentation
7. Existing tests
8. Existing implementation
9. Comments and temporary notes

Existing code represents current behaviour, not automatically intended behaviour.

When code conflicts with approved product documentation, the conflict must be identified rather than silently resolved in favour of the implementation.

---

## Scaffolding rules

When scaffolding the repository, create only what is needed for the current stage.

Do not create speculative internal structures.

Do not create placeholder abstractions or empty directories simply because they may be useful later.

At the root level, create:

```text
README.md
docs/
server/
server/README.md
portal/
portal/README.md
.github/
.gitignore
```

The internal structure of `server/` and `portal/` should be determined by:

* the selected technology;
* actual application requirements;
* framework conventions;
* existing decisions;
* the first implemented feature.

The root README must not prescribe their internal architecture.

---

## Feature-driven development

Development should be organised around user-visible capabilities rather than broad technical layers.

Prefer vertical slices.

A vertical slice may include:

* a server rule;
* an API endpoint;
* an API contract;
* a portal interaction;
* a visible user outcome;
* tests;
* documentation.

For example:

```text
Player opens today’s game
→ server returns permitted game state
→ portal renders birth and death locations
→ player submits a guess
→ server validates the guess
→ portal renders the result
```

Avoid building the entire backend before integrating the portal.

Avoid building portal behaviour against invented APIs.

Each slice should leave the product runnable and testable.

---

## Suggested implementation sequence

A reasonable initial sequence is:

1. Create the repository structure
2. Define the product purpose
3. Define the first playable feature
4. Scaffold the server
5. Scaffold the portal
6. Establish the API contract
7. Implement one hard-coded playable game
8. Move game validation to the server
9. Add progressive clue revelation
10. Add daily-game selection
11. Add persistence
12. Add results and sharing
13. Add statistics
14. Add content and operational tooling

The roadmap may revise this order.

---

## Agent operating procedure

Agents working in this repository should follow this process.

### 1. Identify the affected scope

Determine:

* which product feature is involved;
* whether the server is affected;
* whether the portal is affected;
* whether the API contract changes;
* whether product documentation changes;
* whether an accepted decision applies.

### 2. Read relevant context

Before making changes, inspect:

* this README;
* `docs/PRODUCT.md`;
* the relevant feature specification;
* relevant accepted decisions;
* the affected application README;
* nearby implementation and tests.

### 3. Inspect before creating

Before scaffolding a new file, module, abstraction or directory, check whether an existing pattern already fulfils the need.

Do not create parallel structures without justification.

Do not assume a file or module exists without verifying it.

### 4. Plan the smallest coherent change

Identify:

* expected behaviour;
* files to add or change;
* server responsibilities;
* portal responsibilities;
* API impact;
* tests;
* documentation updates;
* compatibility risks.

### 5. Implement a complete slice

Implement the smallest complete behaviour that satisfies the selected acceptance criteria.

Avoid unrelated refactoring.

Avoid speculative infrastructure.

### 6. Validate independently

Run the relevant checks for each affected application.

Typical checks include:

* formatting;
* linting;
* type checking;
* unit tests;
* integration tests;
* production build;
* API contract validation.

Do not claim that a check passed unless it was executed successfully.

### 7. Review the complete diff

Check for:

* accidental files;
* speculative scaffolding;
* unrelated formatting;
* debug output;
* commented-out code;
* duplicate logic;
* hidden-answer leakage;
* missing tests;
* missing documentation;
* incorrect dependency direction;
* application-boundary violations.

---

## API rules

The server owns the public API contract.

Every API change should define:

* request shape;
* response shape;
* validation behaviour;
* status codes;
* error behaviour;
* authentication requirements;
* hidden fields;
* compatibility impact.

The portal must receive only information currently available to the player.

Do not:

* return the answer before game completion;
* return all clues and hide them in the UI;
* expose internal persistence models directly;
* enforce attempt limits only in the portal;
* rely on client-side validation for authoritative game outcomes.

---

## Hidden-information rule

LifeLines is a deduction game.

Hidden information is a product-level security boundary.

Agents must check for answer or clue leakage through:

* API response fields;
* nested objects;
* identifiers;
* debug endpoints;
* client bundles;
* preloaded state;
* local storage;
* error messages;
* analytics;
* source maps;
* generated fixtures.

The portal should never receive information merely because it can be visually hidden.

---

## Documentation ownership

Use root documentation for product-wide concerns.

Use application documentation for application-specific concerns.

### Root documentation

Examples:

* product purpose;
* roadmap;
* feature definitions;
* cross-application decisions;
* system architecture;
* product terminology.

### Server documentation

Examples:

* backend architecture;
* database design;
* API implementation;
* authentication;
* migrations;
* deployment;
* observability.

### Portal documentation

Examples:

* frontend architecture;
* routing;
* state management;
* map rendering;
* accessibility;
* visual conventions;
* deployment.

Do not duplicate the same documentation across multiple locations.

Link to the authoritative document instead.

---

## Creating a feature specification

Feature files should use stable sequential identifiers:

```text
001-daily-game.md
002-guessing.md
003-progressive-clues.md
```

Recommended structure:

```md
# Feature: Feature name

## Status

Draft | Approved | In progress | Released | Deprecated

## User outcome

What the player can accomplish.

## Context

Why the feature is needed.

## User flow

The expected interaction.

## Product rules

The behaviour that must remain true.

## Server responsibilities

Authoritative server behaviour.

## Portal responsibilities

Presentation and interaction behaviour.

## API implications

Product-level information exchange.

## Acceptance criteria

Observable conditions that determine completion.

## Edge cases

Important exceptional behaviour.

## Out of scope

Related behaviour intentionally excluded.

## Open questions

Unresolved product decisions.
```

---

## Creating a decision record

Decision records should use stable sequential identifiers:

```text
0001-server-authoritative-game-state.md
0002-api-contract-owned-by-server.md
```

Recommended structure:

```md
# Decision title

## Status

Proposed | Accepted | Superseded | Deprecated

## Context

Why the decision is required.

## Decision

The selected approach.

## Alternatives considered

Other credible approaches.

## Consequences

Benefits, costs, constraints and follow-up work.
```

Do not rewrite an accepted decision to conceal a later change.

Create a new decision that supersedes it.

---

## Definition of done

A change is complete when:

* the intended user behaviour is implemented;
* the relevant acceptance criteria are satisfied;
* server and portal responsibilities remain correctly separated;
* API changes are documented;
* hidden information is protected;
* tests cover important behaviour;
* relevant checks pass;
* documentation is current;
* the final diff contains no unrelated changes;
* remaining limitations are explicitly identified.

A feature that changes both applications is not complete merely because one side has been implemented.

---

## Non-goals of the repository structure

This repository structure does not require:

* a root `package.json`;
* a `packages/` directory;
* shared dependencies;
* shared framework choices;
* shared deployment;
* a complex monorepo tool;
* premature reusable libraries;
* predefined internal server architecture;
* predefined internal portal architecture.

These should only be introduced through a deliberate decision supported by an actual requirement.
