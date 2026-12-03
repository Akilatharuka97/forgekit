# Gutenberg Blocks & ACF

## Native block (React) with @wordpress/scripts
```bash
npx @wordpress/create-block@latest my-block --namespace myplugin
```
- Metadata lives in `block.json` (apiVersion 3); register with `register_block_type( __DIR__ . '/build/my-block' )`.
- Use `useBlockProps()` in both edit and save.
- **Static block:** `save()` returns markup. Changing it later requires `deprecated` entries.
- **Dynamic block:** `save: () => null` + `render` (render.php) in block.json. Prefer this for content that changes (latest posts, prices).
- Use `supports` (color, spacing, typography) so blocks inherit theme.json tokens instead of custom controls.
- Use `InspectorControls` for settings and `RichText` for editable text.
- Escape output in render.php: `get_block_wrapper_attributes()` + `esc_html()`.

## ACF (Advanced Custom Fields)
### Fields
- Keep field groups in version control with **Local JSON**: create an `acf-json/` folder in the theme/plugin; ACF saves and loads groups there automatically.
- Name fields with a prefix (`hero_title`, not `title`).
- Retrieve safely:
  ```php
  $title = get_field( 'hero_title' );
  if ( $title ) {
  	echo '<h2>' . esc_html( $title ) . '</h2>';
  }
  ```
- For images, return the ID and render with `wp_get_attachment_image( $id, 'large' )` for responsive `srcset`.
- `the_field()` echoes unescaped values in older versions; prefer `get_field()` + escaping.
- Repeaters/flexible content: check with `have_rows()` and loop with `the_row()`; avoid nested queries per row.
- Options pages: `acf_add_options_page()` (ACF PRO) for global settings.

### ACF Blocks (ACF PRO 6+)
```json
{
  "name": "myplugin/testimonial",
  "title": "Testimonial",
  "category": "widgets",
  "icon": "format-quote",
  "acf": { "mode": "preview", "renderTemplate": "render.php" },
  "supports": { "align": true, "color": { "background": true, "text": true }, "spacing": { "padding": true } }
}
```
- Register with `register_block_type( __DIR__ . '/blocks/testimonial' )`.
- In `render.php` use `$block`, `$is_preview`, and `get_block_wrapper_attributes()`.
- Provide a helpful empty-state preview when fields are empty in the editor.
- Use `<InnerBlocks />` in templates for flexible nested content.

## When to choose which
| Need | Choose |
|------|-------|
| Simple content block for editors, PHP-only team | ACF Block |
| Highly interactive editor UI, reusable across sites | Native React block |
| Structured post data (price, date, specs) | ACF fields or `register_post_meta` |
| Site-wide settings | ACF options page or Settings API |
