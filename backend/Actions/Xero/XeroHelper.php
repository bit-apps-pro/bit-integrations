<?php

namespace BitApps\Integrations\Actions\Xero;

use BitApps\Integrations\Authorization\AuthorizationFactory;
use BitApps\Integrations\Core\Http\ApiClient;
use WP_Error;

class XeroHelper
{
    private const API_URL = 'https://api.xero.com/api.xro/2.0';

    private const CONNECTIONS_URL = 'https://api.xero.com/connections';

    private const REJECTED_SYSTEM_ACCOUNTS = ['BANKCURRENCYGAIN', 'TRACKINGTRANSFERS', 'UNPAIDEXPCLM', 'UNREALISEDCURRENCYGAIN', 'WAGEPAYABLES'];

    private const REPORT_TAX_TYPES = [
        'AU' => ['OUTPUT', 'INPUT', 'EXEMPTOUTPUT', 'INPUTTAXED', 'BASEXCLUDED', 'EXEMPTEXPENSES'],
        'NZ' => ['OUTPUT', 'INPUT', 'EXEMPTOUTPUT', 'EXEMPTINPUT'],
        'UK' => ['OUTPUT', 'INPUT', 'EXEMPTOUTPUT', 'EXEMPTINPUT', 'ECOUTPUT', 'ECOUTPUTSERVICES', 'ECINPUT', 'ECACQUISITIONS', 'CAPITALSALESOUTPUT', 'CAPITALEXPENSESINPUT', 'MOSSSALES'],
    ];

    public function getContacts($queryParams)
    {
        self::sendOptions(
            $queryParams,
            '/Contacts',
            ['order' => 'Name ASC', 'summaryOnly' => 'true', 'where' => 'ContactStatus=="ACTIVE"'],
            'Contacts',
            static function ($record) {
                return ['id' => $record['ContactID'], 'name' => trim(($record['Name'] ?? '') . (empty($record['EmailAddress']) ? '' : ' (' . $record['EmailAddress'] . ')'))];
            }
        );
    }

    public function getAccountCodes($queryParams)
    {
        self::sendOptions(
            $queryParams,
            '/Accounts',
            ['order' => 'Code ASC', 'where' => 'Status=="ACTIVE"'],
            'Accounts',
            static function ($record) {
                $systemAccount = $record['SystemAccount'] ?? '';

                if (empty($record['Code']) || ($record['Type'] ?? '') === 'BANK' || \in_array($systemAccount, self::REJECTED_SYSTEM_ACCOUNTS, true)) {
                    return;
                }

                return [
                    'id'             => $record['Code'],
                    'name'           => $record['Code'] . ' - ' . ($record['Name'] ?? '') . ' (' . ($record['Type'] ?? '') . ')',
                    'type'           => $record['Type'] ?? '',
                    'class'          => $record['Class'] ?? '',
                    'system_account' => $systemAccount,
                ];
            }
        );
    }

    public function getBankAccounts($queryParams)
    {
        self::sendOptions($queryParams, '/Accounts', ['order' => 'Name ASC', 'where' => 'Status=="ACTIVE" AND Type=="BANK"'], 'Accounts', [self::class, 'accountIdOption']);
    }

    public function getItems($queryParams)
    {
        self::sendOptions(
            $queryParams,
            '/Items',
            ['order' => 'Code ASC'],
            'Items',
            static function ($record) {
                return ['id' => $record['Code'], 'name' => trim($record['Code'] . ' - ' . ($record['Name'] ?? ''), ' -')];
            }
        );
    }

    public function getTaxRates($queryParams)
    {
        self::sendOptions(
            $queryParams,
            '/TaxRates',
            ['where' => 'Status=="ACTIVE"'],
            'TaxRates',
            static function ($record) {
                return ['id' => $record['TaxType'], 'name' => ($record['Name'] ?? $record['TaxType']) . ' (' . $record['TaxType'] . ')'];
            }
        );
    }

