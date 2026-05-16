# apps/worker/src/jobs

Future BullMQ job handlers. **Empty in Phase B by design.**

Planned jobs (per `docs/architecture/Lexora Daily - Implementation Architecture.html`):

| Job name | Purpose | Phase |
|---|---|---|
| `article.tokenise` | Article markdown → JSONB token tree. Latency target < 5s. | E |
| `article.translate` | Article + `native_lang` → per-sentence cache. Latency target < 30s. | E |
| `tts.generate` | Optional TTS override during editorial; cached to R2. | E |
| `fsrs.schedule` | FSRS scheduling pass per user (post-review). | F |
| `fsrs.optimize` | Per-user FSRS parameter optimization (after 100 reviews). | F |
| `insight.nightly` | 02:00 UTC per-user insight aggregation. | F+ |

Wiring lands when the supporting domain (content / reviews) ships.
