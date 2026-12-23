<?php

namespace BitApps\Integrations\Actions\PrettyLinks;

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
        $pluginError = PrettyLinksController::getPluginError();

        if ($pluginError !== '') {
            $response = ['success' => false, 'message' => $pluginError];
            LogHandler::save($this->_integrationID, ['type' => 'PrettyLinks', 'type_name' => $mainAction], 'error', $response);

            return $response;
        }

        $fieldData = static::generateReqDataFromFieldMap($fieldMap, $fieldValues);

        $defaultResponse = [
            'success' => false,
            // translators: %s: Plugin name
            'message' => wp_sprintf(__('%s plugin is not installed or activated', 'bit-integrations'), 'Bit Integrations Pro')
        ];

        $type = 'link';

        switch ($mainAction) {
            case 'create_link':
                $response = Hooks::apply(Config::withPrefix('pretty_links_create_link'), $defaultResponse, $fieldData, $this->_integrationDetails);

                break;

            case 'update_link':
                $response = Hooks::apply(Config::withPrefix('pretty_links_update_link'), $defaultResponse, $fieldData, $this->_integrationDetails);

                break;

            case 'duplicate_link':
                $response = Hooks::apply(Config::withPrefix('pretty_links_duplicate_link'), $defaultResponse, $fieldData);

                break;

            case 'trash_link':
                $response = Hooks::apply(Config::withPrefix('pretty_links_trash_link'), $defaultResponse, $fieldData);

                break;

            case 'restore_link':
                $response = Hooks::apply(Config::withPrefix('pretty_links_restore_link'), $defaultResponse, $fieldData);

                break;

            case 'delete_link':
                $response = Hooks::apply(Config::withPrefix('pretty_links_delete_link'), $defaultResponse, $fieldData);

                break;

            case 'reset_link_clicks':
                $type = 'click';
                $response = Hooks::apply(Config::withPrefix('pretty_links_reset_link_clicks'), $defaultResponse, $fieldData);

                break;

            case 'delete_old_clicks':
                $type = 'click';
                $response = Hooks::apply(Config::withPrefix('pretty_links_delete_old_clicks'), $defaultResponse, $fieldData);

                break;

            default:
                $response = [
                    'success' => false,
                    'message' => __('The action is not valid. Edit the integration and select an action.', 'bit-integrations')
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
            $actionValue = $item->prettyLinksField ?? '';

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
