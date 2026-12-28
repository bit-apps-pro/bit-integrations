<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\CartRebound\CartReboundHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_cart_rebound_templates', [CartReboundHelper::class, 'refreshTemplates']);
Route::post('refresh_cart_rebound_coupons', [CartReboundHelper::class, 'refreshCoupons']);
