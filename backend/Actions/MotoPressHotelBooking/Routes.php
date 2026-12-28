<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\MotoPressHotelBooking\MotoPressHotelBookingHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_motopress_hotel_booking_accommodation_types', [MotoPressHotelBookingHelper::class, 'refreshAccommodationTypes']);
Route::post('refresh_motopress_hotel_booking_accommodations', [MotoPressHotelBookingHelper::class, 'refreshAccommodations']);
Route::post('refresh_motopress_hotel_booking_rates', [MotoPressHotelBookingHelper::class, 'refreshRates']);
Route::post('refresh_motopress_hotel_booking_countries', [MotoPressHotelBookingHelper::class, 'refreshCountries']);
Route::post('refresh_motopress_hotel_booking_gateways', [MotoPressHotelBookingHelper::class, 'refreshGateways']);
Route::post('refresh_motopress_hotel_booking_note_authors', [MotoPressHotelBookingHelper::class, 'refreshNoteAuthors']);
