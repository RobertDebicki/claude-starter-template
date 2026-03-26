# /db-migration

Create a Drizzle ORM migration for a schema change.

## Steps

1. **Update schema** — modify files in `src/lib/db/schema/`
2. **Generate migration** — run `pnpm db:generate`
3. **Review migration** — check the generated SQL in `drizzle/` folder
4. **Apply migration** — run `pnpm db:migrate` (or `pnpm db:push` in dev)

## Rules
- Never edit generated migration files manually
- Destructive changes (drop column, rename) require explicit confirmation
- Always add new columns as nullable or with a default value (backward compatible)
- If renaming: add new column → migrate data → drop old column (in 3 separate migrations)
- Add indexes for all foreign keys and frequently queried columns

## Schema conventions
```ts
// src/lib/db/schema/[domain].ts
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

$ARGUMENTS
