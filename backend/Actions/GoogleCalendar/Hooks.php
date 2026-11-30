<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Config;
use BitApps\Integrations\Core\Util\GoogleDriveHelper;
use BitApps\Integrations\Core\Util\Hooks;

Hooks::filter(Config::withPrefix('one_click_token_urls'), [GoogleDriveHelper::class, 'addOneClickTokenUrl']);
