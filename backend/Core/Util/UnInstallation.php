<?php

namespace BitApps\Integrations\Core\Util;

use BitApps\Integrations\Config;

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Class handling plugin uninstallation.
 *
 * @since 1.0.0
 *
 * @access private
 *
 * @ignore
 */
final class UnInstallation
{
    private const TABLES = [
        'btcbi_flow',
        'btcbi_log',
        'btcbi_connections',
        // Legacy credential store (removed). Drop any leftover rows so old
        // plaintext OAuth tokens do not linger after uninstall.
        'btcbi_auth',
    ];

    /**
     * Registers functionality through WordPress hooks.
     *
     * @since 1.0.0-alpha
     */
    public function register()
    {
        // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.DynamicHooknameFound -- hook is prefixed via Config::VAR_PREFIX.
        add_action(Config::withPrefix('uninstall'), [$this, 'uninstall']);
    }

    public function uninstall()
    {
        if (!is_multisite()) {
            $this->eraseSiteData();

            return;
        }

        foreach (get_sites(['fields' => 'ids', 'number' => 0]) as $siteId) {
            switch_to_blog($siteId);
            $this->eraseSiteData();
            restore_current_blog();
        }
    }

    private function eraseSiteData()
    {
        $option = Config::getOption('app_conf', get_option('btcbi_app_conf', []));

        if (empty($option->erase_db)) {
            return;
        }

        global $wpdb;

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching

        foreach (self::TABLES as $table) {
            $wpdb->query(
                "DROP TABLE IF EXISTS `{$wpdb->prefix}{$table}`" // phpcs:ignore WordPress.DB.DirectDatabaseQuery.SchemaChange, WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name cannot be parameterized
            );
        }

        $wpdb->query(
            $wpdb->prepare(
                "DELETE FROM `{$wpdb->prefix}options` WHERE `option_name` LIKE %s",
                '%' . Config::withPrefix('webhook_') . '%'
            )
        );

        // phpcs:enable

        $options = [
            'btcbi_db_version',
            'btcbi_installed',
            'btcbi_version',
            Config::withPrefix('db_version'),
            Config::withPrefix('installed'),
            Config::withPrefix('version'),
            Config::withPrefix('selected_trigger'),
        ];

        // Pro reads the erase setting from app_conf when it is deleted after this plugin.
        if (!file_exists(WP_PLUGIN_DIR . '/bit-integrations-pro/bitwpfi.php')) {
            $options[] = 'btcbi_app_conf';
            $options[] = Config::withPrefix('app_conf');
        }

        array_map('delete_option', $options);
    }
}
