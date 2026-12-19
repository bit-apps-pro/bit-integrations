<?php

namespace BitApps\Integrations\Actions\CodeSnippets;

use WP_Error;

class CodeSnippetsController
{
    private const MINIMUM_VERSION = '4.2.0';

    public function refreshScopes()
    {
        $pluginError = self::getPluginError();

        if ($pluginError !== '') {
            wp_send_json_error($pluginError, 400);
        }

        $isLicensed = \Code_Snippets\code_snippets()->licensing->is_licensed();
        $scopes = [];

        foreach (\Code_Snippets\Model\Snippet::get_all_scopes() as $scope) {
            $type = \Code_Snippets\Model\Snippet::get_type_from_scope($scope);

            if ($type === 'cond' || (!$isLicensed && \in_array($type, ['css', 'js'], true))) {
                continue;
            }

            $scopes[] = $scope;
        }

        wp_send_json_success(['scopes' => $scopes], 200);
    }

    public function execute($integrationData, $fieldValues)
    {
        $integrationDetails = $integrationData->flow_details;
        $integId = $integrationData->id;
        $fieldMap = $integrationDetails->field_map ?? [];

        if (empty($fieldMap)) {
            return new WP_Error('field_map_empty', __('Field map is empty', 'bit-integrations'));
        }

        $recordApiHelper = new RecordApiHelper($integrationDetails, $integId);

        return $recordApiHelper->execute($fieldValues, $fieldMap);
    }

    public static function getPluginError()
    {
        if (!\defined('CODE_SNIPPETS_VERSION') || !\function_exists('\Code_Snippets\save_snippet')) {
            return __('Code Snippets is not installed or activated', 'bit-integrations');
        }

        if (version_compare(CODE_SNIPPETS_VERSION, self::MINIMUM_VERSION, '<')) {
            // translators: %s: Minimum version of the Code Snippets plugin
            return \sprintf(__('Code Snippets %s or later is not active. Install and activate it.', 'bit-integrations'), self::MINIMUM_VERSION);
        }

        return '';
    }
}
