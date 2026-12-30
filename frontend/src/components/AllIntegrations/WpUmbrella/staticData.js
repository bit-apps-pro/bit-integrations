import { __ } from '../../../Utils/i18nwrap'

export const modules = [
  {
    name: 'optimize_project_database',
    label: __('Optimize Project Database', 'bit-integrations'),
    is_pro: true
  },
  {
    name: 'update_project_plugins',
    label: __('Update Project Plugins', 'bit-integrations'),
    is_pro: true
  },
  {
    name: 'update_project_themes',
    label: __('Update Project Themes', 'bit-integrations'),
    is_pro: true
  },
  { name: 'generate_report', label: __('Generate Report', 'bit-integrations'), is_pro: true },
  { name: 'create_custom_work', label: __('Create Custom Work', 'bit-integrations'), is_pro: true },
  { name: 'update_custom_work', label: __('Update Custom Work', 'bit-integrations'), is_pro: true },
  { name: 'delete_custom_work', label: __('Delete Custom Work', 'bit-integrations'), is_pro: true },
  { name: 'ignore_broken_link', label: __('Ignore Broken Link', 'bit-integrations'), is_pro: true },
  { name: 'create_label', label: __('Create Label', 'bit-integrations'), is_pro: true },
  { name: 'update_label', label: __('Update Label', 'bit-integrations'), is_pro: true },
  { name: 'delete_label', label: __('Delete Label', 'bit-integrations'), is_pro: true },
  { name: 'create_customer', label: __('Create Customer', 'bit-integrations'), is_pro: true },
  { name: 'update_customer', label: __('Update Customer', 'bit-integrations'), is_pro: true },
  { name: 'delete_customer', label: __('Delete Customer', 'bit-integrations'), is_pro: true }
]

const field = (key, label, required = false) => ({ key, label, required })

const customWorkIdField = field('custom_work_id', __('Work Name or ID', 'bit-integrations'), true)
const labelIdField = field('label_id', __('Label Name or ID', 'bit-integrations'), true)
const customerIdField = field('customer_id', __('Customer Email or ID', 'bit-integrations'), true)

const customWorkFields = (nameLabel, required) => [
  field('name', nameLabel, required),
  field('execution_date', __('Work Date', 'bit-integrations'), required),
  field('estimated_time', __('Estimated Time (number)', 'bit-integrations'), required),
  field('description', __('Description', 'bit-integrations'))
]

const labelFields = (nameLabel, required) => [
  field('name', nameLabel, required),
  field('description', __('Description', 'bit-integrations')),
  field('color', __('Color (for example #FF5733)', 'bit-integrations'))
]

const customerFields = (emailsLabel, required) => [
  field('firstname', __('First Name', 'bit-integrations'), required),
  field('lastname', __('Last Name', 'bit-integrations'), required),
  field('company_name', __('Company Name', 'bit-integrations'), required),
  field('emails', emailsLabel, required),
  field('website_url', __('Website URL', 'bit-integrations')),
  field('phone', __('Phone', 'bit-integrations'))
]

export const fieldsByAction = {
  optimize_project_database: [
    field('project_id', __('Website URL or Project ID', 'bit-integrations'), true)
  ],
  update_project_plugins: [],
  update_project_themes: [],
  generate_report: [
    field('start_date', __('Start Date', 'bit-integrations'), true),
    field('end_date', __('End Date', 'bit-integrations'), true),
    field('emails', __('Send the Report To (emails)', 'bit-integrations'))
  ],
  create_custom_work: customWorkFields(__('Work Name', 'bit-integrations'), true),
  update_custom_work: [
    customWorkIdField,
    ...customWorkFields(__('New Work Name', 'bit-integrations'), false)
  ],
  delete_custom_work: [customWorkIdField],
  ignore_broken_link: [
    field('link_id', __('Broken Link URL or ID', 'bit-integrations'), true),
    field('reason', __('Reason', 'bit-integrations'))
  ],
  create_label: labelFields(__('Label Name', 'bit-integrations'), true),
  update_label: [labelIdField, ...labelFields(__('New Label Name', 'bit-integrations'), false)],
  delete_label: [labelIdField],
  create_customer: customerFields(__('Emails', 'bit-integrations'), true),
  update_customer: [customerIdField, ...customerFields(__('New Emails', 'bit-integrations'), false)],
  delete_customer: [customerIdField]
}

const projectSelect = {
  key: 'project_id',
  label: __('Project (website)', 'bit-integrations'),
  required: true,
  source: 'projects'
}

