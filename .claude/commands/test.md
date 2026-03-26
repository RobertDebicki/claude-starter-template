# /test

Write tests for a file, function, or feature.

## Test types

### Unit tests (Vitest)
- Pure functions, utilities, hooks, Zod schemas
- File: `[target].test.ts` next to the source file
- Use `@testing-library/react` for component tests

### Integration tests (Vitest)
- API route handlers, Server Actions, DB queries
- Use real DB with test transactions (rollback after each test)

### E2E tests (Playwright)
- Critical user flows only (auth, main feature, checkout)
- File: `tests/e2e/[feature].spec.ts`
- Use page object model for reusable page interactions

## Rules
- Test behavior, not implementation details
- Each test should be independent (no shared mutable state)
- Use descriptive test names: "should [do X] when [condition Y]"
- Mock only external services (email, payment, 3rd party APIs)
- Never mock the database in integration tests

$ARGUMENTS
