---
name: ui-ux-design
description: Design professional, distinctive, modern interfaces for web and mobile. Use when creating or restyling pages, landing pages, dashboards, components, color palettes, typography, layouts, design tokens, dark mode, or when reviewing a UI for visual quality, accessibility, and UX problems. Avoids generic "template-looking" output.
---

# UI/UX Design

Produce interfaces that look **professional, unique, and intentional**, never like a default template. Every design must work in light and dark mode, be accessible, and be built on design tokens.

## Modes

Pick the mode from the request:

| Mode | Trigger | What to do |
|------|---------|-----------|
| **Create** | "design / build / make a page, screen, component" | Follow the *Design workflow* below |
| **Review** | "review / audit / improve / what's wrong with this UI" | Run the *Quality checklist* and return a prioritized fix list (see `references/review-format.md`) |
| **Teach** | Always on, kept short | After each meaningful decision, add a one-line **Why:** so the user learns the reasoning |

## Design workflow

1. **Understand the product.** Identify the audience, the main goal of the screen, and the one action users should take. If unclear, ask at most 2 short questions; otherwise state your assumptions.
2. **Choose a direction.** Pick one style from `references/style-directions.md` (e.g. *Refined Minimal*, *Bold Vibrant*, *Editorial*, *Soft Glass*, *Neo-Brutal*). State the choice and why it fits the audience. Do not mix more than two directions.
3. **Define tokens first.** Start from `assets/design-tokens.css` (or the Tailwind version in `assets/tailwind-tokens.js`). Define color, type scale, spacing, radius, shadow, and motion tokens for **both light and dark** before writing any component.
4. **Lay out the hierarchy.** One clear focal point per screen. Use the spacing scale strictly (no magic numbers). Group related items and separate groups with whitespace before reaching for borders.
5. **Add a signature detail.** Give the design one memorable element so it feels unique: a distinctive type pairing, an unexpected accent color, a custom illustration/shape, a subtle gradient mesh, or a purposeful micro-interaction. One or two, not ten.
6. **Build all states.** Default, hover, focus-visible, active, disabled, loading, empty, error, success.
7. **Check it.** Run the quality checklist below before presenting.

## Quality checklist

**Visual**
- [ ] Clear focal point and visual hierarchy (size → weight → color → position)
- [ ] Type scale has at most ~6 sizes; body text 16px+ on web; line-height 1.4–1.7 for body
- [ ] Max 2 font families; line length 45–80 characters
- [ ] Consistent spacing from the scale (4/8-based); consistent radius and shadow levels
- [ ] Palette: 1 primary, 1 accent, neutrals, semantic (success/warning/danger/info)
- [ ] No pure `#000` on pure `#fff` for large areas; dark mode uses deep grays, not black
- [ ] Unique signature detail present; does not look like a stock template

**Accessibility (WCAG 2.2 AA)**
- [ ] Text contrast ≥ 4.5:1 (≥ 3:1 for large text and UI controls), in **both** themes
- [ ] Visible `:focus-visible` styles on every interactive element
- [ ] Touch targets ≥ 44×44px (mobile) / 24×24px minimum (web)
- [ ] Color is never the only signal (add icons/text for errors, status)
- [ ] Respects `prefers-reduced-motion` and `prefers-color-scheme`
- [ ] Semantic HTML / proper labels, alt text, logical heading order

**UX**
- [ ] Primary action is obvious; destructive actions need confirmation or undo
- [ ] Forms: labels above inputs, inline validation, helpful error messages
- [ ] Empty, loading (skeletons), and error states designed
- [ ] Responsive from 320px to wide desktop; no horizontal scroll
- [ ] Motion is 150–300ms, eased, and purposeful

## References

- `references/style-directions.md`: style directions with palettes, fonts, and when to use them
- `references/review-format.md`: how to present a UI review
- `assets/design-tokens.css`: light/dark CSS variable token starter
- `assets/tailwind-tokens.js`: same tokens as a Tailwind theme extension