const customerProjectsSelect = {
  key: 'project_ids',
  label: __('Projects (websites)', 'bit-integrations'),
  multi: true,
  source: 'projects'
}

const cleanupItemsSelect = {
  key: 'cleanup_items',
  label: __('Items to Clean', 'bit-integrations'),
  multi: true,
  options: [
    { label: __('Post revisions', 'bit-integrations'), value: 'post_revisions' },
    { label: __('Automatic drafts', 'bit-integrations'), value: 'auto_drafts' },
    { label: __('Posts in the trash', 'bit-integrations'), value: 'trashed_posts' },
    { label: __('Spam comments', 'bit-integrations'), value: 'spam_comments' },
    { label: __('Comments in the trash', 'bit-integrations'), value: 'trashed_comments' },
    { label: __('Expired temporary data', 'bit-integrations'), value: 'expired_transients' },
    { label: __('Database tables (optimize only)', 'bit-integrations'), value: 'tables' }
  ],
  required: true
}

const timeUnitSelect = required => ({
  key: 'estimated_time_unit',
  label: __('Time Unit', 'bit-integrations'),
  options: [
    { label: __('Minutes', 'bit-integrations'), value: 'MINUTES' },
    { label: __('Hours', 'bit-integrations'), value: 'HOURS' },
    { label: __('Days', 'bit-integrations'), value: 'DAYS' }
  ],
  required
})

const frequencyOptions = [
  { label: __('Every week', 'bit-integrations'), value: 'WEEKLY' },
  { label: __('Every month', 'bit-integrations'), value: 'MONTHLY' },
  { label: __('Every quarter', 'bit-integrations'), value: 'QUARTERLY' }
]

const scheduleSelects = options => [
  { key: 'frequency', label: __('Repeat This Work', 'bit-integrations'), options },
  {
    key: 'week_day',
    label: __('Day of the Week', 'bit-integrations'),
    options: [
      { label: __('Monday', 'bit-integrations'), value: 'MONDAY' },
      { label: __('Tuesday', 'bit-integrations'), value: 'TUESDAY' },
      { label: __('Wednesday', 'bit-integrations'), value: 'WEDNESDAY' },
      { label: __('Thursday', 'bit-integrations'), value: 'THURSDAY' },
      { label: __('Friday', 'bit-integrations'), value: 'FRIDAY' },
      { label: __('Saturday', 'bit-integrations'), value: 'SATURDAY' },
      { label: __('Sunday', 'bit-integrations'), value: 'SUNDAY' }
    ],
    required: true,
    when: { key: 'frequency', value: 'WEEKLY' }
  },
  {
    key: 'specific_day',
    label: __('Day of the Month', 'bit-integrations'),
    options: Array.from({ length: 31 }, (_, index) => ({
      label: String(index + 1),
      value: String(index + 1)
    })),
    required: true,
    when: { key: 'frequency', value: 'MONTHLY' }
  },
  {
    key: 'quarter',
    label: __('Quarter', 'bit-integrations'),
    options: [
      { label: __('Start of quarter 1', 'bit-integrations'), value: 'BEGIN_Q1' },
      { label: __('Start of quarter 2', 'bit-integrations'), value: 'BEGIN_Q2' },
      { label: __('Start of quarter 3', 'bit-integrations'), value: 'BEGIN_Q3' },
      { label: __('Start of quarter 4', 'bit-integrations'), value: 'BEGIN_Q4' }
    ],
    required: true,
    when: { key: 'frequency', value: 'QUARTERLY' }
  }
]

export const selectsByAction = {
  optimize_project_database: [cleanupItemsSelect],
  update_project_plugins: [
    projectSelect,
    {
      key: 'plugin_keys',
      label: __('Plugins', 'bit-integrations'),
      multi: true,
      required: true,
      source: 'plugins',
      when: { key: 'project_id' }
    }
  ],
  update_project_themes: [
    projectSelect,
    {
      key: 'theme_keys',
      label: __('Themes', 'bit-integrations'),
      multi: true,
      required: true,
      source: 'themes',
      when: { key: 'project_id' }
    }
  ],
  generate_report: [projectSelect],
  create_custom_work: [projectSelect, timeUnitSelect(true), ...scheduleSelects(frequencyOptions)],
  update_custom_work: [
    projectSelect,
    timeUnitSelect(false),
    ...scheduleSelects([
      { label: __('Do not repeat', 'bit-integrations'), value: 'NONE' },
      ...frequencyOptions
    ])
  ],
  delete_custom_work: [projectSelect],
  ignore_broken_link: [projectSelect],
  create_customer: [customerProjectsSelect],
  update_customer: [customerProjectsSelect]
}

