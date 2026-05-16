# packages/tokens

Shared design tokens — colors, typography, spacing, motion, radii.

Consumed by:
- `apps/web` (Next.js) — emitted as CSS variables / a JS module.
- `apps/mobile` (Flutter) — emitted as Dart constants.

Tokens are the single source for visual values; do not hardcode hex codes or
spacing scales in app code.
