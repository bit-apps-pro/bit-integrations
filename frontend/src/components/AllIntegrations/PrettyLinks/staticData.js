import { __ } from '../../../Utils/i18nwrap'

export const modules = [
  { name: 'create_link', label: __('Create Link', 'bit-integrations'), is_pro: true },
  { name: 'update_link', label: __('Update Link', 'bit-integrations'), is_pro: true },
  { name: 'duplicate_link', label: __('Duplicate Link', 'bit-integrations'), is_pro: true },
  { name: 'trash_link', label: __('Move Link to Trash', 'bit-integrations'), is_pro: true },
  { name: 'restore_link', label: __('Restore Link from Trash', 'bit-integrations'), is_pro: true },
  { name: 'delete_link', label: __('Delete Link Permanently', 'bit-integrations'), is_pro: true },
  { name: 'reset_link_clicks', label: __('Reset Link Clicks', 'bit-integrations'), is_pro: true },
  { name: 'delete_old_clicks', label: __('Delete Old Clicks', 'bit-integrations'), is_pro: true }
]

const linkIdField = { key: 'link_id', label: __('Link ID', 'bit-integrations'), required: true }

export const fieldsByAction = {
  create_link: [
    { key: 'url', label: __('Target URL', 'bit-integrations'), required: true },
    { key: 'slug', label: __('Slug', 'bit-integrations'), required: false },
    { key: 'name', label: __('Name', 'bit-integrations'), required: false },
    { key: 'description', label: __('Notes', 'bit-integrations'), required: false }
  ],
  update_link: [
    linkIdField,
    { key: 'url', label: __('Target URL', 'bit-integrations'), required: false },
    { key: 'slug', label: __('Slug', 'bit-integrations'), required: false },
    { key: 'name', label: __('Name', 'bit-integrations'), required: false },
    { key: 'description', label: __('Notes', 'bit-integrations'), required: false }
  ],
  duplicate_link: [
    linkIdField,
    { key: 'slug', label: __('New Slug', 'bit-integrations'), required: false },
    { key: 'name', label: __('New Name', 'bit-integrations'), required: false }
  ],
  trash_link: [linkIdField],
  restore_link: [linkIdField],
  delete_link: [linkIdField],
  reset_link_clicks: [linkIdField],
  delete_old_clicks: [
    { key: 'days', label: __('Older Than (Days)', 'bit-integrations'), required: true }
  ]
}

export const linkFormActions = ['create_link', 'update_link']

export const yesNoOptions = [
  { label: __('Yes', 'bit-integrations'), value: 'yes' },
  { label: __('No', 'bit-integrations'), value: 'no' }
]

export const yesNoSettings = [
  {
    confKey: 'selectedNofollow',
    label: __('Nofollow', 'bit-integrations'),
    hint: __('Tells search engines not to follow this link.', 'bit-integrations')
  },
  {
    confKey: 'selectedSponsored',
    label: __('Sponsored', 'bit-integrations'),
    hint: __('Tells search engines that this is a paid link or an affiliate link.', 'bit-integrations')
  },
  {
    confKey: 'selectedTracking',
    label: __('Tracking', 'bit-integrations'),
    hint: __('Records each click on this link.', 'bit-integrations')
  },
  {
    confKey: 'selectedParamForwarding',
    label: __('Forward Query Parameters', 'bit-integrations'),
    hint: __('Adds the query parameters of the short URL to the target URL.', 'bit-integrations')
  },
  {
    confKey: 'selectedNewWindow',
    label: __('Open in New Tab', 'bit-integrations'),
    hint: __('Applies when you add this link to a post or a page.', 'bit-integrations')
  }
]

export const selectedKeys = ['selectedRedirectType', ...yesNoSettings.map(({ confKey }) => confKey)]

const linkIdNote = __(
  'You can find the link ID in the address of the link edit page. To use one fixed link, select Custom and type the ID.',
  'bit-integrations'
)

const slugNote = __(
  'The slug is the path after the site address, for example my-offer. Do not start it with a slash.',
  'bit-integrations'
)

export const actionNotes = {
  create_link: [
    __('Target URL must start with http:// or https://.', 'bit-integrations'),
    slugNote,
    __(
      'Without a slug, Pretty Links generates one. Without a name, it uses the title of the target page.',
      'bit-integrations'
    ),
    __('Empty settings use the default settings of Pretty Links.', 'bit-integrations')
  ],
  update_link: [
    linkIdNote,
    __('Empty fields and empty settings do not change the link.', 'bit-integrations'),
    __('A new slug changes the short URL. The old short URL no longer works.', 'bit-integrations'),
    slugNote
  ],
  duplicate_link: [
    linkIdNote,
    __(
      'Without a new slug, Pretty Links adds -copy to the current slug. Without a new name, it adds (copy) to the current name.',
      'bit-integrations'
    ),
    slugNote
  ],
  trash_link: [
    linkIdNote,
    __('The short URL does not work while the link is in the trash.', 'bit-integrations')
  ],
  restore_link: [linkIdNote, __('The link must be in the trash.', 'bit-integrations')],
  delete_link: [
    __('This action deletes the link permanently. You cannot undo this action.', 'bit-integrations'),
    linkIdNote
  ],
  reset_link_clicks: [
    __(
      'This action deletes all clicks of the link and sets its counts to zero. You cannot undo this action.',
      'bit-integrations'
    ),
    linkIdNote
  ],
  delete_old_clicks: [
    __('This action deletes old clicks of all links. You cannot undo this action.', 'bit-integrations'),
    __(
      'Map a number of days, for example 90. To use a fixed number, select Custom and type it.',
      'bit-integrations'
    ),
    __('This action needs the Normal or Extended tracking mode of Pretty Links.', 'bit-integrations')
  ]
}
