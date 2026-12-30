<?php

namespace BitApps\Integrations\Actions\WpUmbrella;

use BitApps\Integrations\Authorization\AuthorizationFactory;
use BitApps\Integrations\Core\Database\ConnectionModel;
use BitApps\Integrations\Core\Http\ApiClient;
use BitApps\Integrations\Core\Http\ApiResponse;

class WpUmbrellaHelper
{
    private const MAX_PAGES = 10;

    public function getProjects($queryParams)
    {
        $projects = [];

        foreach (self::fetchAll(self::requireClient($queryParams), '/projects') as $project) {
            $name = (string) ApiResponse::getValue($project, 'name');
            $url = (string) ApiResponse::getValue($project, 'base_url');

            $projects[] = (object) [
                'id'   => (string) ApiResponse::getValue($project, 'id'),
                'name' => $name === '' || $name === $url ? $url : "{$name} ({$url})",
            ];
        }

        wp_send_json_success($projects, 200);
    }

    public function getPlugins($queryParams)
    {
        $plugins = [];

        foreach (self::fetchAll(self::requireClient($queryParams), self::projectPath($queryParams, '/plugins')) as $plugin) {
            $plugins[] = (object) [
                'id'   => (string) ApiResponse::getValue($plugin, 'key'),
                'name' => self::versionLabel($plugin, ApiResponse::getValue(ApiResponse::getValue($plugin, 'need_update'), 'new_version')),
            ];
        }

        wp_send_json_success($plugins, 200);
    }

    public function getThemes($queryParams)
    {
        $themes = [];

        foreach (self::fetchAll(self::requireClient($queryParams), self::projectPath($queryParams, '/themes')) as $theme) {
            $themes[] = (object) [
                'id'   => (string) ApiResponse::getValue($theme, 'stylesheet'),
                'name' => self::versionLabel($theme, ApiResponse::getValue($theme, 'latest_version')),
            ];
        }

        wp_send_json_success($themes, 200);
    }

    public static function client($connectionId): ?ApiClient
    {
        if (!self::isWpUmbrellaConnection($connectionId)) {
            return null;
        }

        $connection = AuthorizationFactory::getConnectionHandler($connectionId);

        if ($connection === null) {
            return null;
        }

        $apiClient = new ApiClient($connection);
        $apiClient->setBaseURL('https://public-api.wp-umbrella.com');
        $apiClient->setHeaders(['Accept' => 'application/json']);

        return $apiClient;
    }

    private static function isWpUmbrellaConnection($connectionId): bool
    {
        $result = (new ConnectionModel())->get(['app_slug'], ['id' => (int) $connectionId], 1);

        return !is_wp_error($result) && !empty($result[0]) && strtolower((string) $result[0]->app_slug) === 'wpumbrella';
    }

    private static function requireClient($queryParams): ApiClient
    {
        $client = self::client($queryParams->connection_id ?? 0);

        if ($client === null) {
            wp_send_json_error(__('No WP Umbrella connection is selected. Select a connection first.', 'bit-integrations'), 400);
        }

        return $client;
    }

    private static function projectPath($queryParams, string $suffix): string
    {
        $projectId = $queryParams->project_id ?? '';

        if (!is_numeric($projectId)) {
            wp_send_json_error(__('No project is selected. Select a project first.', 'bit-integrations'), 400);
        }

        return '/projects/' . (int) $projectId . $suffix;
    }

    private static function versionLabel($item, $newVersion): string
    {
        $version = (string) ApiResponse::getValue($item, 'version');
        $label = trim(ApiResponse::getValue($item, 'name') . ' ' . $version);

        return \is_string($newVersion) && $newVersion !== '' && $newVersion !== $version ? "{$label} → {$newVersion}" : $label;
    }

    private static function fetchAll(ApiClient $client, string $path): array
    {
        $items = [];

        for ($page = 1; $page <= self::MAX_PAGES; ++$page) {
            $response = $client->get("{$path}?per_page=100&page={$page}");

            if (!$response->success()) {
                wp_send_json_error($response->errorMessage(__('Cannot get data from WP Umbrella. Try again.', 'bit-integrations')), 400);
            }

            array_push($items, ...array_values((array) $response->getBodyValue('data')));

            $pagination = ApiResponse::getValue($response->getBodyValue('links'), 'pagination');

            if (empty(ApiResponse::getValue($pagination, 'next'))) {
                break;
            }
        }

        return $items;
    }
}
