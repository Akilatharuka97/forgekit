# Plugins & Security

## Structure (medium/large plugin)
```
my-plugin/
├── my-plugin.php        # Header, constants, autoloader, bootstrap
├── uninstall.php        # Clean up options/tables when deleted
├── includes/            # Namespaced classes (Admin, Frontend, Rest, PostTypes)
├── assets/{css,js}
├── templates/
└── languages/
```
- Use a namespace (`MyPlugin\`) and Composer PSR-4 autoloading for larger plugins.
- Bootstrap on `plugins_loaded`; register CPTs/taxonomies on `init`.
- Flush rewrite rules only on activation (after registering CPTs), never on every load.

## REST API endpoint
```php
add_action( 'rest_api_init', function () {
	register_rest_route( 'myplugin/v1', '/items/(?P<id>\d+)', array(
		'methods'             => WP_REST_Server::EDITABLE,
		'callback'            => 'myplugin_update_item',
		'permission_callback' => function () {
			return current_user_can( 'edit_posts' );
		},
		'args'                => array(
			'id'    => array( 'validate_callback' => fn( $v ) => is_numeric( $v ) ),
			'title' => array( 'required' => true, 'sanitize_callback' => 'sanitize_text_field' ),
		),
	) );
} );
```

## AJAX (admin-ajax): prefer REST for new code
```php
add_action( 'wp_ajax_myplugin_save', function () {
	check_ajax_referer( 'myplugin_save', 'nonce' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_send_json_error( array( 'message' => __( 'Not allowed', 'my-plugin' ) ), 403 );
	}
	$value = sanitize_text_field( wp_unslash( $_POST['value'] ?? '' ) );
	update_option( 'myplugin_value', $value );
	wp_send_json_success();
} );
```

## Security quick reference
| Risk | Prevention |
|------|-----------|
| XSS | Escape late: `esc_html`, `esc_attr`, `esc_url`, `wp_kses_post` |
| CSRF | Nonces on every state-changing request |
| Privilege escalation | `current_user_can()` with the most specific capability |
| SQL injection | `$wpdb->prepare()`; never concatenate input into SQL |
| File upload | `wp_handle_upload()`, check MIME with `wp_check_filetype_and_ext()` |
| Direct access | `defined( 'ABSPATH' ) \|\| exit;` at the top of PHP files |
| Open redirect | `wp_safe_redirect()` instead of `wp_redirect()` with user input |
| Secrets | Never hardcode API keys; use `wp-config.php` constants or options with restricted access |

## Settings pages
- Use the Settings API (`register_setting` with `sanitize_callback`, `add_settings_section`, `add_settings_field`).
- Store related settings as one array option to reduce autoloaded rows; set `autoload` to false for large data.
