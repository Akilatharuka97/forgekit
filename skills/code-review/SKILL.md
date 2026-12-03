---
name: code-review
description: Review code for bugs, security issues, performance, readability, and maintainability, then return a clear, prioritized fix list with explanations. Use when asked to review, audit, check, refactor, or improve code, a pull request, a diff, or a whole project, in any language or framework, including WordPress, React/Next.js, Node/Python, and mobile.
---

# Code Review

Give reviews that are **specific, prioritized, and teach**. Every finding says what is wrong, why it matters, and exactly how to fix it.

## Workflow

1. **Scope it.** Determine what to review: a diff, specific files, or the whole project. For a project, start with entry points, auth, data access, and the most-changed files.
2. **Understand intent.** Read the surrounding code, tests, and README before judging. Match the project's conventions.
3. **Load the specialist skill.** If the code is WordPress, frontend, backend, mobile, or UI, also apply that skill's checklist.
4. **Review in passes** (most important first):
   1. **Correctness:** logic errors, edge cases, null/undefined, off-by-one, race conditions, unhandled promises/exceptions
   2. **Security:** injection, XSS, broken auth/authorization, secrets in code, unsafe deserialization, missing validation
   3. **Data integrity:** missing transactions, lost updates, wrong migrations
   4. **Performance:** N+1 queries, unnecessary re-renders, blocking I/O, missing indexes, large payloads
   5. **Readability & maintainability:** naming, function size, duplication, dead code, missing types
   6. **Tests:** missing coverage for the changed behavior and edge cases
5. **Verify before reporting.** Only report issues you can point to in the code. Mark uncertain ones as *Question*, not as bugs.
6. **Report** using the format below.

## Report format

```
## Summary
One paragraph: overall quality, top risk, what's done well.

## Findings
### [P0] Title                         ← must fix before merging/shipping
File: path/to/file.ext:line
Problem: what is wrong (and the concrete scenario that breaks)
Fix: code snippet or exact change
Why: the principle, in one or two lines (teach)

### [P1] Title                         ← should fix soon
### [P2] Title                         ← nice to have / polish
### [Question] Title                   ← unsure; ask the author

## What's good
2–4 specific things worth keeping.

## Next steps
Ordered list of what to do first.
```

## Priority guide
- **P0:** security holes, data loss, crashes, broken core flows, accessibility blockers
- **P1:** bugs in edge cases, performance problems users will notice, risky patterns
- **P2:** readability, naming, small refactors, style consistency

## Rules
- Be kind and direct: critique the code, not the person.
- No vague comments ("this could be better"). Always include the fix.
- Don't flood: group repeated issues ("same issue in 6 places: list").
- Prefer the smallest change that fixes the problem.
- If asked to **apply** fixes, fix P0s first, run tests/linters after each group, and report what changed.

## References
- `references/security-checklist.md`: cross-stack security checklist
