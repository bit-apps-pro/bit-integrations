import { __ } from '../../../Utils/i18nwrap'

export const modules = [
  { name: 'create_redirect', label: __('Create Redirect', 'bit-integrations'), is_pro: true },
  { name: 'update_redirect', label: __('Update Redirect', 'bit-integrations'), is_pro: true },
  { name: 'enable_redirect', label: __('Enable Redirect', 'bit-integrations'), is_pro: true },
  { name: 'disable_redirect', label: __('Disable Redirect', 'bit-integrations'), is_pro: true },
  { name: 'reset_redirect_hits', label: __('Reset Redirect Hits', 'bit-integrations'), is_pro: true },
  { name: 'delete_redirect', label: __('Delete Redirect', 'bit-integrations'), is_pro: true },
  { name: 'create_group', label: __('Create Group', 'bit-integrations'), is_pro: true },
  { name: 'update_group', label: __('Update Group', 'bit-integrations'), is_pro: true },
  { name: 'enable_group', label: __('Enable Group', 'bit-integrations'), is_pro: true },
  { name: 'disable_group', label: __('Disable Group', 'bit-integrations'), is_pro: true },
  { name: 'delete_group', label: __('Delete Group', 'bit-integrations'), is_pro: true },
  { name: 'delete_redirect_logs', label: __('Delete Redirect Logs', 'bit-integrations'), is_pro: true },
  { name: 'delete_404_logs', label: __('Delete 404 Logs', 'bit-integrations'), is_pro: true }
]

export const redirectFormActions = ['create_redirect', 'update_redirect']

export const deleteLogActions = ['delete_redirect_logs', 'delete_404_logs']

export const moduleActions = ['create_group', 'update_group']

export const regexMatchTypes = ['referrer', 'agent', 'cookie', 'header']

export const redirectIdField = {
  key: 'redirect_id',
  label: __('Redirect ID', 'bit-integrations'),
  required: true
}

export const groupIdField = {
  key: 'group_id',
  label: __('Group ID', 'bit-integrations'),
  required: true
}

export const fieldsByAction = {
  enable_redirect: [redirectIdField],
  disable_redirect: [redirectIdField],
  reset_redirect_hits: [redirectIdField],
  delete_redirect: [redirectIdField],
  create_group: [{ key: 'name', label: __('Group Name', 'bit-integrations'), required: true }],
  update_group: [
    groupIdField,
    { key: 'name', label: __('Group Name', 'bit-integrations'), required: false }
  ],
  enable_group: [groupIdField],
  disable_group: [groupIdField],
  delete_group: [groupIdField]
}

export const fieldsByMatchType = {
  referrer: [{ key: 'match_referrer', label: __('Referrer', 'bit-integrations'), required: true }],
  agent: [{ key: 'match_user_agent', label: __('User Agent', 'bit-integrations'), required: true }],
  cookie: [
    { key: 'match_cookie_name', label: __('Cookie Name', 'bit-integrations'), required: true },
    { key: 'match_cookie_value', label: __('Cookie Value', 'bit-integrations'), required: true }
  ],
  header: [
    { key: 'match_header_name', label: __('Header Name', 'bit-integrations'), required: true },
    { key: 'match_header_value', label: __('Header Value', 'bit-integrations'), required: true }
  ],
  ip: [
    {
      key: 'match_ip',
      label: __('IP Addresses (separated by commas)', 'bit-integrations'),
      required: true
    }
  ],
  server: [{ key: 'match_server', label: __('Server', 'bit-integrations'), required: true }],
  language: [
    {
      key: 'match_language',
      label: __('Languages (separated by commas)', 'bit-integrations'),
      required: true
    }
  ],
  custom: [
    { key: 'match_filter', label: __('WordPress Filter Name', 'bit-integrations'), required: true }
  ]
}

export const fieldsByDeleteMode = {
  entry: [{ key: 'log_id', label: __('Log ID', 'bit-integrations'), required: true }],
  filtered: [
    { key: 'url', label: __('URL', 'bit-integrations'), required: false },
    { key: 'ip', label: __('IP Address', 'bit-integrations'), required: false },
    { key: 'domain', label: __('Domain', 'bit-integrations'), required: false },
    { key: 'user_agent', label: __('User Agent', 'bit-integrations'), required: false },
    { key: 'referrer', label: __('Referrer', 'bit-integrations'), required: false },
    { key: 'http_code', label: __('HTTP Code', 'bit-integrations'), required: false }
  ]
}

export const moduleOptions = [
  { label: 'WordPress', value: '1' },
  { label: 'Apache', value: '2' },
  { label: 'Nginx', value: '3' }
]

