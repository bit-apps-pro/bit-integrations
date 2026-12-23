<?php

namespace BitApps\Integrations\Actions\VikRentCar;

class VikRentCarHelper
{
    public static function isExists()
    {
        if (!self::isPluginActive()) {
            wp_send_json_error(__('VikRentCar is not active. Install and activate VikRentCar.', 'bit-integrations'), 400);
        }
    }

    public function refreshCars()
    {
        self::isExists();

        wp_send_json_success(['cars' => self::getOptions('cars', 'name', 'name')], 200);
    }

    public function refreshLocations()
    {
        self::isExists();

        wp_send_json_success(['locations' => self::getOptions('places', 'name', 'ordering')], 200);
    }

    public function refreshCountries()
    {
        global $wpdb;

        self::isExists();

        $countriesTable = $wpdb->prefix . 'vikrentcar_countries';

        // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching, PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table name from $wpdb->prefix (no input)
        $countries = (array) $wpdb->get_results("SELECT country_3_code, country_name FROM {$countriesTable} ORDER BY country_name");

        wp_send_json_success(
            [
                'countries' => array_map(
                    static function ($country) {
                        return (object) ['value' => $country->country_3_code, 'label' => $country->country_name];
                    },
                    $countries
                ),
            ],
            200
        );
    }

    public static function isPluginActive()
    {
        return \defined('VIKRENTCAR_SOFTWARE_VERSION');
    }

    private static function getOptions($table, $labelColumn, $orderColumn)
    {
        global $wpdb;

        $tableName = $wpdb->prefix . 'vikrentcar_' . $table;

        // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching, PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table and column names are fixed strings passed by this class, never input
        $rows = (array) $wpdb->get_results("SELECT id, {$labelColumn} AS label FROM {$tableName} ORDER BY {$orderColumn}");

        return array_map(
            static function ($row) {
                return (object) ['value' => (string) $row->id, 'label' => $row->label];
            },
            $rows
        );
    }
}
