<?php

if (!defined('ABSPATH')) {
    exit;
}

use BitApps\Integrations\Actions\AutomateNexusCrm\AutomateNexusCrmController;
use BitApps\Integrations\Core\Util\Route;

Route::post('automate_nexus_crm_get_users', [AutomateNexusCrmController::class, 'getUsers']);
Route::post('automate_nexus_crm_get_workspaces', [AutomateNexusCrmController::class, 'getWorkspaces']);
Route::post('automate_nexus_crm_get_pipelines', [AutomateNexusCrmController::class, 'getPipelines']);
Route::post('automate_nexus_crm_get_stages', [AutomateNexusCrmController::class, 'getStages']);
Route::post('automate_nexus_crm_get_projects', [AutomateNexusCrmController::class, 'getProjects']);
Route::post('automate_nexus_crm_get_task_lists', [AutomateNexusCrmController::class, 'getTaskLists']);
Route::post('automate_nexus_crm_get_tags', [AutomateNexusCrmController::class, 'getTags']);
Route::post('automate_nexus_crm_get_custom_fields', [AutomateNexusCrmController::class, 'getCustomFields']);