export const matchTypeOptions = [
  { label: __('URL Only', 'bit-integrations'), value: 'url' },
  { label: __('URL and Login Status', 'bit-integrations'), value: 'login' },
  { label: __('URL and Role', 'bit-integrations'), value: 'role' },
  { label: __('URL and Referrer', 'bit-integrations'), value: 'referrer' },
  { label: __('URL and User Agent', 'bit-integrations'), value: 'agent' },
  { label: __('URL and Cookie', 'bit-integrations'), value: 'cookie' },
  { label: __('URL and IP Address', 'bit-integrations'), value: 'ip' },
  { label: __('URL and Server', 'bit-integrations'), value: 'server' },
  { label: __('URL and HTTP Header', 'bit-integrations'), value: 'header' },
  { label: __('URL and Custom Filter', 'bit-integrations'), value: 'custom' },
  { label: __('URL and WordPress Page Type (404)', 'bit-integrations'), value: 'page' },
  { label: __('URL and Language', 'bit-integrations'), value: 'language' }
]

export const actionTypeOptions = [
  { label: __('Redirect to URL', 'bit-integrations'), value: 'url' },
  { label: __('Redirect to Random Post', 'bit-integrations'), value: 'random' },
  { label: __('Pass-Through', 'bit-integrations'), value: 'pass' },
  { label: __('Error (404)', 'bit-integrations'), value: 'error' },
  { label: __('Do Nothing (Ignore)', 'bit-integrations'), value: 'nothing' }
]

const redirectCodeOptions = [
  { label: __('301 - Moved Permanently', 'bit-integrations'), value: '301' },
  { label: __('302 - Found', 'bit-integrations'), value: '302' },
  { label: __('303 - See Other', 'bit-integrations'), value: '303' },
  { label: __('304 - Not Modified', 'bit-integrations'), value: '304' },
  { label: __('307 - Temporary Redirect', 'bit-integrations'), value: '307' },
  { label: __('308 - Permanent Redirect', 'bit-integrations'), value: '308' }
]

const errorCodeOptions = [
  { label: __('400 - Bad Request', 'bit-integrations'), value: '400' },
  { label: __('401 - Unauthorized', 'bit-integrations'), value: '401' },
  { label: __('403 - Forbidden', 'bit-integrations'), value: '403' },
  { label: __('404 - Not Found', 'bit-integrations'), value: '404' },
  { label: __('410 - Gone', 'bit-integrations'), value: '410' },
  { label: __("418 - I'm a Teapot", 'bit-integrations'), value: '418' },
  { label: __('451 - Unavailable for Legal Reasons', 'bit-integrations'), value: '451' },
  { label: __('500 - Internal Server Error', 'bit-integrations'), value: '500' },
  { label: __('501 - Not Implemented', 'bit-integrations'), value: '501' },
  { label: __('502 - Bad Gateway', 'bit-integrations'), value: '502' },
  { label: __('503 - Service Unavailable', 'bit-integrations'), value: '503' },
  { label: __('504 - Gateway Timeout', 'bit-integrations'), value: '504' }
]

export const httpCodeOptionsByActionType = {
  url: redirectCodeOptions,
  random: redirectCodeOptions,
  error: errorCodeOptions
}

export const defaultHttpCodes = { url: '301', random: '301', error: '404' }

export const queryParameterOptions = [
  { label: __('Exact Match in Any Order', 'bit-integrations'), value: 'exact' },
  { label: __('Exact Match in the Same Order', 'bit-integrations'), value: 'exactorder' },
  { label: __('Ignore All Parameters', 'bit-integrations'), value: 'ignore' },
  { label: __('Ignore and Pass Parameters to the Target', 'bit-integrations'), value: 'pass' }
]

export const deleteModeOptions = [
  { label: __('One Entry', 'bit-integrations'), value: 'entry' },
  { label: __('Entries That Match Filters', 'bit-integrations'), value: 'filtered' },
  { label: __('All Entries', 'bit-integrations'), value: 'all' }
]

export const requestMethodOptions = [
  'GET',
  'HEAD',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'OPTIONS',
  'CONNECT',
  'TRACE'
].map(method => ({ label: method, value: method }))

const regexUtility = {
  key: 'selected_is_regex',
  value: 'yes',
  title: __('Regular Expression', 'bit-integrations'),
  subTitle: __('Use the source URL as a pattern', 'bit-integrations')
}

const matchRegexUtility = {
  key: 'selected_match_is_regex',
  value: 'yes',
  title: __('Condition Is a Pattern', 'bit-integrations'),
  subTitle: __('Use the match condition as a regular expression', 'bit-integrations')
}

const matchCaseUtility = {
  key: 'selected_ignore_case',
  value: 'no',
  title: __('Match Case', 'bit-integrations'),
  subTitle: __('See /Page and /page as different URLs', 'bit-integrations')
}

