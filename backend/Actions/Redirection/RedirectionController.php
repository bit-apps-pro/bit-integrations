<?php

namespace BitApps\Integrations\Actions\Redirection;

use Red_Group;
use WP_Error;

class RedirectionController
{
    public function refreshGroups()
    {
        $pluginError = self::getPluginError();

        if ($pluginError !== '') {
            wp_send_json_error($pluginError, 400);
        }

        $groups = [];

        foreach (Red_Group::get_for_select() as $moduleName => $moduleGroups) {
            foreach ($moduleGroups as $groupId => $groupName) {
                $groups[] = (object) ['value' => (string) $groupId, 'label' => $groupName . ' (' . $moduleName . ')'];
            }
        }

        wp_send_json_success(['groups' => $groups], 200);
    }

    public function refreshRoles()
    {
        $roles = [];

        foreach (wp_roles()->get_names() as $role => $name) {
            $roles[] = (object) ['value' => (string) $role, 'label' => translate_user_role($name)];
        }

        wp_send_json_success(['roles' => $roles], 200);
    }

    public function execute($integrationData, $fieldValues)
    {
        $integrationDetails = $integrationData->flow_details;
        $integId = $integrationData->id;
        $fieldMap = $integrationDetails->field_map ?? [];
        $utilities = $integrationDetails->utilities ?? [];

        if (empty($fieldMap)) {
            return new WP_Error('field_map_empty', __('Field map is empty', 'bit-integrations'));
        }

        $recordApiHelper = new RecordApiHelper($integrationDetails, $integId);

        return $recordApiHelper->execute($fieldValues, $fieldMap, $utilities);
    }

    public static function getPluginError()
    {
        if (!\defined('REDIRECTION_VERSION') || !class_exists('Red_Item') || !\function_exists('red_get_options')) {
            return __('Redirection is not installed or activated', 'bit-integrations');
        }

        if (empty(red_get_options()['database'])) {
            return __('The Redirection setup is not complete. Open Tools > Redirection and complete the setup.', 'bit-integrations');
        }

        return '';
    }
}
