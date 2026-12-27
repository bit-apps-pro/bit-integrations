<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\SalonBookingSystem\SalonBookingSystemHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_salon_booking_system_services', [SalonBookingSystemHelper::class, 'refreshServices']);
Route::post('refresh_salon_booking_system_assistants', [SalonBookingSystemHelper::class, 'refreshAssistants']);
Route::post('refresh_salon_booking_system_statuses', [SalonBookingSystemHelper::class, 'refreshStatuses']);
Route::post('refresh_salon_booking_system_service_categories', [SalonBookingSystemHelper::class, 'refreshServiceCategories']);
Route::post('refresh_salon_booking_system_required_customer_fields', [SalonBookingSystemHelper::class, 'refreshRequiredCustomerFields']);
