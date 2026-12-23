<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\AmeliaBooking\AmeliaBookingHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_amelia_booking_services', [AmeliaBookingHelper::class, 'refreshServices']);
Route::post('refresh_amelia_booking_employees', [AmeliaBookingHelper::class, 'refreshEmployees']);
Route::post('refresh_amelia_booking_locations', [AmeliaBookingHelper::class, 'refreshLocations']);
Route::post('refresh_amelia_booking_categories', [AmeliaBookingHelper::class, 'refreshCategories']);
Route::post('refresh_amelia_booking_events', [AmeliaBookingHelper::class, 'refreshEvents']);
