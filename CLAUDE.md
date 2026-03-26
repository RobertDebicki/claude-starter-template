# CLAUDE.md

This file provides instructions and context for Claude Code when working in this repository.

## Project Overview

<!-- TODO: Replace this section with your project description -->
**App name**: [APP_NAME]
**Description**: [BRIEF_DESCRIPTION]
**Target users**: [WHO_USES_THIS]

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| ORM | Drizzle ORM |
| Database | PostgreSQL (Supabase) |
| Auth | Better Auth |
| Validation | Zod |
| Server State | TanStack Query v5 |
| Client State | Zustand |
| Forms | React Hook Form + Zod |
| Testing | Vitest + Playwright + Testing Library |
| Linting | Biome |
| Package Manager | pnpm |
| Deployment | Vercel |

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth route group (no layout)
│   ├── (dashboard)/        # Protected route group
│   ├── api/                # API routes
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/
│   ├── ui/                 # shadcn/ui components (auto-generated, do not edit)
│   └── [feature]/          # Feature-specific components
├── lib/
│   ├── auth.ts             # Better Auth config
│   ├── db/
│   │   ├── index.ts        # Drizzle client
│   │   └── schema/         # Drizzle table schemas
│   ├── validations/        # Zod schemas
│   └── utils.ts            # Shared utilities (cn, etc.)
├── hooks/                  # Custom React hooks
├── stores/                 # Zustand stores
└── types/                  # Global TypeScript types
```

## Core Conventions

### TypeScript
- Always use `strict` mode — no `any`, no `@ts-ignore`
- Prefer `type` over `interface` for object shapes
- Use `satisfies` operator to validate against types without widening
- Export types explicitly: `export type { Foo }`
- Use `z.infer<typeof schema>` for form/API types derived from Zod

### Components
- One component per file, named same as the file (PascalCase)
- Server Components by default — add `"use client"` only when needed (event handlers, hooks, browser APIs)
- Props interface named `[ComponentName]Props`
- Avoid prop drilling — use Zustand or context for deep state
- Co-locate component styles, tests, and sub-components in feature folders

### File Naming
- Components: `PascalCase.tsx`
- Everything else: `kebab-case.ts`
- Test files: `*.test.ts` or `*.spec.ts`
- E2E tests: `tests/e2e/*.spec.ts`

### API Routes
- Use Next.js Route Handlers (`app/api/*/route.ts`)
- Validate all inputs with Zod before processing
- Return typed responses — never `any`
- Use `NextResponse.json()` with proper status codes
- Handle errors with a consistent error response shape:
  ```ts
  { error: string, code?: string }
  ```

### Database (Drizzle)
- Define all schemas in `src/lib/db/schema/`
- One file per domain (e.g., `users.ts`, `posts.ts`)
- Export schema from `src/lib/db/schema/index.ts`
- Always use transactions for multi-step writes
- Never write raw SQL unless Drizzle cannot express it
- Column naming: `snake_case` in DB, `camelCase` in TypeScript (use `drizzle-orm` mapping)

### Auth (Better Auth)
- All protected routes go inside `(dashboard)/` route group
- Check session server-side in layouts/pages using `auth.api.getSession()`
- Never trust client-side session for sensitive operations
- Use server actions for auth mutations

### Forms
- Use React Hook Form + Zod resolver for all forms
- Define Zod schema first, derive TypeScript type with `z.infer<>`
- Use shadcn/ui `<Form>` components for consistent styling
- Show field-level errors, not just toast errors

### State Management
- Server state (fetched data) → TanStack Query or React 19 Server Components
- Client-only UI state → local `useState`
- Shared client state → Zustand store
- Do NOT put server data into Zustand

### Error Handling
- Use `try/catch` in Server Actions and API routes
- Log errors server-side (never expose internal errors to client)
- Use error boundaries for client-side component errors
- Distinguish user errors (400) from server errors (500)

### Testing
- Unit tests for: utilities, hooks, Zod schemas, pure functions
- Integration tests for: API routes, Server Actions, DB queries
- E2E tests for: critical user flows (auth, checkout, main feature)
- Test files live next to the code they test (`*.test.ts`)
- E2E tests live in `tests/e2e/`

## Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm check        # Biome lint + format check
pnpm check:fix    # Biome lint + format fix
pnpm test         # Run Vitest unit tests
pnpm test:e2e     # Run Playwright E2E tests
pnpm db:generate  # Generate Drizzle migrations
pnpm db:migrate   # Run migrations
pnpm db:studio    # Open Drizzle Studio
pnpm db:push      # Push schema changes (dev only)
```

## Environment Variables

See `.env.example` for required variables. Never commit `.env.local`.

## Design System

Projekt używa design systemu z **Google Stitch**.

- Wszystkie tokeny (kolory, typografia, spacing, cienie) są zdefiniowane jako CSS variables w `src/app/globals.css`
- Przy implementacji UI zawsze korzystaj z tych zmiennych — nigdy nie hardcoduj kolorów HEX/RGB bezpośrednio w komponentach
- Używaj klas Tailwind zmapowanych na tokeny (np. `bg-primary`, `text-muted-foreground`, `border-border`)
- Gdy design ze Stitch pokazuje konkretny kolor, znajdź odpowiadającą mu zmienną CSS zamiast kopiować wartość
- Komponenty buduj na bazie shadcn/ui — dostosowuj wygląd przez tokeny, nie przez nadpisywanie styli

### Implementacja designu ze Stitch

Gdy otrzymasz design (zdjęcie lub kod ze Stitch):
1. Zidentyfikuj użyte tokeny (kolory, fonty, spacing, radius)
2. Zmapuj je na istniejące zmienne CSS w `globals.css`
3. Zbuduj layout używając komponentów shadcn/ui jako bazy
4. Zachowaj proporcje i spacing z designu, tłumacząc je na klasy Tailwind

Aby zaimportować nowy design system ze Stitch: `/design-system`

## Claude Code Slash Commands

- `/feature [description]` — plan and implement a new feature
- `/fix [description]` — diagnose and fix a bug
- `/review` — review recent changes for quality and security
- `/test [target]` — write tests for a file or feature
- `/db-migration [description]` — create a Drizzle migration
- `/component [name]` — scaffold a new component
- `/design-system` — implement design system from Google Stitch

## Rules for AI-Assisted Development

1. **Read before writing** — always read existing files before modifying them
2. **No over-engineering** — implement only what is asked, no speculative features
3. **Type safety first** — never use `any` or skip validation
4. **Security by default** — validate inputs, sanitize outputs, check auth
5. **Minimal dependencies** — prefer built-in or already-used packages
6. **Test critical paths** — new features need at least basic tests
7. **Consistent patterns** — follow existing code patterns in the codebase
