<?php

namespace BitApps\Integrations\Actions\CodeSnippets;

use BitApps\Integrations\Config;
use BitApps\Integrations\Core\Util\Common;
use BitApps\Integrations\Core\Util\Hooks;
use BitApps\Integrations\Log\LogHandler;

class RecordApiHelper
{
    private $_integrationID;

    private $_integrationDetails;

    public function __construct($integrationDetails, $integId)
    {
        $this->_integrationDetails = $integrationDetails;
        $this->_integrationID = $integId;
    }

    public function execute($fieldValues, $fieldMap)
    {
        $mainAction = $this->_integrationDetails->mainAction ?? '';
        $pluginError = CodeSnippetsController::getPluginError();

        if ($pluginError !== '') {
            $response = ['success' => false, 'message' => $pluginError];
            LogHandler::save($this->_integrationID, ['type' => 'snippet', 'type_name' => $mainAction], 'error', $response);

            return $response;
        }

        $fieldData = static::generateReqDataFromFieldMap($fieldMap, $fieldValues);

        $defaultResponse = [
            'success' => false,
            // translators: %s: Plugin name
            'message' => wp_sprintf(__('%s plugin is not installed or activated', 'bit-integrations'), 'Bit Integrations Pro')
        ];

        $type = 'snippet';

        switch ($mainAction) {
            case 'create_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_create_snippet'), $defaultResponse, $fieldData, $this->_integrationDetails);

                break;

            case 'update_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_update_snippet'), $defaultResponse, $fieldData, $this->_integrationDetails);

                break;

            case 'duplicate_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_duplicate_snippet'), $defaultResponse, $fieldData);

                break;

            case 'activate_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_activate_snippet'), $defaultResponse, $fieldData);

                break;

            case 'deactivate_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_deactivate_snippet'), $defaultResponse, $fieldData);

                break;

            case 'lock_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_lock_snippet'), $defaultResponse, $fieldData);

                break;

            case 'unlock_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_unlock_snippet'), $defaultResponse, $fieldData);

                break;

            case 'trash_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_trash_snippet'), $defaultResponse, $fieldData);

                break;

            case 'restore_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_restore_snippet'), $defaultResponse, $fieldData);

                break;

            case 'delete_snippet':
                $response = Hooks::apply(Config::withPrefix('code_snippets_delete_snippet'), $defaultResponse, $fieldData);

                break;

            case 'add_tags':
                $type = 'tag';
                $response = Hooks::apply(Config::withPrefix('code_snippets_add_tags'), $defaultResponse, $fieldData);

                break;

            case 'remove_tags':
                $type = 'tag';
                $response = Hooks::apply(Config::withPrefix('code_snippets_remove_tags'), $defaultResponse, $fieldData);

                break;

            default:
                $response = [
                    'success' => false,
                    'message' => __('The action is not valid. Select an action in the integration settings.', 'bit-integrations')
                ];

                break;
        }

        $responseType = isset($response['success']) && $response['success'] ? 'success' : 'error';
        LogHandler::save($this->_integrationID, ['type' => $type, 'type_name' => $mainAction], $responseType, $response);

        return $response;
    }

    private static function generateReqDataFromFieldMap($fieldMap, $fieldValues)
    {
        $dataFinal = [];

        foreach ((array) $fieldMap as $item) {
            $triggerValue = $item->formField ?? '';
            $actionValue = $item->codeSnippetsField ?? '';

            if (empty($triggerValue) || empty($actionValue)) {
                continue;
            }

            $dataFinal[$actionValue] = $triggerValue === 'custom' && isset($item->customValue)
                ? Common::replaceFieldWithValue($item->customValue, $fieldValues)
                : $fieldValues[$triggerValue] ?? '';
        }

        return $dataFinal;
    }
}
