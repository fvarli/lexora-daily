# Implementation Plan — Lexora Daily

Practical, ordered roadmap for implementing Lexora Daily. Each step lists
**intent** and **acceptance criteria**. Work through them in order — do
not skip ahead unless the user explicitly says so.

This plan is paired with [`SOURCE_OF_TRUTH.md`](./SOURCE_OF_TRUTH.md). If
the two ever conflict, `SOURCE_OF_TRUTH.md` wins; update this file to
match.

---

## Phase A — Repository foundation *(complete)*

**Intent.** Stand up the empty monorepo skeleton, write canonical docs,
add guardrails for AI-assisted work.

**Acceptance:**
- All directories listed in the README exist with a one-line `README.md`.
- `SOURCE_OF_TRUTH.md`, `IMPLEMENTATION_PLAN.md`, `CLAUDE.md` written.
- `.gitignore` covers Node, Flutter, Python tooling, IDEs, secrets.
- No framework scaffolding yet. No installs.

---

## Phase A.2 — Design HTML path normalization *(maintenance, completed alongside A.1 copy-in)*

**Intent.** Make the copied Claude Design HTML mockups openable in a
browser by retargeting their `<link>` and `<script>` references at the
copied handoff bundle locations.

**Actions.**
- `docs/design/Lexora Daily - Core Product.html` — collapsed 8 CSS links to a single `../handoff/styles/core-v4d.css`; rewrote 12 JSX `<script src>` paths to `../handoff/components/*.jsx`.
- `docs/design/Lexora Daily - Onboarding.html` — replaced the stale `styles.css` link with a comment (original stylesheet intentionally not preserved); rewrote 9 JSX `<script src>` paths to `../handoff/components/*.jsx`.

**Acceptance.**
- No HTML file under `docs/design/` references any of: `styles.css`, `core.css`, `core-v2.css`, `core-v3.css`, `core-v4.css`, `core-v4b.css`, `core-v4c.css`.
- Both design HTML files reference at least one file under `../handoff/components/` and (for Core Product) `../handoff/styles/core-v4d.css`.
- `docs/SOURCE_OF_TRUTH.md` marks `Product Architecture-print.html` as non-canonical.

**Note.** Onboarding HTML remains a reference/visual artifact because the
original `styles.css` was intentionally not preserved.

---

## Phase B — API / domain / OpenAPI skeleton *(complete — 2026-05-16)*

**Intent.** Stand up the TypeScript monorepo and the API contract surface.

**Delivered.**
- ✅ **Root tooling** — `package.json`, `pnpm-workspace.yaml`,
  `turbo.json`, `tsconfig.base.json`, `eslint.config.js` (v10 flat
  config), `.prettierrc`, `.editorconfig`, `.npmrc`, `.nvmrc`.
  pnpm 10.30.3, Node 22, Turborepo 2.9.
- ✅ **OpenAPI scaffold** — `packages/api-spec/openapi/openapi.yaml`
  (OpenAPI 3.1). 2 paths (`/health`, `/admin/health`), 3 component
  schemas (`HealthResponse`, `ErrorResponse`, `Status`), 2 security
  schemes declared (not applied: `bearerAuth`, `guestHeaderAuth`).
  Redocly recommended ruleset passes.
- ✅ **API skeleton** — Fastify 5.8 + TypeScript 5.9 in `apps/api/`.
  Strict ESM, NodeNext module resolution. Plugins wired: cors, helmet,
  rate-limit (10.3), cookie, jwt (placeholder secret), swagger +
  swagger-ui. Routes: `GET /api/v1/health`, `GET /api/v1/admin/health`.
  Central error envelope (`{code, message, requestId, details?}`).
  Graceful shutdown on `SIGTERM` / `SIGINT` with 10s drain.
- ✅ **Shared domain stubs** — `packages/shared/src/domain/` 9 files,
  20 entity interfaces (User, NotificationPreference, GuestSession,
  ConversionTrigger, LanguageProfile, Article, ArticleEdition,
  ArticleCollection, ArticleTopic, Word, WordTranslation, SavedWord,
  ReviewItem, ReviewHistory, ReviewQueue, ReadingSession, Streak,
  Archetype, ProgressSnapshot, Recommendation, Insight).
