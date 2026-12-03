# UI Review Format

When reviewing a UI (screenshot, URL, or code), return findings in this structure.

## Summary
2–3 sentences: overall impression, biggest strength, biggest problem.

## Score
| Area | Score (1–5) |
|------|-------------|
| Visual hierarchy | |
| Consistency (tokens, spacing) | |
| Accessibility | |
| UX / clarity | |
| Uniqueness / polish | |

## Fixes (ranked by priority)

Use these priority levels:
- **P0 (Blocker):** broken, inaccessible, or unusable (e.g. contrast fails, no focus state, layout breaks on mobile)
- **P1 (Important):** hurts clarity or trust (e.g. unclear primary action, inconsistent spacing)
- **P2 (Polish):** makes it feel premium (e.g. micro-interactions, refined type scale)

For each fix:
```
[P0] Short title
Where: component / selector / screen area
Problem: what is wrong
Fix: exact change (code or values)
Why: one line on the principle behind it
```

## Quick wins
Up to 3 changes that take < 10 minutes and give the biggest visible improvement.
