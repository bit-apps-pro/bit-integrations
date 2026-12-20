<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\MotoPressAppointmentBooking\MotoPressAppointmentBookingHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_motopress_appointment_booking_services', [MotoPressAppointmentBookingHelper::class, 'refreshServices']);
Route::post('refresh_motopress_appointment_booking_employees', [MotoPressAppointmentBookingHelper::class, 'refreshEmployees']);
Route::post('refresh_motopress_appointment_booking_locations', [MotoPressAppointmentBookingHelper::class, 'refreshLocations']);
Route::post('refresh_motopress_appointment_booking_gateways', [MotoPressAppointmentBookingHelper::class, 'refreshGateways']);
Route::post('refresh_motopress_appointment_booking_currencies', [MotoPressAppointmentBookingHelper::class, 'refreshCurrencies']);
Route::post('refresh_motopress_appointment_booking_users', [MotoPressAppointmentBookingHelper::class, 'refreshUsers']);
