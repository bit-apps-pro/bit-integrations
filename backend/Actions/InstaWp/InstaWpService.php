<?php

namespace BitApps\Integrations\Actions\InstaWp;

use BitApps\Integrations\Config;
use BitApps\Integrations\Core\Http\ApiClient;
use BitApps\Integrations\Core\Util\Common;
use BitApps\Integrations\Core\Util\Hooks;
use BitApps\Integrations\Log\LogHandler;

class InstaWpService
{
    private const SETTING_KEYS = [
        'auto_sync',
        'auto_sync_frequency',
        'command',
        'command_id',
        'command_library_id',
        'domain_type',
        'plan_id',
        'record_type',
        'site_type',
        'snapshot_id',
        'snapshot_slug',
        'ssh_key_id',
        'status',
        'tag_ids',
        'template_slug',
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
            case 'create_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_site_from_template':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_site_from_template'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_site_from_snapshot':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_site_from_snapshot'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'clone_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_clone_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_update_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'set_site_type':
                $response = Hooks::apply(Config::withPrefix('insta_wp_set_site_type'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'change_site_plan':
                $response = Hooks::apply(Config::withPrefix('insta_wp_change_site_plan'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'install_plugins_themes':
                $response = Hooks::apply(Config::withPrefix('insta_wp_install_plugins_themes'), $default, $fieldData, $this->apiClient);

                break;

            case 'clear_site_cache':
                $response = Hooks::apply(Config::withPrefix('insta_wp_clear_site_cache'), $default, $fieldData, $this->apiClient);

                break;

            case 'delete_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_staging_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_staging_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'reset_staging_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_reset_staging_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'delete_staging_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_staging_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_backup':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_backup'), $default, $fieldData, $this->apiClient);

                break;

            case 'restore_backup':
                $response = Hooks::apply(Config::withPrefix('insta_wp_restore_backup'), $default, $fieldData, $this->apiClient);

                break;

            case 'restore_backup_to_new_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_restore_backup_to_new_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'reset_backup_settings':
                $response = Hooks::apply(Config::withPrefix('insta_wp_reset_backup_settings'), $default, $fieldData, $this->apiClient);

                break;

            case 'delete_backup':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_backup'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_ssh_key':
                $response = Hooks::apply(Config::withPrefix('insta_wp_add_ssh_key'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_ssh_key_to_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_add_ssh_key_to_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'remove_ssh_key_from_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_remove_ssh_key_from_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'set_ssh_access':
                $response = Hooks::apply(Config::withPrefix('insta_wp_set_ssh_access'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'set_sftp_access':
                $response = Hooks::apply(Config::withPrefix('insta_wp_set_sftp_access'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_ssh_key':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_ssh_key'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_snapshot':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_snapshot'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'sync_snapshot':
                $response = Hooks::apply(Config::withPrefix('insta_wp_sync_snapshot'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'set_snapshot_auto_sync':
                $response = Hooks::apply(Config::withPrefix('insta_wp_set_snapshot_auto_sync'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'convert_sandbox_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_convert_sandbox_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_snapshot':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_snapshot'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_template':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_template'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'sync_template':
                $response = Hooks::apply(Config::withPrefix('insta_wp_sync_template'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'set_template_auto_sync':
                $response = Hooks::apply(Config::withPrefix('insta_wp_set_template_auto_sync'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_template':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_template'), $default, $fieldData, $this->apiClient);

                break;

            case 'run_command':
                $response = Hooks::apply(Config::withPrefix('insta_wp_run_command'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_command':
                $response = Hooks::apply(Config::withPrefix('insta_wp_create_command'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_command':
                $response = Hooks::apply(Config::withPrefix('insta_wp_update_command'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'import_command':
                $response = Hooks::apply(Config::withPrefix('insta_wp_import_command'), $default, $this->apiClient, $settings);

                break;

            case 'delete_command':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_command'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_tag_to_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_add_tag_to_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'replace_site_tags':
                $response = Hooks::apply(Config::withPrefix('insta_wp_replace_site_tags'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'connect_domain':
                $response = Hooks::apply(Config::withPrefix('insta_wp_connect_domain'), $default, $fieldData, $this->apiClient);

                break;

            case 'link_domain_to_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_link_domain_to_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'map_domain_to_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_map_domain_to_site'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'set_primary_domain':
                $response = Hooks::apply(Config::withPrefix('insta_wp_set_primary_domain'), $default, $fieldData, $this->apiClient);

                break;

            case 'unlink_domain_from_site':
                $response = Hooks::apply(Config::withPrefix('insta_wp_unlink_domain_from_site'), $default, $fieldData, $this->apiClient);

                break;

            case 'disconnect_domain':
                $response = Hooks::apply(Config::withPrefix('insta_wp_disconnect_domain'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_dns_record':
                $response = Hooks::apply(Config::withPrefix('insta_wp_add_dns_record'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_dns_record':
                $response = Hooks::apply(Config::withPrefix('insta_wp_update_dns_record'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_dns_record':
                $response = Hooks::apply(Config::withPrefix('insta_wp_delete_dns_record'), $default, $fieldData, $this->apiClient, $settings);

                break;

            default:
                $response = ['success' => false, 'message' => __('The action is not valid. Select an InstaWP action.', 'bit-integrations'), 'code' => 400];

                break;
        }

        $responseType = isset($response['success']) && $response['success'] ? 'success' : 'error';
        LogHandler::save($this->_integrationID, ['type' => 'InstaWP', 'type_name' => $mainAction], $responseType, wp_json_encode($response));

        return $response;
    }

    protected static function generateReqDataFromFieldMap($fieldValues, $fieldMap)
    {
        $data = [];

        foreach ((array) $fieldMap as $map) {
            $triggerField = $map->formField ?? '';
            $instaWpField = $map->instaWpField ?? '';

            if ($instaWpField === '') {
                continue;
            }

            if ($triggerField === 'custom') {
                $data[$instaWpField] = Common::replaceFieldWithValue($map->customValue ?? '', $fieldValues);
            } elseif ($triggerField !== '' && isset($fieldValues[$triggerField])) {
                $data[$instaWpField] = $fieldValues[$triggerField];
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
