<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\VikRentCar\VikRentCarHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('refresh_vik_rent_car_cars', [VikRentCarHelper::class, 'refreshCars']);
Route::post('refresh_vik_rent_car_locations', [VikRentCarHelper::class, 'refreshLocations']);
Route::post('refresh_vik_rent_car_countries', [VikRentCarHelper::class, 'refreshCountries']);