const matchSlashUtility = {
  key: 'selected_ignore_trailing_slash',
  value: 'no',
  title: __('Match Trailing Slash', 'bit-integrations'),
  subTitle: __('See /page and /page/ as different URLs', 'bit-integrations')
}

const excludeLogsUtility = {
  key: 'selected_exclude_from_logs',
  value: 'yes',
  title: __('Exclude from Logs', 'bit-integrations'),
  subTitle: __('Do not log visits to this redirect', 'bit-integrations')
}

export const createRedirectUtilities = [
  regexUtility,
  matchRegexUtility,
  matchCaseUtility,
  matchSlashUtility,
  excludeLogsUtility,
  {
    key: 'selected_status',
    value: 'disabled',
    title: __('Create as Disabled', 'bit-integrations'),
    subTitle: __('Do not start the redirect now', 'bit-integrations')
  }
]

export const updateRedirectUtilities = [
  regexUtility,
  {
    key: 'selected_is_regex',
    value: 'no',
    title: __('Plain URL', 'bit-integrations'),
    subTitle: __('Do not use the source URL as a pattern', 'bit-integrations')
  },
  matchRegexUtility,
  {
    key: 'selected_match_is_regex',
    value: 'no',
    title: __('Condition Is Plain Text', 'bit-integrations'),
    subTitle: __('Do not use the match condition as a regular expression', 'bit-integrations')
  },
  matchCaseUtility,
  {
    key: 'selected_ignore_case',
    value: 'yes',
    title: __('Ignore Case', 'bit-integrations'),
    subTitle: __('See /Page and /page as the same URL', 'bit-integrations')
  },
  matchSlashUtility,
  {
    key: 'selected_ignore_trailing_slash',
    value: 'yes',
    title: __('Ignore Trailing Slash', 'bit-integrations'),
    subTitle: __('See /page and /page/ as the same URL', 'bit-integrations')
  },
  excludeLogsUtility,
  {
    key: 'selected_exclude_from_logs',
    value: 'no',
    title: __('Include in Logs', 'bit-integrations'),
    subTitle: __('Log visits to this redirect', 'bit-integrations')
  }
]

export const createGroupUtilities = [
  {
    key: 'selected_status',
    value: 'disabled',
    title: __('Create as Disabled', 'bit-integrations'),
    subTitle: __('Do not start the group now', 'bit-integrations')
  }
]

export const deleteLogUtilities = [
  {
    key: 'selected_url_match',
    value: 'exact',
    title: __('Match the Full URL', 'bit-integrations'),
    subTitle: __('Delete only entries with exactly the mapped URL', 'bit-integrations')
  }
]

const redirectIdNote = __(
  'Map the redirect ID from a Redirection trigger. To use one redirect, select Custom and enter its ID.',
  'bit-integrations'
)

const groupIdNote = __(
  'Map the group ID from a Redirection trigger. To use one group, select Custom and enter its ID.',
  'bit-integrations'
)

export const actionNotes = {
  create_redirect: [
    __(
      'Use a relative source URL, for example /old-page. The target URL can be relative or full.',
      'bit-integrations'
    ),
    __(
      'Redirection checks lower positions first. Without a position, the redirect goes to the end of the group.',
      'bit-integrations'
    )
  ],
  update_redirect: [
    redirectIdNote,
    __(
      'A field, an option or a utility that you do not set keeps its current value.',
      'bit-integrations'
    )
  ],
  enable_redirect: [redirectIdNote],
  disable_redirect: [redirectIdNote],
  reset_redirect_hits: [redirectIdNote],
  delete_redirect: [
    redirectIdNote,
    __('This action permanently deletes the redirect.', 'bit-integrations')
  ],
  create_group: [__('Redirection uses only the first 50 characters of the name.', 'bit-integrations')],
  update_group: [
    groupIdNote,
    __('A name or a module that you do not set keeps its current value.', 'bit-integrations')
  ],
  enable_group: [
    groupIdNote,
    __('This action also enables all redirects in the group.', 'bit-integrations')
  ],
  disable_group: [
    groupIdNote,
    __('This action also disables all redirects in the group.', 'bit-integrations')
  ],
  delete_group: [
    groupIdNote,
    __('This action permanently deletes the group and all its redirects.', 'bit-integrations')
  ],
  delete_redirect_logs: [
    __('This action permanently deletes log entries.', 'bit-integrations'),
    __('If a mapped filter has no value, the action stops and deletes nothing.', 'bit-integrations'),
    __(
      'Filters also find a part of a value. For example, example.com also finds shop.example.com.',
      'bit-integrations'
    )
  ],
  delete_404_logs: [
    __('This action permanently deletes log entries.', 'bit-integrations'),
    __('If a mapped filter has no value, the action stops and deletes nothing.', 'bit-integrations'),
    __(
      'Filters also find a part of a value. For example, example.com also finds shop.example.com.',
      'bit-integrations'
    )
  ]
}