export const selectKeys = [
  ...new Set(
    Object.values(selectsByAction)
      .flat()
      .map(select => select.key)
  )
]

export const dependentKeys = {
  frequency: ['week_day', 'specific_day', 'quarter'],
  project_id: ['plugin_keys', 'theme_keys']
}

const clearCacheUtility = {
  checkbox: true,
  key: 'clear_cache',
  subTitle: __('WP Umbrella clears the website cache after the action', 'bit-integrations'),
  title: __('Clear the Website Cache', 'bit-integrations'),
  value: 'true'
}

export const utilitiesByAction = {
  optimize_project_database: [clearCacheUtility],
  update_project_plugins: [
    {
      key: 'update_type',
      options: [
        {
          label: __('Quick update (no restore point)', 'bit-integrations'),
          value: 'QUICK_UPDATE'
        },
        {
          label: __('Safe update (goes back if the site breaks)', 'bit-integrations'),
          value: 'SAFE_UPDATE'
        },
        {
          label: __('Safe update, and I compare the screenshots', 'bit-integrations'),
          value: 'ADVANCED_SAFE_UPDATE:manual'
        },
        {
          label: __('Safe update, and go back if the screenshots differ', 'bit-integrations'),
          value: 'ADVANCED_SAFE_UPDATE:automatic'
        }
      ],
      subTitle: __('If you do not select this, WP Umbrella does a quick update', 'bit-integrations'),
      title: __('Update Type', 'bit-integrations')
    },
    clearCacheUtility
  ],
  update_project_themes: [clearCacheUtility]
}

const availableUpdateNote = __('An arrow (→) shows that an update is available.', 'bit-integrations')
const keepValuesNote = __(
  'Map only the values to change. The other values stay the same.',
  'bit-integrations'
)
const dateNote = __('Use a date such as <b>2026-01-31</b>.', 'bit-integrations')
const colorNote = __('If you do not map a color, WP Umbrella selects one.', 'bit-integrations')
const emailsNote = __('Separate many emails with commas.', 'bit-integrations')
const customWorkIdNote = __('Map the name of the work as WP Umbrella shows it.', 'bit-integrations')
const labelIdNote = __('Map the name of the label as WP Umbrella shows it.', 'bit-integrations')
const customerIdNote = __(
  'WP Umbrella calls a customer a client. Map the email of the client.',
  'bit-integrations'
)
const estimatedTimeNote = __(
  'Map a number to Estimated Time, for example <b>2</b>. Then select the Time Unit.',
  'bit-integrations'
)

const notes = (...lines) => lines.join('<br/>')

export const notesByAction = {
  optimize_project_database: notes(
    __('Map the URL of the website, for example <b>https://example.com</b>.', 'bit-integrations'),
    __('<b>WP Umbrella deletes these items permanently.</b> Make a backup first.', 'bit-integrations')
  ),
  update_project_plugins: availableUpdateNote,
  update_project_themes: availableUpdateNote,
  generate_report: notes(
    `${__('The project needs a report template.', 'bit-integrations')} <a href="https://app.wp-umbrella.com/report-templates" target="_blank" rel="noreferrer">${__(
      'Open the report templates',
      'bit-integrations'
    )}</a>.`,
    `${dateNote} ${__('The report can cover up to 366 days.', 'bit-integrations')}`,
    __(
      'If the report template has no recipient, map an email to <b>Send the Report To</b>.',
      'bit-integrations'
    ),
    emailsNote
  ),
  create_custom_work: notes(dateNote, estimatedTimeNote),
  update_custom_work: notes(customWorkIdNote, keepValuesNote, dateNote),
  delete_custom_work: notes(
    customWorkIdNote,
    __('If this work repeats, WP Umbrella also stops its schedule.', 'bit-integrations')
  ),
  ignore_broken_link: __('Map the URL of the broken link as WP Umbrella shows it.', 'bit-integrations'),
  create_label: colorNote,
  update_label: notes(labelIdNote, keepValuesNote),
  delete_label: labelIdNote,
  create_customer: notes(__('WP Umbrella calls a customer a client.', 'bit-integrations'), emailsNote),
  update_customer: notes(
    customerIdNote,
    keepValuesNote,
    __('If you select projects, select all the projects of this customer.', 'bit-integrations')
  ),
  delete_customer: customerIdNote
}
