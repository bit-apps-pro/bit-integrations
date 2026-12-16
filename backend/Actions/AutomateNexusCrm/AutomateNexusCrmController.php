<?php

namespace BitApps\Integrations\Actions\AutomateNexusCrm;

use BitApps\Integrations\Authorization\AuthorizationFactory;
use BitApps\Integrations\Authorization\AuthorizationType;
use BitApps\Integrations\Core\Database\ConnectionModel;
use BitApps\Integrations\Core\Http\ApiClient;
use BitApps\Integrations\Core\Http\ApiResponse;
use BitApps\Integrations\Log\LogHandler;
use WP_Error;

class AutomateNexusCrmController
{
    private const MAX_PROJECT_PAGES = 10;

    private const CUSTOM_FIELD_ENTITIES = ['contact', 'company', 'deal', 'task'];

    public static array $authConfig = [
        'authType' => AuthorizationType::BEARER_TOKEN,
        'slug'     => 'AutomateNexusCrm',
        'fields'   => [],
    ];

    public function getUsers($queryParams)
    {
        $users = [];

        foreach (self::fetch(self::requireClient($queryParams), '/users') as $user) {
            $name = trim(ApiResponse::getValue($user, 'first_name') . ' ' . ApiResponse::getValue($user, 'last_name'));

            $users[] = (object) [
                'id'   => (string) ApiResponse::getValue($user, 'id'),
                'name' => $name !== '' ? $name : (string) ApiResponse::getValue($user, 'email'),
            ];
        }

        wp_send_json_success($users, 200);
    }

    public function getWorkspaces($queryParams)
    {
        self::sendOptions($queryParams, '/workspaces');
    }

    public function getPipelines($queryParams)
    {
        self::sendOptions($queryParams, '/pipelines');
    }

    public function getStages($queryParams)
    {
        self::sendOptions($queryParams, '/stages', 'slug', 'name', 'pipeline_id');
    }

    public function getProjects($queryParams)
    {
        wp_send_json_success(self::toOptions(self::fetchProjects(self::requireClient($queryParams))), 200);
    }

    public function getTaskLists($queryParams)
    {
        $client = self::requireClient($queryParams);
        $projectNames = array_column(self::toOptions(self::fetchProjects($client)), 'name', 'id');
        $taskLists = self::toOptions(self::fetch($client, '/task-lists'), 'id', 'name', 'project_id');

        foreach ($taskLists as $taskList) {
            if (isset($projectNames[$taskList->parent])) {
                $taskList->name .= ' (' . $projectNames[$taskList->parent] . ')';
            }
        }

        wp_send_json_success($taskLists, 200);
    }

    public function getTags($queryParams)
    {
        self::sendOptions($queryParams, '/tags');
    }

    public function getCustomFields($queryParams)
    {
        $entity = $queryParams->entity_type ?? '';

        if (!\in_array($entity, self::CUSTOM_FIELD_ENTITIES, true)) {
            wp_send_json_error(__('The record type is not valid. Select an action again.', 'bit-integrations'), 400);
        }

        self::sendOptions($queryParams, '/custom-fields?entity_type=' . $entity, 'key', 'label');
    }

    public function execute($integrationData, $fieldValues)
    {
        $integrationDetails = $integrationData->flow_details;
        $integId = $integrationData->id;
        $client = self::client($integrationDetails->connection_id ?? 0);

        if ($client === null) {
            $error = new WP_Error('REQ_FIELD_EMPTY', __('An AutomateNexus CRM connection is required. Select a connection with an API key.', 'bit-integrations'));
            LogHandler::save($integId, 'record', 'validation', $error);

            return $error;
        }

        return (new RecordApiHelper($integrationDetails, $integId, $client))->execute($fieldValues, $integrationDetails->field_map ?? []);
    }

    private static function client($connectionId): ?ApiClient
    {
        if (!self::isAutomateNexusCrmConnection($connectionId)) {
            return null;
        }

        $connection = AuthorizationFactory::getConnectionHandler($connectionId);

        if ($connection === null) {
            return null;
        }

        $apiClient = new ApiClient($connection);
        $apiClient->setBaseURL('https://app.automatenexuscrm.com/functions/v1/api');
        $apiClient->setHeaders(['Accept' => 'application/json']);

        return $apiClient;
    }

    private static function isAutomateNexusCrmConnection($connectionId): bool
    {
        $result = (new ConnectionModel())->get(['app_slug'], ['id' => (int) $connectionId], 1);

        return !is_wp_error($result) && !empty($result[0]) && strtolower((string) $result[0]->app_slug) === 'automatenexuscrm';
    }

    private static function requireClient($queryParams): ApiClient
    {
        $client = self::client($queryParams->connection_id ?? 0);

        if ($client === null) {
            wp_send_json_error(__('No AutomateNexus CRM connection is selected. Select a connection first.', 'bit-integrations'), 400);
        }

        return $client;
    }

    private static function sendOptions($queryParams, string $path, string $idKey = 'id', string $nameKey = 'name', string $parentKey = '')
    {
        wp_send_json_success(self::toOptions(self::fetch(self::requireClient($queryParams), $path), $idKey, $nameKey, $parentKey), 200);
    }

    private static function toOptions(array $records, string $idKey = 'id', string $nameKey = 'name', string $parentKey = ''): array
    {
        $options = [];

        foreach ($records as $record) {
            $option = [
                'id'   => (string) ApiResponse::getValue($record, $idKey),
                'name' => (string) ApiResponse::getValue($record, $nameKey),
            ];

            if ($parentKey !== '') {
                $option['parent'] = (string) ApiResponse::getValue($record, $parentKey);
            }

            $options[] = (object) $option;
        }

        return $options;
    }

    private static function fetchProjects(ApiClient $client): array
    {
        $projects = [];

        for ($page = 0; $page < self::MAX_PROJECT_PAGES; $page++) {
            $records = self::fetch($client, '/projects?limit=200&offset=' . ($page * 200));
            $projects = array_merge($projects, $records);

            if (\count($records) < 200) {
                break;
            }
        }

        return $projects;
    }

    private static function fetch(ApiClient $client, string $path): array
    {
        $response = $client->get($path);

        if (!$response->success()) {
            wp_send_json_error($response->errorMessage(__('Cannot connect to AutomateNexus CRM. Try again.', 'bit-integrations'), 'error'), 400);
        }

        return (array) $response->getBodyValue('data');
    }
}
