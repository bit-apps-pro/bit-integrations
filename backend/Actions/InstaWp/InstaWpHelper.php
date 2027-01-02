<?php

namespace BitApps\Integrations\Actions\InstaWp;

use BitApps\Integrations\Authorization\AuthorizationFactory;
use BitApps\Integrations\Core\Database\ConnectionModel;
use BitApps\Integrations\Core\Http\ApiClient;
use BitApps\Integrations\Core\Http\ApiResponse;

class InstaWpHelper
{
    private const MAX_PAGES = 10;

    public function getPlans($queryParams)
    {
        $plans = [];

        foreach (self::fetchItems(self::requireClient($queryParams), '/v2/get-plans?product_type=sites') as $plan) {
            $name = (string) ApiResponse::getValue($plan, 'display_name');
            $description = (string) ApiResponse::getValue($plan, 'short_description');

            $plans[] = self::option(ApiResponse::getValue($plan, 'id'), $description === '' ? $name : "{$name} ({$description})");
        }

        wp_send_json_success($plans, 200);
    }

    public function getVersions($queryParams)
    {
        $data = self::fetch(self::requireClient($queryParams), '/v2/versions')->getBodyValue('data');
        $wordpressVersions = [];
        $phpVersions = [];

        foreach ((array) ApiResponse::getValue($data, 'versions') as $version) {
            $wordpressVersions[] = self::option(ApiResponse::getValue($version, 'wp'), ApiResponse::getValue($version, 'wp_name'));

            foreach ((array) ApiResponse::getValue($version, 'php') as $phpVersion) {
                $phpVersions[$phpVersion] = self::option($phpVersion, $phpVersion);
            }
        }

        krsort($phpVersions, SORT_NATURAL);

        wp_send_json_success(['wordpress_versions' => $wordpressVersions, 'php_versions' => array_values($phpVersions)], 200);
    }

    public function getPresets($queryParams)
    {
        $response = self::requireClient($queryParams)->get('/v2/configurations');

        if ($response->getStatus() === 404) {
            wp_send_json_success([], 200);
        }

        self::requireSuccess($response);

        wp_send_json_success(self::options((array) ApiResponse::getValue($response->getBodyValue('data'), 'configs')), 200);
    }

    public function getTemplates($queryParams)
    {
        wp_send_json_success(self::blueprints(self::requireClient($queryParams), '/v2/templates'), 200);
    }

    public function getSnapshots($queryParams)
    {
        wp_send_json_success(self::blueprints(self::requireClient($queryParams), '/v2/snapshots'), 200);
    }

    public function getCommands($queryParams)
    {
        $commands = [];

        foreach (self::fetchItems(self::requireClient($queryParams), '/v2/commands') as $command) {
            preg_match_all('/{{\s*([\w-]+)\s*}}/', (string) ApiResponse::getValue($command, 'command_payload'), $matches);

            $option = self::option(ApiResponse::getValue($command, 'id'), ApiResponse::getValue($command, 'name'));
            $option->arguments = array_values(array_unique($matches[1]));
            $commands[] = $option;
        }

        wp_send_json_success($commands, 200);
    }

    public function getLibraryCommands($queryParams)
    {
        wp_send_json_success(self::options(self::fetchItems(self::requireClient($queryParams), '/v2/library-commands')), 200);
    }

    public function getSshKeys($queryParams)
    {
        wp_send_json_success(self::options(self::fetchAll(self::requireClient($queryParams), '/v2/ssh-keys'), 'label'), 200);
    }

    public function getTags($queryParams)
    {
        $client = self::requireClient($queryParams);
        $response = self::fetch($client, '/v2/teams');
        $teams = array_values((array) $response->getBodyValue('data'));
        $teamId = (int) ($response->getBodyValue('current_team_id') ?: ApiResponse::getValue($teams[0] ?? null, 'id'));

        wp_send_json_success(self::options(self::fetchItems($client, "/v2/teams/{$teamId}/tags")), 200);
    }

    public static function client($connectionId): ?ApiClient
    {
        if (!self::isInstaWpConnection($connectionId)) {
            return null;
        }

        $connection = AuthorizationFactory::getConnectionHandler($connectionId);

        if ($connection === null) {
            return null;
        }

        $apiClient = new ApiClient($connection);
        $apiClient->setBaseURL('https://app.instawp.io/api');
        $apiClient->setHeaders(['Accept' => 'application/json']);

        return $apiClient;
    }

    private static function isInstaWpConnection($connectionId): bool
    {
        $result = (new ConnectionModel())->get(['app_slug'], ['id' => (int) $connectionId], 1);

        return !is_wp_error($result) && !empty($result[0]) && strtolower((string) $result[0]->app_slug) === 'instawp';
    }

    private static function requireClient($queryParams): ApiClient
    {
        $client = self::client($queryParams->connection_id ?? 0);

        if ($client === null) {
            wp_send_json_error(__('No InstaWP connection is selected. Select a connection first.', 'bit-integrations'), 400);
        }

        return $client;
    }

    private static function blueprints(ApiClient $client, string $path): array
    {
        $blueprints = [];

        foreach (self::fetchAll($client, $path) as $blueprint) {
            $option = self::option(ApiResponse::getValue($blueprint, 'id'), ApiResponse::getValue($blueprint, 'name'));
            $option->slug = (string) ApiResponse::getValue($blueprint, 'slug');
            $blueprints[] = $option;
        }

        return $blueprints;
    }

    private static function options(array $items, string $nameKey = 'name'): array
    {
        $options = [];

        foreach ($items as $item) {
            $options[] = self::option(ApiResponse::getValue($item, 'id'), ApiResponse::getValue($item, $nameKey));
        }

        return $options;
    }

    private static function option($id, $name): object
    {
        return (object) ['id' => (string) $id, 'name' => (string) $name];
    }

    private static function fetch(ApiClient $client, string $path): ApiResponse
    {
        $response = $client->get($path);

        self::requireSuccess($response);

        return $response;
    }

    private static function requireSuccess(ApiResponse $response): void
    {
        if (!$response->success()) {
            wp_send_json_error($response->errorMessage(__('Cannot get data from InstaWP. Try again.', 'bit-integrations')), 400);
        }
    }

    private static function fetchItems(ApiClient $client, string $path): array
    {
        return array_values((array) self::fetch($client, $path)->getBodyValue('data'));
    }

    private static function fetchAll(ApiClient $client, string $path): array
    {
        $items = [];
        $lastPage = 1;

        for ($page = 1; $page <= min($lastPage, self::MAX_PAGES); ++$page) {
            $response = self::fetch($client, "{$path}?per_page=100&page={$page}");
            $lastPage = (int) ApiResponse::getValue($response->getBodyValue('meta'), 'last_page');

            array_push($items, ...array_values((array) $response->getBodyValue('data')));
        }

        return $items;
    }
}
