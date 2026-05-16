# apps/api/src/db

Drizzle ORM schema, migrations, and DB client wiring will live here.

**Empty in Phase B by design.** `drizzle-orm` and `pg` are installed so
Phase E can start adding schemas without a fresh install pass, but no
tables are defined yet.

See `docs/SOURCE_OF_TRUTH.md` §3 for the locked decision: Postgres as
source of truth, Drizzle as ORM.
