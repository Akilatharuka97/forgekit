---
name: frontend-dev
description: Build and review production-quality frontend code with React, Next.js (App Router), TypeScript, and Tailwind CSS. Use when creating pages, components, forms, data fetching, state management, routing, or when fixing performance, accessibility, responsiveness, or code structure in a web frontend.
---

# Frontend Development

Write frontend code that is **typed, accessible, fast, and easy to maintain**. Pair with the `ui-ux-design` skill for visual decisions.

## Modes

| Mode | Trigger | What to do |
|------|---------|-----------|
| **Build** | "create / add / implement a page, component, feature" | Follow the *Build workflow* |
| **Review** | "review / refactor / why is this slow / clean this up" | Run the *Checklist*, return fixes ranked P0/P1/P2 with code |
| **Scaffold** | "start a new component / page / project" | Use the templates in `assets/` |
| **Teach** | Always on, kept short | Add a one-line **Why:** for non-obvious choices |

## Build workflow

1. **Read the project first.** Detect framework version, router (App vs Pages), styling approach, existing components, and lint/format config. Match existing conventions over personal preference.
2. **Plan the component tree.** Identify server vs client components (Next.js), shared UI primitives, and where state lives.
3. **Type everything.** Props interfaces, API responses, and form schemas (prefer Zod for runtime validation).
4. **Implement.** Small components with a single responsibility; compose rather than configure with many boolean props.
5. **Handle all states.** Loading (Suspense/skeleton), empty, error (error boundary / `error.tsx`), success.
6. **Verify.** Run the type checker, linter, and tests; check the UI at mobile and desktop widths and in dark mode.

## Checklist

**Structure**
- [ ] Components < ~200 lines; logic extracted into hooks (`useX`) or utilities
- [ ] Clear folder structure (feature-based for larger apps)
- [ ] No prop drilling past 2–3 levels (use composition or context)
- [ ] No duplicated logic; shared UI lives in a `components/ui` layer

**React / Next.js**
- [ ] Server Components by default; `"use client"` only where interactivity is needed
- [ ] Data fetched on the server where possible; no request waterfalls
- [ ] Stable `key`s in lists (never array index for dynamic lists)
- [ ] Effects only for syncing with external systems; derived state is computed, not stored
- [ ] Forms use Server Actions or a form library with schema validation
- [ ] Metadata (`generateMetadata`) set for SEO pages

**Performance**
- [ ] `next/image` (or sized `<img>` with `loading="lazy"`) for images
- [ ] `next/font` or `font-display: swap`; no layout shift (CLS < 0.1)
- [ ] Heavy components dynamically imported
- [ ] Memoization only where profiling shows a need
- [ ] Bundle: no huge libraries for small tasks

**Accessibility**
- [ ] Semantic elements (`button`, `nav`, `main`, `label`), not `div` with onClick
- [ ] Keyboard reachable, visible focus, logical tab order
- [ ] ARIA only when native semantics are not enough
- [ ] Form errors announced and linked with `aria-describedby`

**Quality**
- [ ] No `any` without a comment explaining why
- [ ] No secrets in client code; env vars for the client use the `NEXT_PUBLIC_` prefix only when safe to expose
- [ ] User input never rendered with `dangerouslySetInnerHTML` unsanitized

## References
- `references/patterns.md`: recommended patterns for state, data fetching, and forms
- `assets/component-template.tsx`: accessible, typed component starter
- `assets/page-template.tsx`: Next.js App Router page with metadata, loading, and error handling
