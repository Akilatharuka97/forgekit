# WooCommerce & Page Builders

## WooCommerce
- **Customize with hooks, not template copies**, when possible. Copy templates to `yourtheme/woocommerce/` only when needed, and track template version updates.
- Use CRUD objects, not post meta directly (required for HPOS, High-Performance Order Storage):
  ```php
  $order = wc_get_order( $order_id );
  $order->update_meta_data( '_myplugin_note', sanitize_text_field( $note ) );
  $order->save();
  ```
- Declare HPOS compatibility in plugins:
  ```php
  add_action( 'before_woocommerce_init', function () {
  	if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
  		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
  	}
  } );
  ```
- Check the **Cart & Checkout blocks**: classic checkout hooks (`woocommerce_after_order_notes`) don't run in block checkout. Use the Store API / Checkout block extensibility (`woocommerce_store_api_register_endpoint_data`, Additional Checkout Fields API).
- Format prices with `wc_price()`; never do money math with floats for display.
- Common hooks: `woocommerce_before_add_to_cart_button`, `woocommerce_product_options_general_product_data`, `woocommerce_process_product_meta`, `woocommerce_checkout_create_order`.

### WooCommerce checklist
- [ ] Works with both classic and block checkout (or clearly documents which)
- [ ] HPOS compatible
- [ ] Prices, taxes, and currency use Woo functions
- [ ] Nonces and capability checks on admin product/order actions

## Page builders (Elementor and similar)
- Build **custom widgets** in a plugin rather than pasting HTML/JS into builder fields.
- Elementor widget: extend `\Elementor\Widget_Base`, implement `get_name`, `get_title`, `register_controls`, and `render`; register on `elementor/widgets/register`.
- Escape all control values in `render()`; use `$this->get_settings_for_display()`.
- Map builder colors/typography to global design tokens (Site Settings → Global Colors/Fonts) so the site stays consistent.
- Builder content is stored as serialized/JSON post meta, so **never search-replace it with raw SQL**. Use WP-CLI `search-replace` (handles serialization) or the builder's own tools.
- Performance: limit nested sections/containers, use Flexbox Containers, disable unused widgets and assets, and regenerate CSS after changes.
