# /fix

Diagnose and fix a bug or issue.

## Steps

1. **Reproduce** — understand exactly what is broken and when
2. **Find root cause** — read the relevant files, do not guess
3. **Explain the bug** — describe what is wrong and why
4. **Fix** — make the minimal change that resolves the issue
5. **Verify** — confirm the fix does not break other things (run tests)

## Rules
- Fix only what is broken — do not refactor surrounding code
- Do not add features while fixing bugs
- If the fix requires a broader change, flag it and discuss first
- Add a test that would have caught this bug, if practical

$ARGUMENTS
