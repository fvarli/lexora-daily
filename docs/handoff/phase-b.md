# Phase B — Handoff

**Phase B completed:** 2026-05-16.
**Phase B.1 cleanup completed:** 2026-05-17 (workspace + docs only — no API behavior change).
**Scope:** API / domain / OpenAPI skeleton. No business logic, auth, or DB schema. See `docs/SOURCE_OF_TRUTH.md` for locked decisions.

## Workspace list (post Phase B.1)

| Workspace | Path | Status |
|---|---|---|
| `@lexora/api` | `apps/api` | Fastify skeleton + 2 health routes |
| `@lexora/worker` | `apps/worker` | BullMQ-ready skeleton, no jobs |
| `@lexora/web` | `apps/web` | Placeholder package.json. Next.js scaffold lands in Phase C |
| `@lexora/api-spec` | `packages/api-spec` | OpenAPI 3.1 source of truth |
| `@lexora/shared` | `packages/shared` | 20 domain entity stubs / 9 files |
| `@lexora/tokens` | `packages/tokens` | Placeholder. Real tokens land in Phase C/D |

Flutter app (`apps/mobile`) is intentionally NOT in the pnpm workspace.

## Files / packages created in Phase B (+ B.1)

**Root scaffolding** — `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.editorconfig`, `.npmrc`, `.nvmrc`.

**`apps/api/`** — `package.json`, `tsconfig.json`, `tsconfig.build.json`, `vitest.config.ts`, `.env.example`, `src/app.ts`, `src/server.ts`, `src/app/build-app.ts`, `src/config/{env,index}.ts`, `src/lib/{logger,request-id}.ts`, `src/plugins/{cors,helmet,rate-limit,cookie,jwt,swagger,error-handler}.ts`, `src/routes/public/{health,index}.ts`, `src/routes/admin/{health,index}.ts`, `src/schemas/{health,error}.ts`, `src/types/fastify.d.ts`, `src/db/README.md`, `tests/{helpers,health.test,admin-health.test}.ts`.

**`apps/worker/`** — `package.json`, `tsconfig.json`, `src/index.ts`, `src/lib/logger.ts`, `src/jobs/README.md`.

**`apps/web/`** *(Phase B.1)* — `package.json` (minimal placeholder, no source, no dependencies).

**`packages/api-spec/`** — `package.json`, `tsconfig.json`, `src/index.ts`, `openapi/openapi.yaml`.

**`packages/shared/`** — `package.json`, `tsconfig.json`, `src/index.ts`, `src/domain/index.ts`, 9 entity files (`user.ts`, `guest-session.ts`, `language-profile.ts`, `article.ts`, `word.ts`, `review.ts`, `progress.ts`, `recommendation.ts`, `insight.ts`).

**`packages/tokens/`** — `package.json`, `tsconfig.json`, `src/index.ts`.

**Docs** — `docs/SOURCE_OF_TRUTH.md` updated (Build & implementation tooling subsection + governance rule + Payload-superseded note + Phase B change log entry). `docs/IMPLEMENTATION_PLAN.md` Phase B section marked complete. This handoff doc created.

## Routes registered

| Method | URL | Notes |
|---|---|---|
| GET | `/api/v1/health` | Public liveness. Zod-validated response. |
| GET | `/api/v1/admin/health` | Admin-surface liveness. Auth gating deferred to Phase G. |
| GET | `/docs` | Swagger UI (developer documentation). |
| GET | `/docs/json` | OpenAPI spec served as JSON. |

> **`/docs` and `/docs/json` are developer documentation routes.** They are
> always-on in Phase B. Production may gate or disable these in a
> later phase (Phase G or earlier if needed).

OpenAPI ↔ runtime prefix consistency confirmed:
- `openapi.yaml` `servers[0].url` = `/api/v1`
- `openapi.yaml` path keys = `/health`, `/admin/health`
- Runtime URLs (Fastify) = `/api/v1/health`, `/api/v1/admin/health`

## Plugins wired in `apps/api`

