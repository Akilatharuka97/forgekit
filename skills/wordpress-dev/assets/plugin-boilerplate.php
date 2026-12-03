<?php
/**
 * Plugin Name:       My Plugin
 * Description:       Short description of what the plugin does.
 * Version:           1.0.0
 * Requires at least: 6.4
 * Requires PHP:      8.1
 * Author:            Your Name
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       my-plugin
 * Domain Path:       /languages
 *
 * ForgeKit secure plugin starter. Rename "my-plugin" / "MyPlugin" / "MYPLUGIN" everywhere.
 */

namespace MyPlugin;

defined( 'ABSPATH' ) || exit;

const VERSION = '1.0.0';
define( 'MYPLUGIN_FILE', __FILE__ );
define( 'MYPLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'MYPLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * Bootstrap.
 */
function init(): void {
	add_action( 'init', __NAMESPACE__ . '\\register_post_types' );
	add_action( 'wp_enqueue_scripts', __NAMESPACE__ . '\\enqueue_assets' );
	add_action( 'admin_menu', __NAMESPACE__ . '\\register_admin_page' );
	add_action( 'admin_post_myplugin_save', __NAMESPACE__ . '\\handle_save' );
}
add_action( 'plugins_loaded', __NAMESPACE__ . '\\init' );

/**
 * Custom post type example.
 */
function register_post_types(): void {
	register_post_type(
		'myplugin_item',
		array(
			'labels'       => array(
				'name'          => __( 'Items', 'my-plugin' ),
				'singular_name' => __( 'Item', 'my-plugin' ),
			),
			'public'       => true,
			'show_in_rest' => true, // Enables the block editor + REST API.
			'supports'     => array( 'title', 'editor', 'thumbnail' ),
			'has_archive'  => true,
			'rewrite'      => array( 'slug' => 'items' ),
		)
	);
}

/**
 * Load assets only where needed.
 */
function enqueue_assets(): void {
	if ( ! is_singular( 'myplugin_item' ) ) {
		return;
	}
	wp_enqueue_style( 'myplugin', MYPLUGIN_URL . 'assets/css/frontend.css', array(), VERSION );
	wp_enqueue_script( 'myplugin', MYPLUGIN_URL . 'assets/js/frontend.js', array(), VERSION, array( 'strategy' => 'defer' ) );
}

/**
 * Admin page with a secure form.
 */
function register_admin_page(): void {
	add_options_page(
		__( 'My Plugin', 'my-plugin' ),
		__( 'My Plugin', 'my-plugin' ),
		'manage_options',
		'my-plugin',
		__NAMESPACE__ . '\\render_admin_page'
	);
}

function render_admin_page(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$value = get_option( 'myplugin_message', '' );
	?>
	<div class="wrap">
		<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<?php wp_nonce_field( 'myplugin_save', 'myplugin_nonce' ); ?>
			<input type="hidden" name="action" value="myplugin_save">
			<label for="myplugin_message"><?php esc_html_e( 'Message', 'my-plugin' ); ?></label>
			<input type="text" id="myplugin_message" name="myplugin_message" class="regular-text" value="<?php echo esc_attr( $value ); ?>">
			<?php submit_button(); ?>
		</form>
	</div>
	<?php
}

function handle_save(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You are not allowed to do this.', 'my-plugin' ), 403 );
	}
	check_admin_referer( 'myplugin_save', 'myplugin_nonce' );

	$message = isset( $_POST['myplugin_message'] )
		? sanitize_text_field( wp_unslash( $_POST['myplugin_message'] ) )
		: '';
	update_option( 'myplugin_message', $message, false );

	wp_safe_redirect( add_query_arg( 'updated', '1', admin_url( 'options-general.php?page=my-plugin' ) ) );
	exit;
}

/**
 * Activation: register CPTs then flush rewrites once.
 */
register_activation_hook(
	__FILE__,
	function () {
		register_post_types();
		flush_rewrite_rules();
	}
);

register_deactivation_hook( __FILE__, 'flush_rewrite_rules' );
