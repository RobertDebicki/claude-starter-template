# /feature

Implement a new feature using a spec-driven approach.

## Steps

1. **Understand the request** — ask clarifying questions if the feature is ambiguous
2. **Write a spec** — before coding, outline:
   - What the feature does (user story)
   - Files to create/modify
   - Data model changes (if any)
   - API endpoints (if any)
   - Edge cases and error states
3. **Present the spec** to the user and wait for approval
4. **Implement** following the spec and CLAUDE.md conventions
5. **Write tests** for the critical paths
6. **Self-review** — check for type errors, missing validation, security issues

## Rules
- Never skip the spec step for features larger than a single component
- Follow existing patterns in the codebase
- Use TypeScript strict mode — no `any`
- Validate all inputs with Zod
- Check auth on all protected operations

$ARGUMENTS