    public function getCurrencies($queryParams)
    {
        self::sendOptions(
            $queryParams,
            '/Currencies',
            [],
            'Currencies',
            static function ($record) {
                return ['id' => $record['Code'], 'name' => trim($record['Code'] . ' - ' . ($record['Description'] ?? ''), ' -')];
            }
        );
    }

    public function getBrandingThemes($queryParams)
    {
        self::sendOptions(
            $queryParams,
            '/BrandingThemes',
            [],
            'BrandingThemes',
            static function ($record) {
                return ['id' => $record['BrandingThemeID'], 'name' => $record['Name'] ?? $record['BrandingThemeID']];
            }
        );
    }

    public function getReportTaxTypes($queryParams)
    {
        $organisations = self::fetchRecords($queryParams, '/Organisation', [], 'Organisations');
        $region = str_replace('ONRAMP', '', (string) ($organisations[0]['Version'] ?? ''));
        $labels = self::reportTaxTypeLabels();

        wp_send_json_success(
            array_map(
                static function ($type) use ($labels) {
                    return ['id' => $type, 'name' => $labels[$type] . ' (' . $type . ')'];
                },
                self::REPORT_TAX_TYPES[$region] ?? []
            ),
            200
        );
    }

    public function getNonRecoverableOptions($queryParams)
    {
        $organisations = self::fetchRecords($queryParams, '/Organisation', [], 'Organisations');

        if (($organisations[0]['CountryCode'] ?? '') !== 'CA') {
            wp_send_json_success([], 200);
        }

        wp_send_json_success(
            [
                ['id' => 'true', 'name' => __('Yes', 'bit-integrations')],
                ['id' => 'false', 'name' => __('No', 'bit-integrations')],
            ],
            200
        );
    }

    /**
     * @param mixed $connectionId
     *
     * @return ApiClient|string
     */
    public static function client($connectionId)
    {
        $connection = AuthorizationFactory::getConnectionHandler($connectionId);

        if ($connection === null || strcasecmp((string) ($connection->getConnection()->app_slug ?? ''), XeroAction::$authConfig['slug']) !== 0) {
            return __('A Xero connection is required. Select a connection.', 'bit-integrations');
        }

        $authDetails = (array) ($connection->getAuthDetails() ?? []);
        $tenantId = (string) ($authDetails['tenant_id'] ?? '');

        if ($tenantId === '') {
            $tenantId = self::findOrganisation($connection, (string) ($authDetails['access_token'] ?? ''));

            if ($tenantId instanceof WP_Error) {
                return $tenantId->get_error_message();
            }

            if ($tenantId === '') {
                return __('Xero has no organisation for this connection. Connect again and select an organisation.', 'bit-integrations');
            }

            $connection->updateAuthDetails(['tenant_id' => $tenantId] + (array) ($connection->getAuthDetails() ?? []));
        }

        $apiClient = new ApiClient($connection);
        $apiClient->setBaseURL(self::API_URL);
        $apiClient->setHeaders(['Accept' => 'application/json', 'xero-tenant-id' => $tenantId]);

        return $apiClient;
    }

    private static function reportTaxTypeLabels(): array
    {
        return [
            'BASEXCLUDED'          => __('BAS Excluded', 'bit-integrations'),
            'CAPITALEXPENSESINPUT' => __('Capital Purchases', 'bit-integrations'),
            'CAPITALSALESOUTPUT'   => __('Capital Sales', 'bit-integrations'),
            'ECACQUISITIONS'       => __('EC Acquisitions', 'bit-integrations'),
            'ECINPUT'              => __('EC Purchases', 'bit-integrations'),
            'ECOUTPUT'             => __('EC Sales of Goods', 'bit-integrations'),
            'ECOUTPUTSERVICES'     => __('EC Sales of Services', 'bit-integrations'),
            'EXEMPTEXPENSES'       => __('Exempt Expenses', 'bit-integrations'),
            'EXEMPTINPUT'          => __('Exempt Purchases', 'bit-integrations'),
            'EXEMPTOUTPUT'         => __('Exempt Sales', 'bit-integrations'),
            'INPUT'                => __('Purchases', 'bit-integrations'),
            'INPUTTAXED'           => __('Input Taxed', 'bit-integrations'),
            'MOSSSALES'            => __('MOSS Sales', 'bit-integrations'),
            'OUTPUT'               => __('Sales', 'bit-integrations'),
        ];
    }

