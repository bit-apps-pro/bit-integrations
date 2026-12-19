import { __ } from '../../../Utils/i18nwrap'

export const modules = [
  { name: 'create_snippet', label: __('Create Snippet', 'bit-integrations'), is_pro: true },
  { name: 'update_snippet', label: __('Update Snippet', 'bit-integrations'), is_pro: true },
  { name: 'duplicate_snippet', label: __('Duplicate Snippet', 'bit-integrations'), is_pro: true },
  { name: 'activate_snippet', label: __('Activate Snippet', 'bit-integrations'), is_pro: true },
  { name: 'deactivate_snippet', label: __('Deactivate Snippet', 'bit-integrations'), is_pro: true },
  { name: 'lock_snippet', label: __('Lock Snippet', 'bit-integrations'), is_pro: true },
  { name: 'unlock_snippet', label: __('Unlock Snippet', 'bit-integrations'), is_pro: true },
  { name: 'trash_snippet', label: __('Move Snippet to Trash', 'bit-integrations'), is_pro: true },
  {
    name: 'restore_snippet',
    label: __('Restore Snippet from Trash', 'bit-integrations'),
    is_pro: true
  },
  {
    name: 'delete_snippet',
    label: __('Delete Snippet Permanently', 'bit-integrations'),
    is_pro: true
  },
  { name: 'add_tags', label: __('Add Tags to Snippet', 'bit-integrations'), is_pro: true },
  { name: 'remove_tags', label: __('Remove Tags from Snippet', 'bit-integrations'), is_pro: true }
]

export const snippetIdField = {
  key: 'snippet_id',
  label: __('Snippet ID', 'bit-integrations'),
  required: true
}

const snippetDetailFields = [
  { key: 'description', label: __('Description', 'bit-integrations'), required: false },
  { key: 'tags', label: __('Tags', 'bit-integrations'), required: false },
  { key: 'priority', label: __('Priority', 'bit-integrations'), required: false }
]

export const fieldsByAction = {
  create_snippet: [
    { key: 'name', label: __('Name', 'bit-integrations'), required: true },
    { key: 'code', label: __('Code', 'bit-integrations'), required: true },
    ...snippetDetailFields
  ],
  update_snippet: [
    snippetIdField,
    { key: 'name', label: __('Name', 'bit-integrations'), required: false },
    { key: 'code', label: __('Code', 'bit-integrations'), required: false },
    ...snippetDetailFields
  ],
  duplicate_snippet: [
    snippetIdField,
    { key: 'name', label: __('New Snippet Name', 'bit-integrations'), required: false }
  ],
  activate_snippet: [snippetIdField],
  deactivate_snippet: [snippetIdField],
  lock_snippet: [snippetIdField],
  unlock_snippet: [snippetIdField],
  trash_snippet: [snippetIdField],
  restore_snippet: [snippetIdField],
  delete_snippet: [snippetIdField],
  add_tags: [snippetIdField, { key: 'tags', label: __('Tags', 'bit-integrations'), required: true }],
  remove_tags: [snippetIdField, { key: 'tags', label: __('Tags', 'bit-integrations'), required: true }]
}

export const snippetFormActions = ['create_snippet', 'update_snippet']

export const scopeLabels = {
  global: __('PHP: Run everywhere', 'bit-integrations'),
  admin: __('PHP: Only run in administration area', 'bit-integrations'),
  'front-end': __('PHP: Only run on site front-end', 'bit-integrations'),
  'single-use': __('PHP: Only run once', 'bit-integrations'),
  content: __('Content: Where inserted in editor', 'bit-integrations'),
  'head-content': __('Content: In site header (<head> section)', 'bit-integrations'),
  'body-content': __('Content: In site content (start of <body>)', 'bit-integrations'),
  'footer-content': __('Content: In site footer (end of <body>)', 'bit-integrations'),
  'admin-css': __('Styles: Administration area', 'bit-integrations'),
  'site-css': __('Styles: Site front-end', 'bit-integrations'),
  'site-head-js': __('Scripts: In site header (<head> section)', 'bit-integrations'),
  'site-footer-js': __('Scripts: In site footer (end of <body>)', 'bit-integrations')
}

export const statusOptions = [
  { label: __('Active', 'bit-integrations'), value: 'active' },
  { label: __('Inactive', 'bit-integrations'), value: 'inactive' }
]

export const yesNoOptions = [
  { label: __('Yes', 'bit-integrations'), value: 'yes' },
  { label: __('No', 'bit-integrations'), value: 'no' }
]

const securityNote = [
  __('Security: This code runs on your site.', 'bit-integrations'),
  __('Do not map values that visitors can change, such as form fields.', 'bit-integrations'),
  __(
    'The Code field has no Custom option. Bit Integrations removes tags and line breaks from custom values.',
    'bit-integrations'
  )
]

const snippetIdNote = __(
  'You can find the snippet ID in the address of the snippet edit page. To use one fixed snippet, select Custom and type the ID.',
  'bit-integrations'
)

const tagsNote = __('Use commas between tags, for example: header, seo.', 'bit-integrations')

const priorityNote = __(
  'Priority is a number from 0 to 32767. Code Snippets runs lower numbers first.',
  'bit-integrations'
)

const lockedNote = __(
  'This action does not change a locked snippet. Unlock the snippet first.',
  'bit-integrations'
)

export const actionNotes = {
  create_snippet: [...securityNote, tagsNote, priorityNote],
  update_snippet: [
    ...securityNote,
    snippetIdNote,
    __(
      'Empty fields do not change the snippet. Mapped tags replace all current tags.',
      'bit-integrations'
    ),
    __('Map the Code field when the new location has a different code type.', 'bit-integrations'),
    __('The Evaluate settings apply only to content snippets.', 'bit-integrations'),
    __('Unlock a locked snippet before you change the name or the code.', 'bit-integrations'),
    tagsNote,
    priorityNote
  ],
  duplicate_snippet: [
    snippetIdNote,
    __(
      'The copy is inactive. Without a new name, Code Snippets adds [CLONE] to the current name.',
      'bit-integrations'
    )
  ],
  activate_snippet: [
    snippetIdNote,
    __('Code Snippets does not activate a snippet that has a code error.', 'bit-integrations')
  ],
  deactivate_snippet: [snippetIdNote],
  lock_snippet: [
    snippetIdNote,
    __('You cannot change the code of a locked snippet or delete it.', 'bit-integrations')
  ],
  unlock_snippet: [snippetIdNote],
  trash_snippet: [snippetIdNote, lockedNote],
  restore_snippet: [
    snippetIdNote,
    __('The snippet must be in the trash. A restored snippet is inactive.', 'bit-integrations')
  ],
  delete_snippet: [
    __('This action deletes the snippet permanently. You cannot undo this action.', 'bit-integrations'),
    __('This action does not delete a locked snippet. Unlock the snippet first.', 'bit-integrations'),
    snippetIdNote
  ],
  add_tags: [
    snippetIdNote,
    tagsNote,
    __('This action keeps the current tags. It does not add a tag two times.', 'bit-integrations')
  ],
  remove_tags: [
    snippetIdNote,
    tagsNote,
    __('This action removes only the tags that you map.', 'bit-integrations')
  ]
}
