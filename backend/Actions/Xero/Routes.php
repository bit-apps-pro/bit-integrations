<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\Xero\XeroHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('xero_get_contacts', [XeroHelper::class, 'getContacts']);
Route::post('xero_get_account_codes', [XeroHelper::class, 'getAccountCodes']);
Route::post('xero_get_bank_accounts', [XeroHelper::class, 'getBankAccounts']);
Route::post('xero_get_items', [XeroHelper::class, 'getItems']);
Route::post('xero_get_tax_rates', [XeroHelper::class, 'getTaxRates']);
Route::post('xero_get_currencies', [XeroHelper::class, 'getCurrencies']);
Route::post('xero_get_branding_themes', [XeroHelper::class, 'getBrandingThemes']);
Route::post('xero_get_report_tax_types', [XeroHelper::class, 'getReportTaxTypes']);
Route::post('xero_get_non_recoverable_options', [XeroHelper::class, 'getNonRecoverableOptions']);