`@fastify/cookie` · `@fastify/jwt` (placeholder secret) · `@fastify/cors` · `@fastify/helmet` · `@fastify/rate-limit` · `@fastify/swagger` (static mode, spec loaded from `@lexora/api-spec`) · `@fastify/swagger-ui` · central error handler (`src/plugins/error-handler.ts`).

## Admin model — confirmed

- ✅ `/api/v1/admin/*` on the Lexora API is the **active** admin
  integration surface, consumed by `lunexa-admin`.
- ✅ Payload CMS reference in the Phase 4E architecture HTML is
  **superseded** (see `docs/SOURCE_OF_TRUTH.md` §1 → "Note on Payload
  CMS").
- ✅ **No Payload CMS** introduced in Phase B.

## Verification (Phase B.1 re-run, 2026-05-17)

| Command | Result |
|---|---|
| `pnpm install` | pass — 44 packages, lockfile 4867 lines |
| `pnpm openapi:lint` | pass — Redocly recommended ruleset ("Your API description is valid.") |
| `pnpm lint` | pass — 5 / 5 turbo lint tasks (ESLint 10 strict-type-checked) |
| `pnpm typecheck` | pass — 7 / 7 turbo tasks |
| `pnpm test` | pass — 2 / 2 vitest (health + admin-health) |
| `pnpm build` | pass — 5 / 5 packages emit `dist/` |

## Notable version deltas vs. original Phase B plan

| Package | Plan range | Resolved (actual stable) |
|---|---|---|
| `@fastify/rate-limit` | `^11` | 10.3.0 — 11 doesn't exist yet |
| `vitest` | `^3` | 4.1.6 — v4 is stable now |
| `eslint` | `^9` | 10.4.0 — v10 is stable now |
| `pino` | `^9` | 10.3.1 — v10 is stable now |
| `pino-pretty` | `^11` | 13.1.3 |
| `drizzle-orm` | `^0.36` | 0.45.2 |
| `@types/supertest` | `^6` | 7.2.0 |
| `zod` | `^3.23` | 3.25.76 — stayed on 3.x; Zod 4 has API breaks unvalidated |

## Known limitations / deliberate gaps

- **No auth flows.** `@fastify/jwt` registered with a placeholder
  secret; no decode/verify hooks wired. Phase G.
- **No DB schema.** `drizzle-orm` + `pg` installed but `apps/api/src/db/`
  is just a README stub. Phase E onward.
- **No BullMQ jobs.** `apps/worker` boots, logs an idle heartbeat,
  exits cleanly on SIGTERM. Phase E (content jobs) and Phase F (FSRS)
  wire real jobs.
- **No `lunexa-admin` integration.** Phase G.
- **No CI workflows, no Dockerfile.**
- **Drizzle dependency lock-in only** — no schema files yet,
  deliberately.
- **`/docs` and `/docs/json` always-on** — no production gating yet.

## Deferred items

- **Request-id propagation header** / module augmentation for typed
  request context (`req.user` etc.). `generateRequestId()` exists in
  `src/lib/request-id.ts`; full wiring lands when auth lands (Phase G).
- **Production gate** for `/docs` and `/docs/json`.
- **OpenAPI → typed client generation** (Dart for `apps/mobile`, TS
  for `apps/web` / `lunexa-admin`). Deferred until the spec stabilizes
  (Phase E+).
- **Spec-vs-runtime drift detection** — Zod schemas under
  `apps/api/src/schemas/` mirror the YAML by hand. Phase E may
  introduce automated checking if the surface grows.

## Next phase recommendation

**Phase C — Web shell + design tokens.**

- Scaffold Next.js (App Router, TypeScript) into `apps/web/`.
- Initialize `packages/tokens/` with real design tokens emitted as CSS
  variables + a TS module.
- Wire the four nav destinations (Home, Library, Words, Profile) as
  empty routes consuming tokens.
- No business logic.

Acceptance: `pnpm --filter @lexora/web dev` renders all four nav
destinations using token-derived values.

Phase D (Flutter shell + Dart tokens) and Phase E (Reader / content /
token model) follow.
