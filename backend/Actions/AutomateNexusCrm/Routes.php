<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\AutomateNexusCrm\AutomateNexusCrmHelper;
use BitApps\Integrations\Core\Util\Route;

Route::post('automate_nexus_crm_get_users', [AutomateNexusCrmHelper::class, 'getUsers']);
Route::post('automate_nexus_crm_get_workspaces', [AutomateNexusCrmHelper::class, 'getWorkspaces']);
Route::post('automate_nexus_crm_get_pipelines', [AutomateNexusCrmHelper::class, 'getPipelines']);
Route::post('automate_nexus_crm_get_stages', [AutomateNexusCrmHelper::class, 'getStages']);
Route::post('automate_nexus_crm_get_projects', [AutomateNexusCrmHelper::class, 'getProjects']);
Route::post('automate_nexus_crm_get_task_lists', [AutomateNexusCrmHelper::class, 'getTaskLists']);
Route::post('automate_nexus_crm_get_tags', [AutomateNexusCrmHelper::class, 'getTags']);
Route::post('automate_nexus_crm_get_custom_fields', [AutomateNexusCrmHelper::class, 'getCustomFields']);
