<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\EasyAppointments\EasyAppointmentsHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_easy_appointments_locations', [EasyAppointmentsHelper::class, 'refreshLocations']);
Route::post('refresh_easy_appointments_services', [EasyAppointmentsHelper::class, 'refreshServices']);
Route::post('refresh_easy_appointments_employees', [EasyAppointmentsHelper::class, 'refreshEmployees']);
Route::post('refresh_easy_appointments_statuses', [EasyAppointmentsHelper::class, 'refreshStatuses']);
Route::post('refresh_easy_appointments_users', [EasyAppointmentsHelper::class, 'refreshUsers']);
Route::post('refresh_easy_appointments_custom_fields', [EasyAppointmentsHelper::class, 'refreshCustomFields']);
