<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\Bookit\BookitHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_bookit_services', [BookitHelper::class, 'refreshServices']);
Route::post('refresh_bookit_staff', [BookitHelper::class, 'refreshStaff']);
Route::post('refresh_bookit_customers', [BookitHelper::class, 'refreshCustomers']);
Route::post('refresh_bookit_categories', [BookitHelper::class, 'refreshCategories']);
Route::post('refresh_bookit_payment_methods', [BookitHelper::class, 'refreshPaymentMethods']);
Route::post('refresh_bookit_wp_users', [BookitHelper::class, 'refreshWpUsers']);
Route::post('refresh_bookit_staff_wp_users', [BookitHelper::class, 'refreshStaffWpUsers']);
