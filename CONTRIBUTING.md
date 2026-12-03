# Contributing to ForgeKit

Thanks for helping make ForgeKit better! Contributions of all sizes are welcome: typo fixes, better checklists, new templates, or entirely new skills.

## Ways to contribute

- **Report a problem:** open an issue describing what Claude did, what you expected, and the prompt you used (remove any private code or data).
- **Improve a skill:** sharpen a checklist item, fix outdated advice, or add a reference/template.
- **Add a new skill:** open an issue first to discuss scope so it doesn't overlap an existing skill.

## Skill guidelines

Each skill lives in `skills/<skill-name>/`:

```
skills/<skill-name>/
├── SKILL.md        # Required
├── references/     # Optional: deeper docs loaded only when needed
└── assets/         # Optional: templates and starter files
```

`SKILL.md` must start with frontmatter:

```markdown
---
name: skill-name            # lowercase, hyphens, matches the folder name
description: What it does AND when to use it. Include trigger words people actually type.
---
```

**Writing rules**
1. **Keep `SKILL.md` focused**, ideally under ~200 lines. Move detail into `references/`.
2. **Follow the shared structure:** Modes (Build / Review / Scaffold / Teach) → Workflow → Checklist → References.
3. **Be specific and actionable.** Checklists should be things Claude can verify, not vague advice.
4. **Use current, stable APIs** and note version requirements when they matter.
5. **Templates must be secure by default** (validated input, escaped output, no hardcoded secrets).
6. **No personal or private data:** no real names, emails, API keys, local file paths, or client code.

## Pull request process

1. Fork the repo and create a branch: `git checkout -b improve-wordpress-acf`.
2. Make your change and test it: install the skill locally and try a few prompts that should (and shouldn't) trigger it.
3. Describe in the PR what changed, why, and an example prompt you tested with.
4. Keep PRs small and focused on one skill or topic where possible.

## Code of conduct

Be respectful, constructive, and welcoming. Critique ideas, not people.
