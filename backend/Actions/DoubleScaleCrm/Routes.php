<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\DoubleScaleCrm\DoubleScaleCrmHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_double_scale_crm_tags', [DoubleScaleCrmHelper::class, 'refreshTags']);
Route::post('refresh_double_scale_crm_lists', [DoubleScaleCrmHelper::class, 'refreshLists']);
Route::post('refresh_double_scale_crm_users', [DoubleScaleCrmHelper::class, 'refreshUsers']);
Route::post('refresh_double_scale_crm_mailboxes', [DoubleScaleCrmHelper::class, 'refreshMailboxes']);
