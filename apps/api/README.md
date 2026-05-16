# apps/api

Fastify Node/TypeScript API server.

Backed by Postgres (source of truth), Redis (cache, queues, rate-limit,
idempotency), and S3/R2 (audio, images, uploads). Owns the public API
surface defined in `packages/api-spec/openapi.yaml`.
