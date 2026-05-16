# packages/api-spec

OpenAPI 3.1 contract. **Source of truth** for the public API surface.

Drives code generation for:
- Dart client → `apps/mobile/lib/api/`
- TypeScript client → `packages/shared/` (consumed by `apps/web` and `lunexa-admin`)

Any breaking change here requires regenerating clients and bumping the spec
version. Lunexa Admin integrates with Lexora **only** through endpoints
declared in this spec.
