<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\CodeSnippets\CodeSnippetsController;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_code_snippets_scopes', [CodeSnippetsController::class, 'refreshScopes']);
