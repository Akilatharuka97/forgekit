# WordPress Themes

## Block theme (Full Site Editing): preferred for new themes
```
my-theme/
├── style.css            # Theme header only (+ minimal CSS)
├── theme.json           # Design tokens: colors, fonts, spacing, layout
├── functions.php        # Enqueue, supports, block styles, patterns registration
├── templates/           # index.html, single.html, page.html, archive.html, 404.html
├── parts/               # header.html, footer.html
├── patterns/            # PHP pattern files with header comments
└── styles/              # Style variations, e.g. dark.json
```

### theme.json tips
- Define the palette, font families, font sizes (fluid), and spacing scale under `settings`.
- Apply them in `styles`; reference tokens with `var:preset|color|primary`.
- Set `settings.color.custom: false` and `settings.typography.customFontSize: false` to keep editors on-brand.
- Use `settings.layout.contentSize` / `wideSize` for consistent widths.
- Provide a dark **style variation** in `styles/dark.json`, or use a toggle that switches a class driving CSS variables.
- Self-host fonts via `fontFace` in theme.json (better privacy and performance than remote font CDNs).

## Classic theme
```
my-theme/
├── style.css
├── functions.php
├── index.php, header.php, footer.php, single.php, page.php, archive.php, 404.php
├── template-parts/
├── inc/                 # Split functions: setup.php, enqueue.php, customizer.php
└── assets/{css,js,images}
```
- Register support: `add_theme_support( 'title-tag' | 'post-thumbnails' | 'html5' | 'editor-styles' | 'wp-block-styles' )`.
- Use the template hierarchy and `get_template_part()` instead of giant files.
- Always call `wp_head()`, `wp_body_open()`, and `wp_footer()`.

## Child themes
- `style.css` with `Template: parent-folder-name`.
- Enqueue the parent stylesheet in `functions.php` if the parent doesn't do it.
- Override templates by copying them into the child with the same path.

## Theme review checklist
- [ ] Escaped output in every template (`esc_html( get_the_title() )` where raw strings are echoed; core template tags like `the_title()` already escape)
- [ ] No plugin territory functionality (CPTs, shortcodes belong in plugins)
- [ ] Accessible: skip link, landmarks, focus styles, menu keyboard support
- [ ] Responsive images via `the_post_thumbnail()` / `wp_get_attachment_image()`
- [ ] No hardcoded URLs; use `home_url()`, `get_template_directory_uri()`
