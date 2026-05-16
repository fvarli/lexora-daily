# Lexora Daily

**Lexora Daily is a premium reading-first language learning product.**

> Reading is the verb. Vocabulary is the side effect.

Users read short, well-curated pieces every day. Words they look up become
review items; the FSRS scheduler decides when to surface them again. The
reading experience comes first — review is a quiet, ambient layer on top.

## Monorepo layout

```
lexora-daily/
├── apps/
│   ├── mobile/     Flutter app (iOS + Android, independent toolchain)
│   ├── web/        Next.js web + marketing
│   ├── api/        Fastify Node/TypeScript API
│   └── worker/     BullMQ background workers
├── packages/
│   ├── api-spec/   OpenAPI 3.1 contract (source of truth)
│   ├── tokens/     Shared design tokens (web + mobile)
│   └── shared/     Shared TS types, utilities, generated TS client
└── docs/
    ├── architecture/    Phase 4E + historical architecture docs
    ├── design/          Final product/visual sources
    ├── handoff/         Phase-to-phase handoff notes
    ├── SOURCE_OF_TRUTH.md
    └── IMPLEMENTATION_PLAN.md
```

## Stack (locked)

- **Mobile:** Flutter (iOS + Android)
- **Web:** Next.js + TypeScript
- **API:** Fastify + TypeScript
- **Workers:** BullMQ + TypeScript
- **Database:** Postgres (source of truth)
- **Cache / queues / rate-limit / idempotency:** Redis
- **Object storage:** S3 / Cloudflare R2
- **Review engine:** **FSRS** (locked)
- **Contract:** OpenAPI 3.1 → generated Dart + TypeScript clients
- **Package manager (TS/JS monorepo):** pnpm workspaces. Flutter is independent.

## Start here

- [`docs/SOURCE_OF_TRUTH.md`](./docs/SOURCE_OF_TRUTH.md) — locked architecture and product decisions.
- [`docs/IMPLEMENTATION_PLAN.md`](./docs/IMPLEMENTATION_PLAN.md) — phased roadmap for implementation.
- [`CLAUDE.md`](./CLAUDE.md) — rules for AI-assisted contributions.

## Status

**Phase A** — repository foundation and documentation. No framework
scaffolding yet; that begins in Phase B.

## Admin

The Lexora admin UI lives in a separate repository:
[`lunexa-admin`](../lunexa-admin). It talks to Lexora **only** through
admin endpoints in `packages/api-spec/openapi.yaml` — it never connects to
the Lexora database directly.
