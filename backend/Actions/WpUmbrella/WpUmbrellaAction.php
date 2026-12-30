<?php

namespace BitApps\Integrations\Actions\WpUmbrella;

use BitApps\Integrations\Authorization\AuthorizationType;
use BitApps\Integrations\Log\LogHandler;
use WP_Error;

class WpUmbrellaAction
{
    public static array $authConfig = [
        'authType' => AuthorizationType::BEARER_TOKEN,
        'slug'     => 'WpUmbrella',
        'fields'   => [],
    ];

    public function execute($integrationData, $fieldValues)
    {
        $integrationDetails = $integrationData->flow_details;
        $integId = $integrationData->id;
        $client = WpUmbrellaHelper::client($integrationDetails->connection_id ?? 0);

        if ($client === null) {
            $error = new WP_Error('REQ_FIELD_EMPTY', __('A WP Umbrella connection is required. Select a connection with a Public API token.', 'bit-integrations'));
            LogHandler::save($integId, 'record', 'validation', $error);

            return $error;
        }

        return (new WpUmbrellaService($integrationDetails, $integId, $client))->execute($fieldValues, $integrationDetails->field_map ?? []);
    }
}
