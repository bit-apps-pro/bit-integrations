<?php

namespace BitApps\Integrations\Actions\PrettyLinks;

use PrettyLinks\Admin\Assets;
use PrettyLinks\Repositories\Links;
use WP_Error;

class PrettyLinksController
{
    public function refreshRedirectTypes()
    {
        $pluginError = self::getPluginError();

        if ($pluginError !== '') {
            wp_send_json_error($pluginError, 400);
        }

        wp_send_json_success(['redirectTypes' => Assets::redirectTypes()], 200);
    }

    public function execute($integrationData, $fieldValues)
    {
        $integrationDetails = $integrationData->flow_details;
        $integId = $integrationData->id;
        $fieldMap = $integrationDetails->field_map ?? [];

        if (empty($fieldMap)) {
            return new WP_Error('field_map_empty', __('The field map is empty. Map one or more fields.', 'bit-integrations'));
        }

        $recordApiHelper = new RecordApiHelper($integrationDetails, $integId);

        return $recordApiHelper->execute($fieldValues, $fieldMap);
    }

    public static function getPluginError()
    {
        if (!\defined('PRLI_FILE') || !method_exists(Links::class, 'save') || !\is_callable([Assets::class, 'redirectTypes'])) {
            return __('Pretty Links 4.0.19 or later is not active. Install or update Pretty Links, then activate it.', 'bit-integrations');
        }

        return '';
    }
}
