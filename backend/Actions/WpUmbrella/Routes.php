<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\WpUmbrella\WpUmbrellaHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('wp_umbrella_get_projects', [WpUmbrellaHelper::class, 'getProjects']);
Route::post('wp_umbrella_get_plugins', [WpUmbrellaHelper::class, 'getPlugins']);
Route::post('wp_umbrella_get_themes', [WpUmbrellaHelper::class, 'getThemes']);
