<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\GoogleDrive\GoogleDriveHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('googleDrive_get_all_folders', [GoogleDriveHelper::class, 'getAllFolders']);
Route::post('googleDrive_browse_folders', [GoogleDriveHelper::class, 'browseFolders']);
Route::post('googleDrive_create_folder', [GoogleDriveHelper::class, 'createFolder']);