- ✅ **Worker skeleton** — `apps/worker/` BullMQ-ready (no jobs).
  `jobs/README.md` lists future jobs: `article.tokenise`,
  `article.translate`, `tts.generate`, FSRS scheduling, nightly insights.
- ✅ **Tokens placeholder** — `packages/tokens/` exports a version
  constant; real tokens land in Phase C/D.
- ✅ **Tests** — Vitest 4.1 + supertest 7. 2 / 2 tests passing
  (`tests/health.test.ts`, `tests/admin-health.test.ts`).
- ✅ **Verification** — `pnpm install`, `pnpm openapi:lint`,
  `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` all pass.

**Phase B.1 cleanup (2026-05-17).** Added `apps/web` to the pnpm
workspace as a placeholder (no Next.js scaffold yet — that's Phase C).
Wrote the Phase B handoff doc.

**Phase B handoff:** see [`docs/handoff/phase-b.md`](./handoff/phase-b.md).

---

## Phase C — Web shell and design tokens

**Intent.** Bring up the Next.js shell and `packages/tokens`.

**Steps:**
1. Initialize `packages/tokens/` — emit CSS variables (for web) and a
   plain JS/TS module of token values.
2. Initialize `apps/web/` — Next.js (App Router) + TypeScript, consuming
   tokens from `packages/tokens`.
3. Wire the four nav destinations (Home, Library, Words, Profile) as
   empty routes.

**Acceptance:**
- `pnpm --filter @lexora/web dev` renders all four nav destinations.
- Token values used in the UI come from `packages/tokens`, not hardcoded.

---

## Phase D — Flutter shell and design tokens

**Intent.** Bring up the Flutter shell consuming the same design tokens.

**Steps:**
1. Add a token-emit step that produces a Dart file in
   `apps/mobile/lib/tokens/` from `packages/tokens` source.
2. Initialize `apps/mobile/` with `flutter create` (kept independent of
   pnpm).
3. Wire the four nav destinations as empty routes.

**Acceptance:**
- `flutter run` launches the app on an emulator with the four nav tabs.
- Dart tokens stay in sync with `packages/tokens` (regen step documented).

---

## Phase E — Reader / content / token model

**Intent.** Reading sessions and word-token capture.

**Steps:**
1. Postgres schema draft in `apps/api/db/migrations/` (or
   `packages/db/`) covering: `users`, `guest_sessions`, `content_units`,
   `content_tokens`, `lookups`.
2. Reading session endpoint: load a `content_unit`, return its tokens.
3. Lookup endpoint: record a token lookup (creates or updates a `word`).
4. Reader UI on web + mobile reads from these endpoints.

**Acceptance:**
- A user (guest or registered) can read a unit and tap/click a word; the
  lookup is recorded server-side.

---

## Phase F — Words / review / FSRS

**Intent.** Word inventory + FSRS review queue.

**Steps:**
1. Add `word_reviews` table holding FSRS state per (user, word).
2. Implement FSRS scheduler in `apps/worker/` (or a service module in
   `apps/api/`).
3. Review queue endpoint: returns due words for a user.
4. Review submit endpoint: records grade, advances FSRS state.
5. Words UI on web + mobile.

**Acceptance:**
- A returning user sees due words; submitting reviews advances FSRS state
  correctly; due times match FSRS expectations.

---

## Phase G — Admin API + Lunexa Admin integration

**Intent.** Expose the `/admin/*` surface and wire Lunexa Admin to it.

**Steps:**
1. Add `/admin/*` routes to `apps/api/` (authenticated, machine-to-machine).
2. Declare them in `packages/api-spec/openapi.yaml` under a dedicated tag.
3. Generate the TypeScript admin client into `packages/shared/` (or
   distribute it for `lunexa-admin` to consume).
4. In `lunexa-admin`, wire `apps/admin-api/` to call those endpoints.

**Acceptance:**
- Lunexa Admin can list and act on Lexora data exclusively through the
  Lexora admin API.
- No code path in Lunexa Admin opens a Lexora Postgres connection.

---

## Cross-cutting reminders

- **Generated clients** (Dart + TS) come *after* OpenAPI stabilizes. Do
  not hand-write API client code that the spec should generate.
- **UI shells** (Phase C, D) precede full reader implementation (Phase E).
- **Database schema** evolves with the spec. Keep migrations small and
  reversible.
- After each phase, write a short handoff note in `docs/handoff/` naming
  what was done and what was deferred.
