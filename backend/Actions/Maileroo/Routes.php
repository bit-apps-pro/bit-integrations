<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\Maileroo\MailerooHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('maileroo_get_domains', [MailerooHelper::class, 'getDomains']);
Route::post('maileroo_get_templates', [MailerooHelper::class, 'getTemplates']);
Route::post('maileroo_get_dedicated_ips', [MailerooHelper::class, 'getDedicatedIps']);
