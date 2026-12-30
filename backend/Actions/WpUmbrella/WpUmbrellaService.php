<?php

namespace BitApps\Integrations\Actions\WpUmbrella;

use BitApps\Integrations\Config;
use BitApps\Integrations\Core\Http\ApiClient;
use BitApps\Integrations\Core\Util\Common;
use BitApps\Integrations\Core\Util\Hooks;
use BitApps\Integrations\Log\LogHandler;

class WpUmbrellaService
{
    private const SETTING_KEYS = [
        'project_id',
        'project_ids',
        'cleanup_items',
        'plugin_keys',
        'theme_keys',
        'estimated_time_unit',
        'frequency',
        'week_day',
        'specific_day',
        'quarter',
    ];

    private $_integrationID;

    private $_integrationDetails;

    private $apiClient;

    public function __construct($integrationDetails, $integId, ApiClient $apiClient)
    {
        $this->_integrationDetails = $integrationDetails;
        $this->_integrationID = $integId;
        $this->apiClient = $apiClient;
    }

    public function execute($fieldValues, $fieldMap)
    {
        $fieldData = static::generateReqDataFromFieldMap($fieldValues, $fieldMap);
        $mainAction = $this->_integrationDetails->mainAction ?? '';
        $settings = $this->settings();
        $default = [
            'success' => false,
            // translators: %s is the plugin name.
            'message' => wp_sprintf(__('%s plugin is not installed or activate', 'bit-integrations'), 'Bit Integrations Pro'),
            'code'    => 400,
        ];

        switch ($mainAction) {
            case 'optimize_project_database':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_optimize_project_database'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_project_plugins':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_update_project_plugins'), $default, $this->apiClient, $settings);

                break;

            case 'update_project_themes':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_update_project_themes'), $default, $this->apiClient, $settings);

                break;

            case 'generate_report':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_generate_report'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_custom_work':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_create_custom_work'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_custom_work':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_update_custom_work'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_custom_work':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_delete_custom_work'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'ignore_broken_link':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_ignore_broken_link'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_label':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_create_label'), $default, $fieldData, $this->apiClient);

                break;

            case 'update_label':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_update_label'), $default, $fieldData, $this->apiClient);

                break;

            case 'delete_label':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_delete_label'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_customer':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_create_customer'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_customer':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_update_customer'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_customer':
                $response = Hooks::apply(Config::withPrefix('wp_umbrella_delete_customer'), $default, $fieldData, $this->apiClient);

                break;

            default:
                $response = ['success' => false, 'message' => __('The action is not valid. Select a WP Umbrella action.', 'bit-integrations'), 'code' => 400];

                break;
        }

        $responseType = isset($response['success']) && $response['success'] ? 'success' : 'error';
        LogHandler::save($this->_integrationID, ['type' => 'WP Umbrella', 'type_name' => $mainAction], $responseType, wp_json_encode($response));

        return $response;
    }

    protected static function generateReqDataFromFieldMap($fieldValues, $fieldMap)
    {
        $data = [];

        foreach ((array) $fieldMap as $map) {
            $triggerField = $map->formField ?? '';
            $wpUmbrellaField = $map->wpUmbrellaField ?? '';

            if ($wpUmbrellaField === '') {
                continue;
            }

            if ($triggerField === 'custom') {
                $data[$wpUmbrellaField] = Common::replaceFieldWithValue($map->customValue ?? '', $fieldValues);
            } elseif ($triggerField !== '' && isset($fieldValues[$triggerField])) {
                $data[$wpUmbrellaField] = $fieldValues[$triggerField];
            }
        }

        return $data;
    }

    private function settings()
    {
        $details = $this->_integrationDetails;
        $settings = [];

        foreach (self::SETTING_KEYS as $key) {
            if (isset($details->{$key}) && $details->{$key} !== '' && $details->{$key} !== []) {
                $settings[$key] = $details->{$key};
            }
        }

        foreach ((array) ($details->utilities ?? []) as $key => $value) {
            if ($value !== '' && $value !== null && $value !== []) {
                $settings[preg_replace('/^selected_/', '', (string) $key)] = $value;
            }
        }

        return $settings;
    }
}
