# CLAUDE.md — Rules for AI-assisted contributions to Lexora Daily

You are working in the **Lexora Daily** monorepo. Follow these rules without
exception.

## 1. Respect the source of truth

- [`docs/SOURCE_OF_TRUTH.md`](./docs/SOURCE_OF_TRUTH.md) is authoritative for
  product and architecture decisions.
- **Phase 4E architecture overrides** any earlier contradictory document.
- Do **not** rewrite, reinterpret, or quietly drift from these decisions.
- If you believe a decision needs to change, **ask first**. Propose the
  change in plain language; wait for approval before editing the doc.

## 2. Do not overwrite docs

- Never overwrite `docs/SOURCE_OF_TRUTH.md`, `docs/IMPLEMENTATION_PLAN.md`,
  any file under `docs/architecture/`, or any file under `docs/design/`
  without explicit user approval.
- Treat copied-in HTML sources (`Lexora Daily - *.html`) as read-only.

## 3. Stack is locked

The following are **locked** in `SOURCE_OF_TRUTH.md`. Do not substitute
alternatives without approval:

- Flutter (mobile), Next.js (web), Fastify (API), BullMQ (workers)
- Postgres, Redis, S3/R2
- **FSRS** review engine
- OpenAPI 3.1 contract
- pnpm workspaces for the TS/JS monorepo (Flutter independent)

Do not introduce new frameworks, languages, or major libraries without
approval.

## 4. Work in small, verifiable steps

- One concern per change. Prefer a sequence of small commits over a single
  large one.
- Each step should be runnable / testable on its own where possible.
- After each implementation step, update the relevant doc — at minimum
  `docs/IMPLEMENTATION_PLAN.md` progress, and any schema or contract notes.

## 5. Boundary with Lunexa Admin

- The admin UI (`lunexa-admin`) is a separate repository.
- It must communicate with Lexora **only** through endpoints declared in
  `packages/api-spec/openapi.yaml` (the `/admin/*` surface).
- It must **never** connect directly to the Lexora Postgres database.
- When adding admin functionality, design the API endpoint first, update
  the OpenAPI spec, and only then implement the route.

## 6. Reading-first product principle

> Reading is the verb. Vocabulary is the side effect.

When in doubt about UX trade-offs, protect the reading experience. Never
show ads inside Reader, Review, or Word Sheet surfaces (see
`SOURCE_OF_TRUTH.md` for monetization rules).
