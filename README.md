# ForgeKit

**A pack of Claude skills for full-stack development and modern UI/UX design.**

ForgeKit teaches Claude to build and review your work the way a senior developer and product designer would: with checklists, clear explanations, prioritized reviews, and ready-made templates.

| Skill | What it helps with |
|-------|--------------------|
| [`ui-ux-design`](skills/ui-ux-design/SKILL.md) | Professional, unique, modern UI. Style directions, design tokens, dark mode, accessibility, UI reviews |
| [`frontend-dev`](skills/frontend-dev/SKILL.md) | React, Next.js (App Router), TypeScript, Tailwind. Structure, performance, accessibility |
| [`wordpress-dev`](skills/wordpress-dev/SKILL.md) | Block and classic themes, plugins, Gutenberg blocks, ACF, WooCommerce, page builders, WP security |
| [`backend-api`](skills/backend-api/SKILL.md) | Node (Express/NestJS) and Python (FastAPI/Django) APIs, databases, auth, API security |
| [`mobile-dev`](skills/mobile-dev/SKILL.md) | React Native / Expo, Flutter, SwiftUI, Kotlin / Jetpack Compose |
| [`code-review`](skills/code-review/SKILL.md) | Bug, security, and performance reviews with P0/P1/P2 fix lists |

Every skill works in four modes:

- **Build:** follows a step-by-step workflow and a quality checklist
- **Review:** audits existing work and returns fixes ranked by priority
- **Scaffold:** starts from templates in the skill's `assets/` folder
- **Teach:** adds a short *Why* to its decisions, so you learn as you go

---

## What is a Claude skill?

A skill is a folder with a `SKILL.md` file (plus optional reference docs and templates) that teaches Claude how to do a specific kind of task. Claude only reads each skill's short description at first. When your request matches, it loads the full instructions automatically. You don't need to call it by name.

---

## Installation

### Option 1: Install all skills for every project (personal)

```bash
git clone https://github.com/Akilatharuka97/forgekit.git
mkdir -p ~/.claude/skills
cp -R forgekit/skills/* ~/.claude/skills/
```

### Option 2: Install for a single project (shared with your team)

From the root of your project:

```bash
git clone https://github.com/Akilatharuka97/forgekit.git /tmp/forgekit
mkdir -p .claude/skills
cp -R /tmp/forgekit/skills/* .claude/skills/
```

Commit the `.claude/skills` folder so everyone on the project gets the skills.

### Option 3: Pick only what you need

Copy just the folders you want, for example:

```bash
cp -R forgekit/skills/wordpress-dev ~/.claude/skills/
```

### Updating

```bash
cd forgekit && git pull
cp -R skills/* ~/.claude/skills/
```

### Claude.ai / Claude desktop app

Zip a single skill folder (for example `ui-ux-design/`) and upload it in **Settings → Capabilities → Skills**.

---

## Usage examples

You don't need special commands. Just ask naturally:

- "Design a modern landing page for a coffee subscription app with dark mode" → `ui-ux-design` + `frontend-dev`
- "Create a WordPress plugin that adds a testimonials post type with ACF fields" → `wordpress-dev`
- "Build a FastAPI endpoint for user orders with pagination" → `backend-api`
- "Review this React component for performance and accessibility" → `code-review` + `frontend-dev`
- "Audit my Flutter app before release" → `mobile-dev` + `code-review`

---

## Repository structure

```
forgekit/
├── skills/
│   ├── ui-ux-design/
│   │   ├── SKILL.md
│   │   ├── references/   # style directions, review format
│   │   └── assets/       # design tokens (CSS + Tailwind)
│   ├── frontend-dev/
│   ├── wordpress-dev/
│   ├── backend-api/
│   ├── mobile-dev/
│   └── code-review/
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## Contributing

Ideas, fixes, and new skills are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Free to use, modify, and share.
