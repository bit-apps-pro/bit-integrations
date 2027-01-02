<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\InstaWp\InstaWpHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('insta_wp_get_plans', [InstaWpHelper::class, 'getPlans']);
Route::post('insta_wp_get_versions', [InstaWpHelper::class, 'getVersions']);
Route::post('insta_wp_get_presets', [InstaWpHelper::class, 'getPresets']);
Route::post('insta_wp_get_templates', [InstaWpHelper::class, 'getTemplates']);
Route::post('insta_wp_get_snapshots', [InstaWpHelper::class, 'getSnapshots']);
Route::post('insta_wp_get_commands', [InstaWpHelper::class, 'getCommands']);
Route::post('insta_wp_get_library_commands', [InstaWpHelper::class, 'getLibraryCommands']);
Route::post('insta_wp_get_ssh_keys', [InstaWpHelper::class, 'getSshKeys']);
Route::post('insta_wp_get_tags', [InstaWpHelper::class, 'getTags']);
