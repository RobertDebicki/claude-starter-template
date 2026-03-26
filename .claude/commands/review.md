# /review

Review the current changes (staged or recent) for quality, security, and correctness.

## What to check

### Correctness
- Does the code do what it's supposed to do?
- Are edge cases handled?
- Are error states handled?

### Type Safety
- No `any` types
- All function parameters and return values typed
- Zod validation on all external inputs (API, forms, env vars)

### Security
- No sensitive data in client-side code
- Auth checks on all protected routes/actions
- No SQL injection (using Drizzle parameterized queries)
- No XSS vectors (no dangerouslySetInnerHTML without sanitization)
- Environment variables not exposed to client (no `NEXT_PUBLIC_` on secrets)

### Performance
- No unnecessary re-renders (missing keys, object recreation in render)
- Large data fetched server-side, not client-side
- Images using Next.js `<Image>` component

### Code Quality
- Follows project conventions from CLAUDE.md
- No dead code
- No commented-out code
- No console.log left in production code

## Output format
List issues by severity: **Critical** → **Warning** → **Suggestion**

$ARGUMENTS