    private static function accountIdOption($record)
    {
        return ['id' => $record['AccountID'], 'name' => trim(($record['Code'] ?? '') . ' - ' . ($record['Name'] ?? ''), ' -') . ' (' . ($record['Type'] ?? '') . ')'];
    }

    /**
     * The consent screen can add several organisations; the token's auth event names the ones picked for this connection.
     *
     * @param mixed $connection
     *
     * @return string|WP_Error the tenant ID, an empty string when Xero lists no organisation
     */
    private static function findOrganisation($connection, string $accessToken)
    {
        $parts = explode('.', $accessToken);
        $claims = \count($parts) === 3 ? json_decode((string) base64_decode(strtr($parts[1], '-_', '+/')), true) : null;
        $authEventId = \is_array($claims) ? (string) ($claims['authentication_event_id'] ?? '') : '';

        $client = new ApiClient($connection);
        $client->setBaseURL(self::CONNECTIONS_URL);
        $client->setHeaders(['Accept' => 'application/json']);

        $organisations = self::listOrganisations($client, $authEventId === '' ? '' : '?authEventId=' . rawurlencode($authEventId));

        // Without the auth event, the full list is safe to use only when it holds one organisation.
        if (\is_array($organisations) && empty($organisations) && $authEventId !== '') {
            $organisations = self::listOrganisations($client, '');
            $organisations = \is_array($organisations) && \count($organisations) > 1 ? [] : $organisations;
        }

        if ($organisations instanceof WP_Error) {
            return $organisations;
        }

        return (string) ($organisations[0] ?? '');
    }

    /**
     * @return string[]|WP_Error
     */
    private static function listOrganisations(ApiClient $client, string $query)
    {
        $response = $client->get($query);
        $body = json_decode((string) wp_json_encode($response->getBody()), true);

        if (!$response->success() || !\is_array($body)) {
            $message = \is_array($body) ? ($body['Detail'] ?? $body['Message'] ?? $body['Title'] ?? '') : '';

            return new WP_Error(
                'XERO_CONNECTIONS',
                // translators: %s: error message from Xero.
                \sprintf(__('Xero did not return the organisations (%s). Connect again and try again.', 'bit-integrations'), (string) ($message ?: $response->getError() ?: $response->getStatus()))
            );
        }

        $tenantIds = [];

        foreach ($body as $organisation) {
            if (($organisation['tenantType'] ?? '') === 'ORGANISATION' && !empty($organisation['tenantId'])) {
                $tenantIds[] = (string) $organisation['tenantId'];
            }
        }

        return $tenantIds;
    }

    private static function sendOptions($queryParams, string $path, array $query, string $collection, callable $toOption)
    {
        $records = self::fetchRecords($queryParams, $path, $query, $collection);

        wp_send_json_success(array_values(array_filter(array_map($toOption, $records))), 200);
    }

    private static function fetchRecords($queryParams, string $path, array $query, string $collection): array
    {
        $client = self::client($queryParams->connection_id ?? 0);

        if (\is_string($client)) {
            wp_send_json_error($client, 400);
        }

        $response = $client->get($path . (empty($query) ? '' : '?' . http_build_query($query)));
        $body = json_decode((string) wp_json_encode($response->getBody()), true);

        if (!$response->success() || !isset($body[$collection])) {
            wp_send_json_error($body['Detail'] ?? $body['Message'] ?? ($response->getError() ?: __('Xero did not return the list. Check the connection and try again.', 'bit-integrations')), 400);
        }

        return $body[$collection];
    }
}
