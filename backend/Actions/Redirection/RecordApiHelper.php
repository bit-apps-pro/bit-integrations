<?php

namespace BitApps\Integrations\Actions\Redirection;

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

    public function execute($fieldValues, $fieldMap, $utilities)
    {
        $mainAction = $this->_integrationDetails->mainAction ?? '';
        $pluginError = RedirectionController::getPluginError();

        if ($pluginError !== '') {
            $response = ['success' => false, 'message' => $pluginError];
            LogHandler::save($this->_integrationID, ['type' => 'Redirection', 'type_name' => $mainAction], 'error', $response);

            return $response;
        }

        $fieldData = static::generateReqDataFromFieldMap($fieldMap, $fieldValues);

        $defaultResponse = [
            'success' => false,
            // translators: %s: Plugin name
            'message' => wp_sprintf(__('%s plugin is not installed or activated', 'bit-integrations'), 'Bit Integrations Pro')
        ];

        $type = 'redirect';

        switch ($mainAction) {
            case 'create_redirect':
                $response = Hooks::apply(Config::withPrefix('redirection_create_redirect'), $defaultResponse, $fieldData, $utilities, $this->_integrationDetails);

                break;

            case 'update_redirect':
                $response = Hooks::apply(Config::withPrefix('redirection_update_redirect'), $defaultResponse, $fieldData, $utilities, $this->_integrationDetails);

                break;

            case 'enable_redirect':
                $response = Hooks::apply(Config::withPrefix('redirection_enable_redirect'), $defaultResponse, $fieldData);

                break;

            case 'disable_redirect':
                $response = Hooks::apply(Config::withPrefix('redirection_disable_redirect'), $defaultResponse, $fieldData);

                break;

            case 'reset_redirect_hits':
                $response = Hooks::apply(Config::withPrefix('redirection_reset_redirect_hits'), $defaultResponse, $fieldData);

                break;

            case 'delete_redirect':
                $response = Hooks::apply(Config::withPrefix('redirection_delete_redirect'), $defaultResponse, $fieldData);

                break;

            case 'create_group':
                $type = 'group';
                $response = Hooks::apply(Config::withPrefix('redirection_create_group'), $defaultResponse, $fieldData, $utilities, $this->_integrationDetails);

                break;

            case 'update_group':
                $type = 'group';
                $response = Hooks::apply(Config::withPrefix('redirection_update_group'), $defaultResponse, $fieldData, $this->_integrationDetails);

                break;

            case 'enable_group':
                $type = 'group';
                $response = Hooks::apply(Config::withPrefix('redirection_enable_group'), $defaultResponse, $fieldData);

                break;

            case 'disable_group':
                $type = 'group';
                $response = Hooks::apply(Config::withPrefix('redirection_disable_group'), $defaultResponse, $fieldData);

                break;

            case 'delete_group':
                $type = 'group';
                $response = Hooks::apply(Config::withPrefix('redirection_delete_group'), $defaultResponse, $fieldData);

                break;

            case 'delete_redirect_logs':
                $type = 'log';
                $response = Hooks::apply(Config::withPrefix('redirection_delete_redirect_logs'), $defaultResponse, $fieldData, $utilities, $this->_integrationDetails);

                break;

            case 'delete_404_logs':
                $type = 'log';
                $response = Hooks::apply(Config::withPrefix('redirection_delete_404_logs'), $defaultResponse, $fieldData, $utilities, $this->_integrationDetails);

                break;

            default:
                $response = [
                    'success' => false,
                    'message' => __('Invalid action', 'bit-integrations')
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
            $actionValue = $item->redirectionField ?? '';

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
