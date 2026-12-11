<?php
/**
 * 1820 Productions Static Theme functions.
 *
 * This theme keeps the original static Webflow markup in page templates
 * for maximum visual parity. CSS/JS files are referenced inside templates
 * with get_template_directory_uri().
 */

if (!defined('ABSPATH')) {
    exit;
}

function eighteen20_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script'));
}
add_action('after_setup_theme', 'eighteen20_theme_setup');

function eighteen20_disable_admin_bar_for_frontend() {
    if (!is_admin()) {
        show_admin_bar(false);
    }
}
add_action('after_setup_theme', 'eighteen20_disable_admin_bar_for_frontend');

/**
 * Helper for static page links.
 */
function eighteen20_page_url($slug = '') {
    return esc_url(home_url('/' . trim($slug, '/') . '/'));
}
