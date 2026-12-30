<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\FreshBooks\FreshBooksHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('fresh_books_get_accounts', [FreshBooksHelper::class, 'getAccounts']);
Route::post('fresh_books_get_businesses', [FreshBooksHelper::class, 'getBusinesses']);
Route::post('fresh_books_get_clients', [FreshBooksHelper::class, 'getClients']);
Route::post('fresh_books_get_business_clients', [FreshBooksHelper::class, 'getBusinessClients']);
Route::post('fresh_books_get_categories', [FreshBooksHelper::class, 'getCategories']);
Route::post('fresh_books_get_staff', [FreshBooksHelper::class, 'getStaff']);
Route::post('fresh_books_get_vendors', [FreshBooksHelper::class, 'getVendors']);
Route::post('fresh_books_get_taxes', [FreshBooksHelper::class, 'getTaxes']);
Route::post('fresh_books_get_invoices', [FreshBooksHelper::class, 'getInvoices']);
Route::post('fresh_books_get_projects', [FreshBooksHelper::class, 'getProjects']);
Route::post('fresh_books_get_services', [FreshBooksHelper::class, 'getServices']);
Route::post('fresh_books_get_team_members', [FreshBooksHelper::class, 'getTeamMembers']);
