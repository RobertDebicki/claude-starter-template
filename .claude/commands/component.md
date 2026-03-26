# /component

Scaffold a new React component following project conventions.

## Component template

```tsx
// src/components/[feature]/[ComponentName].tsx
type [ComponentName]Props = {
  // props here
};

export function [ComponentName]({ ...props }: [ComponentName]Props) {
  return (
    <div>
      {/* implementation */}
    </div>
  );
}
```

## Rules
- Default to Server Component (no `"use client"`)
- Add `"use client"` only if component uses: useState, useEffect, event handlers, browser APIs
- One component per file
- Co-locate with related components in a feature folder
- Use shadcn/ui primitives from `src/components/ui/` when possible
- Never import from `src/components/ui/` — those are copied, not installed

## When to use which
- `src/components/ui/` — shadcn/ui base components (auto-generated)
- `src/components/[feature]/` — feature-specific composed components
- Inline in page file — one-off components used only once

$ARGUMENTS
