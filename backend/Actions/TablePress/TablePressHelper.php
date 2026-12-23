<?php

namespace BitApps\Integrations\Actions\TablePress;

use TablePress;

class TablePressHelper
{
    public static function isPluginActive()
    {
        return class_exists('TablePress') && isset(TablePress::$model_table);
    }
}
