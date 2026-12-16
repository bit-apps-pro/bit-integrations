<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\Redirection\RedirectionController;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_redirection_groups', [RedirectionController::class, 'refreshGroups']);
Route::post('refresh_redirection_roles', [RedirectionController::class, 'refreshRoles']);
