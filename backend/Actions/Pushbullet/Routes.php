<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\Pushbullet\PushbulletHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('pushbullet_get_devices', [PushbulletHelper::class, 'getDevices']);
Route::post('pushbullet_get_channels', [PushbulletHelper::class, 'getChannels']);
