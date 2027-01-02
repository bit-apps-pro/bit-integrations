import { __ } from '../../../Utils/i18nwrap'

const moduleGroup = (group, actions) =>
  actions.map(([name, label]) => ({ group, is_pro: true, label, name }))

export const modules = [
  ...moduleGroup(__('Sites', 'bit-integrations'), [
    ['create_site', __('Create Site', 'bit-integrations')],
    ['create_site_from_template', __('Create Site from Template', 'bit-integrations')],
    ['create_site_from_snapshot', __('Create Site from Snapshot', 'bit-integrations')],
    ['clone_site', __('Clone Site', 'bit-integrations')],
    ['update_site', __('Update Site', 'bit-integrations')],
    ['set_site_type', __('Make Site Permanent or Temporary', 'bit-integrations')],
    ['change_site_plan', __('Change Site Plan', 'bit-integrations')],
    ['install_plugins_themes', __('Install Plugins and Themes', 'bit-integrations')],
    ['clear_site_cache', __('Clear Site Cache', 'bit-integrations')],
    ['delete_site', __('Delete Site', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Staging Sites', 'bit-integrations'), [
    ['create_staging_site', __('Create Staging Site', 'bit-integrations')],
    ['reset_staging_site', __('Reset Staging Site', 'bit-integrations')],
    ['delete_staging_site', __('Delete Staging Site', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Backups', 'bit-integrations'), [
    ['create_backup', __('Create Backup', 'bit-integrations')],
    ['restore_backup', __('Restore Backup', 'bit-integrations')],
    ['restore_backup_to_new_site', __('Restore Backup to New Site', 'bit-integrations')],
    ['reset_backup_settings', __('Reset Backup Settings to Plan', 'bit-integrations')],
    ['delete_backup', __('Delete Backup', 'bit-integrations')]
  ]),
  ...moduleGroup(__('SFTP and SSH', 'bit-integrations'), [
    ['add_ssh_key', __('Add SSH Key', 'bit-integrations')],
    ['add_ssh_key_to_site', __('Add SSH Key to Site', 'bit-integrations')],
    ['remove_ssh_key_from_site', __('Remove SSH Key from Site', 'bit-integrations')],
    ['set_ssh_access', __('Turn SSH Access On or Off', 'bit-integrations')],
    ['set_sftp_access', __('Turn SFTP Access On or Off', 'bit-integrations')],
    ['delete_ssh_key', __('Delete SSH Key', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Snapshots', 'bit-integrations'), [
    ['create_snapshot', __('Create Snapshot', 'bit-integrations')],
    ['sync_snapshot', __('Sync Snapshot', 'bit-integrations')],
    ['set_snapshot_auto_sync', __('Turn Snapshot Automatic Sync On or Off', 'bit-integrations')],
    ['convert_sandbox_site', __('Convert Sandbox Site to Regular Site', 'bit-integrations')],
    ['delete_snapshot', __('Delete Snapshot', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Templates', 'bit-integrations'), [
    ['create_template', __('Create Template', 'bit-integrations')],
    ['sync_template', __('Sync Template', 'bit-integrations')],
    ['set_template_auto_sync', __('Turn Template Automatic Sync On or Off', 'bit-integrations')],
    ['delete_template', __('Delete Template', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Commands', 'bit-integrations'), [
    ['run_command', __('Run Command on Site', 'bit-integrations')],
    ['create_command', __('Create Command', 'bit-integrations')],
    ['update_command', __('Update Command', 'bit-integrations')],
    ['import_command', __('Add Command from Library', 'bit-integrations')],
    ['delete_command', __('Delete Command', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Tags', 'bit-integrations'), [
    ['add_tag_to_site', __('Add Tag to Site', 'bit-integrations')],
    ['replace_site_tags', __('Replace Site Tags', 'bit-integrations')]
  ]),
  ...moduleGroup(__('Domains', 'bit-integrations'), [
    ['connect_domain', __('Connect Domain', 'bit-integrations')],
    ['link_domain_to_site', __('Link Domain to Site', 'bit-integrations')],
    ['map_domain_to_site', __('Map Domain to Site', 'bit-integrations')],
    ['set_primary_domain', __('Set Main Domain of Site', 'bit-integrations')],
    ['unlink_domain_from_site', __('Unlink Domain from Site', 'bit-integrations')],
    ['disconnect_domain', __('Disconnect Domain', 'bit-integrations')]
  ]),
  ...moduleGroup(__('DNS Records', 'bit-integrations'), [
    ['add_dns_record', __('Add DNS Record', 'bit-integrations')],
    ['update_dns_record', __('Update DNS Record', 'bit-integrations')],
    ['delete_dns_record', __('Delete DNS Record', 'bit-integrations')]
  ])
]

const field = (key, label, required = false, recordTypes = null) => ({
  key,
  label,
  recordTypes,
  required
})

const siteField = field('site_id', __('Site Address, Name or ID', 'bit-integrations'), true)
const siteNameField = required => field('site_name', __('Site Name', 'bit-integrations'), required)
const newSiteNameField = field('site_name', __('New Site Name', 'bit-integrations'), true)
const backupField = field('backup_id', __('Backup (ID, latest or oldest)', 'bit-integrations'), true)
const snapshotField = field('snapshot_id', __('Snapshot Name or ID', 'bit-integrations'), true)
const templateField = field('template_id', __('Template Name or ID', 'bit-integrations'), true)
const commandField = field('command_id', __('Command Name or ID', 'bit-integrations'), true)
const domainField = field('domain_id', __('Domain Name or ID', 'bit-integrations'), true)
const domainNameField = field('domain', __('Domain Name', 'bit-integrations'), true)
const subdomainField = field('subdomain', __('Subdomain', 'bit-integrations'))
const sourceSiteField = field('source_site_id', __('New Source Site', 'bit-integrations'))
const recordField = field('record_id', __('Record Name or ID', 'bit-integrations'), true)
const recordValueField = label => field('value', label, true)
const refreshTimeField = field('ttl', __('Refresh Time (seconds)', 'bit-integrations'))

const copyFields = nameLabel => [
  siteField,
  field('name', nameLabel, true),
  field('slug', __('Link Name', 'bit-integrations')),
  field('description', __('Description', 'bit-integrations'))
]

export const fieldsByAction = {
  create_site: [
    siteNameField(true),
    field('user_name', __('Admin Username', 'bit-integrations')),
    field('plugins', __('Plugins from WordPress.org', 'bit-integrations')),
    field('themes', __('Themes from WordPress.org', 'bit-integrations')),
    field('expiry_hours', __('Expire After (hours)', 'bit-integrations'))
  ],
  create_site_from_template: [siteNameField(false)],
  create_site_from_snapshot: [siteNameField(false)],
  clone_site: [siteField, newSiteNameField],
  update_site: [
    siteField,
    field('label', __('Label', 'bit-integrations')),
    field('description', __('Description', 'bit-integrations')),
    field('memory_limit', __('PHP Memory Limit (64 to 1024 MB)', 'bit-integrations')),
    field('max_execution_time', __('Longest Script Time (30 to 300 seconds)', 'bit-integrations')),
    field('max_input_time', __('Longest Upload Time (60 to 120 seconds)', 'bit-integrations')),
    field('max_input_vars', __('Most Form Fields (1000 to 10000)', 'bit-integrations')),
    field('upload_max_filesize', __('Largest Upload Size (64 to 512 MB)', 'bit-integrations')),
    field('post_max_size', __('Largest Form Size (64 to 512 MB)', 'bit-integrations'))
  ],
  set_site_type: [siteField],
  change_site_plan: [siteField],
  install_plugins_themes: [
    siteField,
    field('plugin_slugs', __('Plugins from WordPress.org', 'bit-integrations')),
    field('theme_slugs', __('Themes from WordPress.org', 'bit-integrations')),
    field('plugin_urls', __('Plugin ZIP Links', 'bit-integrations')),
    field('theme_urls', __('Theme ZIP Links', 'bit-integrations'))
  ],
  clear_site_cache: [siteField],
  delete_site: [siteField],
  create_staging_site: [siteField],
  reset_staging_site: [siteField],
  delete_staging_site: [siteField],
  create_backup: [siteField],
  restore_backup: [siteField, backupField],
  restore_backup_to_new_site: [siteField, backupField],
  reset_backup_settings: [siteField],
  delete_backup: [siteField, backupField],
  add_ssh_key: [
    field('label', __('Key Name', 'bit-integrations'), true),
    field('ssh_key', __('Public Key', 'bit-integrations'), true)
  ],
  add_ssh_key_to_site: [siteField],
  remove_ssh_key_from_site: [siteField],
  set_ssh_access: [siteField],
  set_sftp_access: [siteField],
  delete_ssh_key: [field('ssh_key_id', __('Key Name or ID', 'bit-integrations'), true)],
  create_snapshot: copyFields(__('Snapshot Name', 'bit-integrations')),
  sync_snapshot: [snapshotField, sourceSiteField],
  set_snapshot_auto_sync: [snapshotField],
  convert_sandbox_site: [siteField],
  delete_snapshot: [snapshotField],
  create_template: copyFields(__('Template Name', 'bit-integrations')),
  sync_template: [templateField, sourceSiteField],
  set_template_auto_sync: [templateField],
  delete_template: [templateField],
  run_command: [siteField],
  create_command: [field('name', __('Command Name', 'bit-integrations'), true)],
  update_command: [commandField, field('name', __('New Command Name', 'bit-integrations'), true)],
  import_command: [],
  delete_command: [commandField],
  add_tag_to_site: [
    siteField,
    field('tag_name', __('Tag Name', 'bit-integrations'), true),
    field('color_code', __('Color (for example #15B881)', 'bit-integrations'))
  ],
  replace_site_tags: [siteField],
  connect_domain: [domainNameField],
  link_domain_to_site: [domainField, siteField, subdomainField],
  map_domain_to_site: [siteField, domainNameField],
  set_primary_domain: [domainField, subdomainField],
  unlink_domain_from_site: [domainField, subdomainField],
  disconnect_domain: [domainField],
  add_dns_record: [
    domainField,
    recordValueField(__('Value', 'bit-integrations')),
    field('priority', __('Priority', 'bit-integrations'), true, ['MX', 'SRV']),
    field('weight', __('Weight', 'bit-integrations'), true, ['SRV']),
    field('port', __('Port', 'bit-integrations'), true, ['SRV']),
    field('name', __('Record Name', 'bit-integrations')),
    refreshTimeField
  ],
  update_dns_record: [
    domainField,
    recordField,
    recordValueField(__('New Value', 'bit-integrations')),
    refreshTimeField,
    field('priority', __('Priority', 'bit-integrations'), false, ['MX', 'SRV'])
  ],
  delete_dns_record: [domainField, recordField]
}

const onOffOptions = [
  { label: __('On', 'bit-integrations'), value: 'true' },
  { label: __('Off', 'bit-integrations'), value: 'false' }
]

const planSelect = (label, required) => ({
  key: 'plan_id',
  label,
  required,
  source: 'plans'
})

const sitePlanSelect = planSelect(__('Site Plan', 'bit-integrations'), false)

const sshKeySelect = {
  key: 'ssh_key_id',
  label: __('SSH Key', 'bit-integrations'),
  required: true,
  source: 'sshKeys'
}

const accessSelect = {
  key: 'status',
  label: __('Access', 'bit-integrations'),
  options: onOffOptions,
  required: true
}

const autoSyncSelects = [
  {
    key: 'auto_sync',
    label: __('Automatic Sync', 'bit-integrations'),
    options: onOffOptions,
    required: true
  },
  {
    key: 'auto_sync_frequency',
    label: __('How Often', 'bit-integrations'),
    options: [
      { label: __('Every day', 'bit-integrations'), value: 'daily' },
      { label: __('Every week', 'bit-integrations'), value: 'weekly' },
      { label: __('Every month', 'bit-integrations'), value: 'monthly' }
    ],
    required: true,
    when: { key: 'auto_sync', value: 'true' }
  }
]

const commandInput = {
  isText: true,
  key: 'command',
  label: __('WP-CLI Command', 'bit-integrations'),
  placeholder: 'wp plugin update --all',
  required: true
}

const domainTypeSelect = {
  key: 'domain_type',
  label: __('Use This Domain As', 'bit-integrations'),
  options: [
    { label: __('Main address of the site', 'bit-integrations'), value: 'primary' },
    { label: __('Extra address that opens the same site', 'bit-integrations'), value: 'alias' }
  ]
}

const recordTypeSelect = {
  key: 'record_type',
  label: __('Record Type', 'bit-integrations'),
  options: [
    { label: __('A (IPv4 address)', 'bit-integrations'), value: 'A' },
    { label: __('AAAA (IPv6 address)', 'bit-integrations'), value: 'AAAA' },
    { label: __('CNAME (another host name)', 'bit-integrations'), value: 'CNAME' },
    { label: __('MX (email server)', 'bit-integrations'), value: 'MX' },
    { label: __('TXT (text)', 'bit-integrations'), value: 'TXT' },
    { label: __('NS (nameserver)', 'bit-integrations'), value: 'NS' },
    { label: __('CAA (SSL certificate rule)', 'bit-integrations'), value: 'CAA' },
    { label: __('SRV (service address)', 'bit-integrations'), value: 'SRV' },
    { label: __('Redirect (another address)', 'bit-integrations'), value: 'Redirect' }
  ],
  required: true
}

export const selectsByAction = {
  create_site: [sitePlanSelect],
  create_site_from_template: [
    {
      key: 'template_slug',
      label: __('Template', 'bit-integrations'),
      required: true,
      source: 'templates',
      valueKey: 'slug'
    },
    sitePlanSelect
  ],
  create_site_from_snapshot: [
    {
      key: 'snapshot_slug',
      label: __('Snapshot', 'bit-integrations'),
      required: true,
      source: 'snapshots',
      valueKey: 'slug'
    },
    sitePlanSelect
  ],
  clone_site: [sitePlanSelect],
  set_site_type: [
    {
      key: 'site_type',
      label: __('Site Type', 'bit-integrations'),
      options: [
        { label: __('Permanent', 'bit-integrations'), value: 'permanent' },
        { label: __('Temporary', 'bit-integrations'), value: 'temporary' }
      ],
      required: true
    }
  ],
  change_site_plan: [planSelect(__('New Site Plan', 'bit-integrations'), true)],
  add_ssh_key_to_site: [sshKeySelect],
  remove_ssh_key_from_site: [sshKeySelect],
  set_ssh_access: [accessSelect],
  set_sftp_access: [accessSelect],
  create_snapshot: [planSelect(__('Plan for New Sites', 'bit-integrations'), true)],
  set_snapshot_auto_sync: autoSyncSelects,
  convert_sandbox_site: [
    {
      key: 'snapshot_id',
      label: __('Snapshot', 'bit-integrations'),
      required: true,
      source: 'snapshots'
    }
  ],
  set_template_auto_sync: autoSyncSelects,
  run_command: [
    {
      key: 'command_id',
      label: __('Command', 'bit-integrations'),
      required: true,
      source: 'commands'
    }
  ],
  create_command: [commandInput],
  update_command: [commandInput],
  import_command: [
    {
      key: 'command_library_id',
      label: __('Library Command', 'bit-integrations'),
      required: true,
      source: 'libraryCommands'
    }
  ],
  replace_site_tags: [
    {
      key: 'tag_ids',
      label: __('Tags', 'bit-integrations'),
      multi: true,
      required: true,
      source: 'tags'
    }
  ],
  link_domain_to_site: [domainTypeSelect],
  map_domain_to_site: [domainTypeSelect],
  add_dns_record: [recordTypeSelect],
  update_dns_record: [recordTypeSelect],
  delete_dns_record: [recordTypeSelect]
}

export const needsOptionalValue = ['install_plugins_themes', 'update_site']

export const selectKeys = [
  ...new Set(
    Object.values(selectsByAction)
      .flat()
      .map(select => select.key)
  )
]

export const dependentKeys = {
  auto_sync: ['auto_sync_frequency']
}

const keepSiteUtility = {
  checkbox: true,
  key: 'is_reserved',
  subTitle: __('The site does not expire', 'bit-integrations'),
  title: __('Keep the Site Permanently', 'bit-integrations'),
  value: 'true'
}

const phpSettingsUtility = {
  checkbox: true,
  key: 'sync_php_settings',
  subTitle: __('Copy the PHP settings from the source site too', 'bit-integrations'),
  title: __('Copy PHP Settings', 'bit-integrations'),
  value: 'true'
}

const versionUtilities = subTitle => [
  {
    key: 'wp_version',
    listKey: 'wordpress_versions',
    source: 'versions',
    subTitle,
    title: __('WordPress Version', 'bit-integrations')
  },
  {
    key: 'php_version',
    listKey: 'php_versions',
    source: 'versions',
    subTitle,
    title: __('PHP Version', 'bit-integrations')
  }
]

export const utilitiesByAction = {
  create_site: [
    keepSiteUtility,
    ...versionUtilities(
      __('If you do not select this, InstaWP uses the recommended version', 'bit-integrations')
    ),
    {
      key: 'configuration_id',
      source: 'presets',
      subTitle: __('Use a configuration that you saved in InstaWP', 'bit-integrations'),
      title: __('Saved Configuration', 'bit-integrations')
    }
  ],
  create_site_from_template: [keepSiteUtility],
  create_site_from_snapshot: [keepSiteUtility],
  clone_site: [keepSiteUtility],
  update_site: [
    ...versionUtilities(__('Select a version only to change it', 'bit-integrations')),
    {
      key: 'search_engine_indexing',
      options: onOffOptions,
      subTitle: __('Let search engines show the site', 'bit-integrations'),
      title: __('Search Engine Visibility', 'bit-integrations')
    },
    {
      key: 'wp_auto_update_core',
      options: onOffOptions,
      subTitle: __('Update WordPress automatically', 'bit-integrations'),
      title: __('Automatic WordPress Updates', 'bit-integrations')
    },
    {
      key: 'wp_debug',
      options: onOffOptions,
      subTitle: __('Record the errors of the site for a developer', 'bit-integrations'),
      title: __('WordPress Debug Mode', 'bit-integrations')
    }
  ],
  sync_snapshot: [phpSettingsUtility],
  set_snapshot_auto_sync: [phpSettingsUtility],
  create_template: [
    {
      checkbox: true,
      key: 'instant_template',
      subTitle: __('New sites start faster. This costs more', 'bit-integrations'),
      title: __('Keep Sites Ready', 'bit-integrations'),
      value: 'true'
    },
    {
      checkbox: true,
      key: 'mark_as_public',
      subTitle: __('Let other people use this template', 'bit-integrations'),
      title: __('Share the Template', 'bit-integrations'),
      value: 'true'
    }
  ],
  sync_template: [phpSettingsUtility],
  set_template_auto_sync: [phpSettingsUtility]
}

const siteNote = __(
  'Map the address of the site, for example <b>https://example.com</b>.',
  'bit-integrations'
)
const liveSiteNote = __(
  'Map the address of the live site. Do not map the staging site.',
  'bit-integrations'
)
const siteNameNote = __(
  'Use 3 to 30 letters, numbers or hyphens in the site name. InstaWP uses it in the site address.',
  'bit-integrations'
)
const optionalSiteNameNote = __(
  'If you do not map a site name, InstaWP creates one.',
  'bit-integrations'
)
const priceNote = __(
  '<b>InstaWP can charge you for each new site.</b> The plan sets the price.',
  'bit-integrations'
)
const cheapestPlanNote = __(
  'If you do not select a plan, InstaWP uses the cheapest paid plan.',
  'bit-integrations'
)
const passwordNote = __(
  'The log hides passwords. Open the site in InstaWP to see its login details.',
  'bit-integrations'
)
const backgroundNote = __(
  'InstaWP does this in the background. It can take some minutes.',
  'bit-integrations'
)
const backupNote = __(
  'Map a backup ID, or use the custom value <b>latest</b> or <b>oldest</b>.',
  'bit-integrations'
)
const wordpressOrgNote = __(
  'Use the name from the page address on wordpress.org, for example <b>contact-form-7</b>. Separate many names with commas.',
  'bit-integrations'
)
const linkNameNote = __(
  'InstaWP uses the link name in the share link. If you do not map it, InstaWP uses the name.',
  'bit-integrations'
)
const sourceSiteNote = __(
  'Map <b>New Source Site</b> only to copy from a different site.',
  'bit-integrations'
)
const automaticSyncNote = __(
  'InstaWP copies the source site on a schedule. It also starts one sync now.',
  'bit-integrations'
)
const commandNote = __(
  'To use a form value, add a name in braces, for example <b>{{user_email}}</b>. Set the value in the action <b>Run Command on Site</b>.',
  'bit-integrations'
)
const commandNameNote = __('Use up to 50 characters in the command name.', 'bit-integrations')
const subdomainNote = __(
  'Map only the first part of a subdomain, for example <b>blog</b> for blog.example.com. For the full domain, do not map it.',
  'bit-integrations'
)
const mainAddressNote = __(
  'If you do not select a use, the domain becomes the main address of the site.',
  'bit-integrations'
)
const recordNameNote = __(
  'Map the name of the record, for example <b>blog</b>. Use <b>@</b> for the full domain.',
  'bit-integrations'
)
const cannotUndoNote = __('<b>You cannot undo this.</b>', 'bit-integrations')

const notes = (...lines) => lines.join('<br/>')

export const notesByAction = {
  create_site: notes(priceNote, cheapestPlanNote, siteNameNote, wordpressOrgNote, passwordNote),
  create_site_from_template: notes(
    priceNote,
    __('If you do not select a plan, InstaWP uses the plan of the template.', 'bit-integrations'),
    optionalSiteNameNote,
    passwordNote
  ),
  create_site_from_snapshot: notes(priceNote, cheapestPlanNote, optionalSiteNameNote, passwordNote),
  clone_site: notes(priceNote, cheapestPlanNote, siteNote, siteNameNote),
  update_site: notes(
    siteNote,
    __('Map or select at least one value to change. The other values stay the same.', 'bit-integrations')
  ),
  set_site_type: notes(
    siteNote,
    __('A temporary site expires. A permanent site stays until you delete it.', 'bit-integrations')
  ),
  change_site_plan: notes(
    __('<b>A plan change also changes the price of the site.</b>', 'bit-integrations'),
    siteNote
  ),
  install_plugins_themes: notes(
    siteNote,
    __('Map at least one plugin or theme.', 'bit-integrations'),
    wordpressOrgNote,
    __('ZIP links need an InstaWP plan with advanced settings.', 'bit-integrations'),
    backgroundNote
  ),
  clear_site_cache: siteNote,
  delete_site: notes(
    __('<b>This deletes the site with all its files and its database.</b>', 'bit-integrations'),
    siteNote
  ),
  create_staging_site: notes(
    liveSiteNote,
    __('The site needs the Pro plan of InstaWP or a higher plan.', 'bit-integrations'),
    __('A site can have only one staging site.', 'bit-integrations'),
    backgroundNote
  ),
  reset_staging_site: notes(
    `${__(
      '<b>This replaces the staging site with a new copy of the live site.</b>',
      'bit-integrations'
    )} ${cannotUndoNote}`,
    liveSiteNote
  ),
  delete_staging_site: notes(
    __(
      '<b>This deletes the staging site with all its content.</b> The live site does not change.',
      'bit-integrations'
    ),
    liveSiteNote
  ),
  create_backup: notes(siteNote, backgroundNote),
  restore_backup: notes(
    `${__(
      '<b>This replaces all files and the database of the site with the backup.</b>',
      'bit-integrations'
    )} ${cannotUndoNote}`,
    siteNote,
    backupNote,
    backgroundNote
  ),
  restore_backup_to_new_site: notes(
    __(
      '<b>This creates a new site.</b> It has the same plan and price as the old site.',
      'bit-integrations'
    ),
    siteNote,
    backupNote,
    backgroundNote
  ),
  reset_backup_settings: notes(
    __('The site gets the backup settings of its plan again.', 'bit-integrations'),
    siteNote
  ),
  delete_backup: notes(cannotUndoNote, siteNote, backupNote),
  add_ssh_key: __(
    'Map an RSA public key. It starts with <b>ssh-rsa</b>. Never use a private key.',
    'bit-integrations'
  ),
  add_ssh_key_to_site: siteNote,
  remove_ssh_key_from_site: siteNote,
  set_ssh_access: notes(siteNote, passwordNote),
  set_sftp_access: notes(siteNote, passwordNote),
  delete_ssh_key: __(
    'Remove this key from all sites first. InstaWP does not delete a key that a site uses.',
    'bit-integrations'
  ),
  create_snapshot: notes(
    siteNote,
    __('Use a name that no other snapshot has.', 'bit-integrations'),
    linkNameNote,
    backgroundNote
  ),
  sync_snapshot: notes(sourceSiteNote, backgroundNote),
  set_snapshot_auto_sync: automaticSyncNote,
  convert_sandbox_site: __(
    'Map the address of the sandbox site. Then select the snapshot that it uses.',
    'bit-integrations'
  ),
  delete_snapshot: notes(
    cannotUndoNote,
    __('The sites that you created from this snapshot stay.', 'bit-integrations')
  ),
  create_template: notes(
    siteNote,
    __('Use 3 or more characters in the name.', 'bit-integrations'),
    linkNameNote,
    backgroundNote
  ),
  sync_template: notes(sourceSiteNote, backgroundNote),
  set_template_auto_sync: automaticSyncNote,
  delete_template: notes(
    cannotUndoNote,
    __('The sites that you created from this template stay.', 'bit-integrations')
  ),
  run_command: notes(
    siteNote,
    __('If the command needs values, they show as fields above.', 'bit-integrations'),
    __('The values cannot contain spaces, quotes or most symbols.', 'bit-integrations'),
    backgroundNote
  ),
  create_command: notes(commandNameNote, commandNote),
  update_command: notes(
    __('Map the name of the command as InstaWP shows it.', 'bit-integrations'),
    commandNameNote,
    commandNote
  ),
  import_command: __('InstaWP adds this ready-made command to your saved commands.', 'bit-integrations'),
  delete_command: __('Map the name of the command as InstaWP shows it.', 'bit-integrations'),
  add_tag_to_site: notes(
    siteNote,
    __(
      'Use up to 20 letters, numbers, spaces, hyphens or underscores in the tag name.',
      'bit-integrations'
    ),
    __('If the tag is new, InstaWP creates it.', 'bit-integrations')
  ),
  replace_site_tags: notes(
    __(
      '<b>This removes the current tags of the site.</b> Then it adds the tags that you select.',
      'bit-integrations'
    ),
    siteNote
  ),
  connect_domain: __(
    'Map the full domain name, for example <b>example.com</b>. InstaWP then asks you to prove that you own it.',
    'bit-integrations'
  ),
  link_domain_to_site: notes(
    __(
      'Use this for a domain in your InstaWP account. For other domains, use the action <b>Map Domain to Site</b>.',
      'bit-integrations'
    ),
    siteNote,
    subdomainNote,
    mainAddressNote
  ),
  map_domain_to_site: notes(
    __(
      '<b>First point the DNS of your domain to the site.</b> If this action fails, wait 30 minutes and try again.',
      'bit-integrations'
    ),
    siteNote,
    mainAddressNote
  ),
  set_primary_domain: subdomainNote,
  unlink_domain_from_site: subdomainNote,
  disconnect_domain: __(
    '<b>All sites on this domain stop working on it immediately.</b> Your domain stays with the company where you bought it.',
    'bit-integrations'
  ),
  add_dns_record: notes(
    __('Map the IP address, host name or text of the record to <b>Value</b>.', 'bit-integrations'),
    __(
      'If you do not map a record name, InstaWP adds the record to the full domain.',
      'bit-integrations'
    )
  ),
  update_dns_record: recordNameNote,
  delete_dns_record: recordNameNote
}
