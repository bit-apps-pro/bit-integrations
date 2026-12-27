<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\WpTableBuilder\WpTableBuilderHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_wptablebuilder_tables', [WpTableBuilderHelper::class, 'refreshTables']);
Route::post('refresh_wptablebuilder_columns', [WpTableBuilderHelper::class, 'refreshColumns']);
