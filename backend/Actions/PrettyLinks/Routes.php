<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\PrettyLinks\PrettyLinksController;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_pretty_links_redirect_types', [PrettyLinksController::class, 'refreshRedirectTypes']);
