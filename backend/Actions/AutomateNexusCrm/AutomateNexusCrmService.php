<?php

namespace BitApps\Integrations\Actions\AutomateNexusCrm;

use BitApps\Integrations\Config;
use BitApps\Integrations\Core\Http\ApiClient;
use BitApps\Integrations\Core\Util\Common;
use BitApps\Integrations\Core\Util\Hooks;
use BitApps\Integrations\Log\LogHandler;

class AutomateNexusCrmService
{
    private const CUSTOM_FIELD_PREFIX = 'custom_fields.';

    private const SETTING_KEYS = [
        'add_tags',
        'applies_to',
        'assigned_to',
        'assignee_id',
        'assignee_ids',
        'contact_owner_id',
        'entity_type',
        'kind',
        'list_id',
        'owner_id',
        'pipeline_id',
        'project_id',
        'remove_tags',
        'stage',
        'tags',
        'target_type',
        'workspace_id',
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
            case 'create_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_contact'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_or_update_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_or_update_contact'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_contact'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_contact'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_contact_to_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_contact_to_company'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_contact_company_role':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_contact_company_role'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'remove_contact_from_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_remove_contact_from_company'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_customer':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_customer'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_customer':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_customer'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_customer':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_customer'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_customer_to_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_customer_to_company'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_customer_company_role':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_customer_company_role'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'remove_customer_from_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_remove_customer_from_company'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_billing_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_billing_contact'), $default, $fieldData, $this->apiClient);

                break;

            case 'update_billing_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_billing_contact'), $default, $fieldData, $this->apiClient);

                break;

            case 'remove_billing_contact':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_remove_billing_contact'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_company'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_or_update_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_or_update_company'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_company'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_company':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_company'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_deal':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_deal'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_or_update_deal':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_or_update_deal'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_deal':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_deal'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_deal':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_deal'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_note':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_note'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_note':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_note'), $default, $fieldData, $this->apiClient);

                break;

            case 'delete_note':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_note'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_tag':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_tag'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_tag':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_tag'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_tag':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_tag'), $default, $fieldData, $this->apiClient);

                break;

            case 'update_record_tags':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_record_tags'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'create_task':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_task'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_task':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_task'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_task':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_task'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_task_comment':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_task_comment'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_task_comment':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_task_comment'), $default, $fieldData, $this->apiClient);

                break;

            case 'link_tasks':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_link_tasks'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'remove_task_link':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_remove_task_link'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_checklist':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_checklist'), $default, $fieldData, $this->apiClient);

                break;

            case 'update_checklist':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_checklist'), $default, $fieldData, $this->apiClient);

                break;

            case 'delete_checklist':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_checklist'), $default, $fieldData, $this->apiClient);

                break;

            case 'add_checklist_item':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_checklist_item'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_checklist_item':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_checklist_item'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'delete_checklist_item':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_delete_checklist_item'), $default, $fieldData, $this->apiClient);

                break;

            case 'convert_checklist_item':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_convert_checklist_item'), $default, $fieldData, $this->apiClient);

                break;

            case 'create_ticket':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_create_ticket'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'update_ticket':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_update_ticket'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'add_ticket_comment':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_ticket_comment'), $default, $fieldData, $this->apiClient, $settings);

                break;

            case 'add_ticket_attachment':
                $response = Hooks::apply(Config::withPrefix('automate_nexus_crm_add_ticket_attachment'), $default, $fieldData, $this->apiClient);

                break;

            default:
                $response = ['success' => false, 'message' => __('The action is not valid. Select an AutomateNexus CRM action.', 'bit-integrations'), 'code' => 400];

                break;
        }

        $responseType = isset($response['success']) && $response['success'] ? 'success' : 'error';
        LogHandler::save($this->_integrationID, ['type' => 'AutomateNexusCrm', 'type_name' => $mainAction], $responseType, wp_json_encode($response));

        return $response;
    }

    protected static function generateReqDataFromFieldMap($fieldValues, $fieldMap)
    {
        $data = [];

        foreach ((array) $fieldMap as $map) {
            $triggerField = $map->formField ?? '';
            $automateNexusCrmField = $map->automateNexusCrmField ?? '';

            if ($triggerField === 'custom') {
                $value = Common::replaceFieldWithValue($map->customValue ?? '', $fieldValues);
            } elseif ($triggerField !== '' && isset($fieldValues[$triggerField])) {
                $value = $fieldValues[$triggerField];
            } else {
                continue;
            }

            if (strpos($automateNexusCrmField, self::CUSTOM_FIELD_PREFIX) === 0) {
                $data['custom_fields'][substr($automateNexusCrmField, \strlen(self::CUSTOM_FIELD_PREFIX))] = $value;

                continue;
            }

            if ($automateNexusCrmField !== '') {
                $data[$automateNexusCrmField] = $value;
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
