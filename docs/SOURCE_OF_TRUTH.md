# Source of Truth — Lexora Daily

This document is the **single authoritative reference** for Lexora Daily's
product and architecture decisions. Any code, document, or conversation
that contradicts this file is wrong; fix it or ask before changing this
file.

---

## 1. Canonical source documents

The following files are the canonical product and architecture
references. They live under `docs/architecture/` and `docs/design/`.

**Final architecture (authoritative):**
- `docs/architecture/Lexora Daily - Implementation Architecture.html`

**Final core product visual source:**
- `docs/design/Lexora Daily - Core Product.html`

**Final onboarding visual source:**
- `docs/design/Lexora Daily - Onboarding.html`

**Earlier product architecture (historical context, superseded by Phase 4E):**
- `docs/architecture/Lexora Daily - Product Architecture.html`

**Non-canonical / optional print artifact (not authoritative):**
- `docs/architecture/Lexora Daily - Product Architecture-print.html` — printable rendering of an earlier draft. Retained for convenience only. Do not cite as a decision source.

**Note on Payload CMS.** The Implementation Architecture HTML mentions a
Payload CMS app at admin.lexoradaily.com. That reference is
**superseded** by the Lunexa Admin decision (see §3 → "Admin boundary").
The active admin model is `/admin/*` on the Lexora API, consumed by
`lunexa-admin`.

**Phase 4D / 4E handoff artifacts:**
The React/CSS files under `docs/handoff/components/` (17 `.jsx`) and
`docs/handoff/styles/core-v4d.css` are **implementation and design
reference artifacts**, not production source code. They illustrate the
Phase 4D/4E visual and structural intent that the real Flutter and
Next.js apps must reproduce — but the Flutter/Next.js apps under
`apps/mobile/` and `apps/web/` are the production implementation, not
these JSX prototypes.

---

## 2. Override rule

> **Phase 4E architecture overrides all earlier contradictory decisions.**

If an earlier document says one thing and Phase 4E says another, Phase 4E
wins. Earlier documents are retained for context only.

---

## 3. Final decisions (locked)

These decisions are **locked**. They do not change without explicit user
approval recorded in this section.

### Platforms
- **Mobile:** Flutter for iOS and Android.
- **Web + marketing:** Next.js.

### Backend
- **API server:** Fastify on Node.js + TypeScript.
- **Database:** Postgres — the **source of truth**.
- **Cache, queues, rate-limit, idempotency:** Redis.
- **Object storage:** S3 / Cloudflare R2 — audio, images, uploads.
- **Workers:** BullMQ (Node/TypeScript), backed by Redis.

### Learning engine
- **Review scheduler:** **FSRS** — locked.

### API contract
- **Specification:** OpenAPI 3.1 — the contract source of truth.
- **Generated clients:** Dart (for `apps/mobile`) and TypeScript (for
  `apps/web`, `apps/api`, and `lunexa-admin`).

### Identity / accounts
- **Guest mode** is a first-class user state.
- **Guest-to-account migration** is supported (a guest can upgrade without
  losing data).
- **Soft sync warning** only — no hard 50-word cap; guests are nudged,
  not gated.

### Server-side intelligence
- **Recommendations** are computed server-side.
- **Insights** (reading patterns, retention, suggestions) are computed
  server-side.

### Admin boundary
- **Lunexa Admin must not access the Lexora database directly.**
- Lunexa Admin integrates with Lexora **only** through admin endpoints
  declared in `packages/api-spec/openapi.yaml` (the `/admin/*` surface).

### Tooling
- **Package manager:** pnpm workspaces for the TS/JS monorepo
  (`apps/api`, `apps/web`, `apps/worker`, `packages/*`).
- **Flutter (`apps/mobile`) is independent** — managed by standard Flutter
  / Dart tooling, not by pnpm.

### Build & implementation tooling
- **Build orchestration:** Turborepo.
- **ORM:** Drizzle ORM (Postgres dialect).
- **Schema / runtime validation:** Zod.
- **Test runner:** Vitest.
- **HTTP integration tests:** supertest.
- **Lint / format:** ESLint v9 (flat config) + Prettier 3.
- **OpenAPI lint:** Redocly CLI.

**Governance rule.** Any newly locked implementation decision must be
reflected in this document. Phase B briefs locked Turborepo, Drizzle,
Zod, Vitest, and supertest — recorded above.

---

## 4. Product thesis

> **Reading is the verb. Vocabulary is the side effect.**

Lexora Daily is a reading product. Vocabulary acquisition is what happens
when users read consistently — not a separate task the user has to grind
through. Product decisions that protect the reading experience win over
ones that optimize review metrics in isolation.

---

## 5. Navigation

The top-level navigation has exactly four destinations:

1. **Home**
2. **Library**
3. **Words**
4. **Profile**

---

## 6. MVP monetization

- **Ad-supported.** No paywall in MVP.
- **Never show ads inside Reader, Review, or Word Sheet surfaces.**
  These are protected reading/learning contexts. Ads may appear on Home,
  Library, and Profile only.

---

## 7. Immediate implementation phases

| Phase | Scope |
|-------|-------|
| **A** | Repository foundation and documentation (this phase). |
| **B** | API / domain / OpenAPI skeleton — Fastify shell, OpenAPI 3.1 starter, pnpm workspace setup. |
| **C** | Web shell and design tokens — Next.js shell consuming `packages/tokens`. |
| **D** | Flutter shell and design tokens — mobile shell consuming Dart tokens. |
| **E** | Reader / content / token model — content units, reading session, look-up token capture. |
| **F** | Words / review / FSRS — word inventory, review queue, FSRS scheduling. |
| **G** | Admin API + Lunexa Admin integration — `/admin/*` endpoints on Lexora API, Lunexa Admin BFF that calls them. |

See [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) for the practical
roadmap.

---

## Change log

Record every change to this document below with date, author, and the
reason. **Do not silently edit decisions above.**

- **2026-05-16** — Initial creation. Phase A.
- **2026-05-16** — Phase A.2. Marked `Product Architecture-print.html` as non-canonical optional print artifact. Added explicit note that `docs/handoff/` contents are reference artifacts, not production source.
- **2026-05-16** — Phase B. Added "Build & implementation tooling" subsection: Turborepo, Drizzle ORM, Zod, Vitest, supertest, ESLint v9, Prettier 3, Redocly CLI. Added governance rule on documenting newly locked decisions. Noted Payload CMS reference is superseded by Lunexa Admin.
