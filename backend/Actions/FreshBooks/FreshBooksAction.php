<?php

namespace BitApps\Integrations\Actions\FreshBooks;

use BitApps\Integrations\Authorization\AuthorizationType;
use BitApps\Integrations\Log\LogHandler;
use WP_Error;

class FreshBooksAction
{
    public static array $authConfig = [
        'authType' => AuthorizationType::OAUTH2,
        'slug'     => 'FreshBooks',
        'fields'   => [],
    ];

    public function execute($integrationData, $fieldValues)
    {
        $integrationDetails = $integrationData->flow_details;
        $integId = $integrationData->id;
        $client = FreshBooksHelper::client($integrationDetails->connection_id ?? 0);

        if ($client === null) {
            $error = new WP_Error('REQ_FIELD_EMPTY', __('A FreshBooks connection is required. Select a connection.', 'bit-integrations'));
            LogHandler::save($integId, 'record', 'validation', $error);

            return $error;
        }

        return (new FreshBooksService($integrationDetails, $integId, $client))->execute($fieldValues, $integrationDetails->field_map ?? []);
    }
}
