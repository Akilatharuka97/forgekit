---
name: wordpress-dev
description: Build and review secure, modern WordPress code including block themes (theme.json / Full Site Editing), classic PHP themes, custom plugins, Gutenberg blocks, ACF (Advanced Custom Fields) fields and blocks, WooCommerce customizations, page builders (Elementor and similar), hooks, REST API endpoints, and custom post types. Use for any WordPress development, debugging, or code review task.
---

# WordPress Development

Write WordPress code that follows **WordPress Coding Standards**, is **secure by default**, and plays well with core, other plugins, and caching.

## Modes

| Mode | Trigger | What to do |
|------|---------|-----------|
| **Build** | "create a theme / plugin / block / CPT / endpoint / ACF field" | Identify the project type, then follow the matching reference |
| **Review** | "review / audit / is this secure / why is this slow" | Run the *Checklist*, return fixes ranked P0/P1/P2 with code |
| **Scaffold** | "start a new plugin / theme / block" | Use templates in `assets/` |
| **Teach** | Always on, kept short | One-line **Why:** for each WordPress-specific decision (hooks, escaping, etc.) |

## First: identify the project type

| Type | Signs | Reference |
|------|------|-----------|
| Block theme (FSE) | `theme.json`, `templates/*.html`, `parts/` | `references/themes.md` |
| Classic theme | `functions.php`, `header.php`, PHP templates | `references/themes.md` |
| Plugin | Main file with `Plugin Name:` header | `references/plugins-security.md` |
| Gutenberg block | `block.json`, `@wordpress/scripts` | `references/blocks-acf.md` |
| ACF fields / ACF blocks | `acf-json/`, `acf_register_block_type`, `block.json` with `acf` key | `references/blocks-acf.md` |
| WooCommerce / page builder | `woocommerce` hooks, Elementor widgets | `references/woocommerce-builders.md` |

Always check the WordPress and PHP versions in use and prefer modern APIs that version supports.

## Golden rules

1. **Never edit core, parent themes, or third-party plugins.** Use child themes, hooks, filters, and custom plugins.
2. **Prefix everything** (functions, classes, options, hooks, handles) or use a PHP namespace.
3. **Sanitize input, validate it, escape output, and check intent and permission:**
   - Input: `sanitize_text_field()`, `absint()`, `sanitize_email()`, `wp_kses_post()`
   - Output: `esc_html()`, `esc_attr()`, `esc_url()`, `wp_kses()`, escape late, right at output
   - Intent: nonces (`wp_nonce_field` / `check_admin_referer` / `wp_verify_nonce`)
   - Permission: `current_user_can()` on every privileged action and REST route (`permission_callback`)
4. **Database:** use `$wpdb->prepare()` for every query with variables; prefer `WP_Query` / core APIs.
5. **Assets:** enqueue with `wp_enqueue_script/style` and versions; load only where needed.
6. **Translations:** wrap user-facing strings in `__()`, `esc_html__()`, etc., with a text domain.
7. **Performance:** avoid queries in loops, use transients/object cache for expensive work, and avoid `posts_per_page => -1` on large sites.

## Checklist

- [ ] No direct file access: `defined( 'ABSPATH' ) || exit;`
- [ ] All input sanitized, all output escaped (late)
- [ ] Nonces + capability checks on forms, AJAX, admin actions
- [ ] REST routes have a real `permission_callback` (not `__return_true` for writes)
- [ ] SQL uses `$wpdb->prepare()`
- [ ] Everything prefixed / namespaced
- [ ] Scripts/styles enqueued, not hardcoded; dependencies declared
- [ ] Strings translatable with the correct text domain
- [ ] Activation/deactivation/uninstall handled (`register_activation_hook`, `uninstall.php`)
- [ ] Works with the block editor and in both light/dark admin color schemes where relevant
- [ ] Theme: `theme.json` drives colors, typography, spacing (design tokens)
- [ ] Accessible front end (see `ui-ux-design` skill)

## References
- `references/themes.md`: block and classic theme structure, theme.json tokens
- `references/plugins-security.md`: plugin architecture, REST API, AJAX, security
- `references/blocks-acf.md`: Gutenberg blocks and ACF fields/blocks
- `references/woocommerce-builders.md`: WooCommerce hooks and page-builder widgets
- `assets/plugin-boilerplate.php`: secure plugin starter
- `assets/theme.json`: block theme token starter (light palette + dark style variation guidance)
