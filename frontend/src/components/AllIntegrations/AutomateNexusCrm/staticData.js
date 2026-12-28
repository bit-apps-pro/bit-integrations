import { __ } from '../../../Utils/i18nwrap'

const groups = {
  contacts: __('Contacts', 'bit-integrations'),
  customers: __('Customers', 'bit-integrations'),
  billingContacts: __('Billing Contacts', 'bit-integrations'),
  companies: __('Companies', 'bit-integrations'),
  deals: __('Deals', 'bit-integrations'),
  notes: __('Notes', 'bit-integrations'),
  tags: __('Tags', 'bit-integrations'),
  tasks: __('Tasks', 'bit-integrations'),
  checklists: __('Task Checklists', 'bit-integrations'),
  tickets: __('Tickets', 'bit-integrations')
}

const action = (group, name, label) => ({ group, name, label, is_pro: true })

export const modules = [
  action(groups.contacts, 'create_contact', __('Create Contact', 'bit-integrations')),
  action(
    groups.contacts,
    'create_or_update_contact',
    __('Create or Update Contact', 'bit-integrations')
  ),
  action(groups.contacts, 'update_contact', __('Update Contact', 'bit-integrations')),
  action(groups.contacts, 'delete_contact', __('Delete Contact', 'bit-integrations')),
  action(groups.contacts, 'add_contact_to_company', __('Add Contact to Company', 'bit-integrations')),
  action(
    groups.contacts,
    'update_contact_company_role',
    __('Update Contact Company Role', 'bit-integrations')
  ),
  action(
    groups.contacts,
    'remove_contact_from_company',
    __('Remove Contact from Company', 'bit-integrations')
  ),
  action(groups.customers, 'create_customer', __('Create Customer', 'bit-integrations')),
  action(groups.customers, 'update_customer', __('Update Customer', 'bit-integrations')),
  action(groups.customers, 'delete_customer', __('Delete Customer', 'bit-integrations')),
  action(groups.customers, 'add_customer_to_company', __('Add Customer to Company', 'bit-integrations')),
  action(
    groups.customers,
    'update_customer_company_role',
    __('Update Customer Company Role', 'bit-integrations')
  ),
  action(
    groups.customers,
    'remove_customer_from_company',
    __('Remove Customer from Company', 'bit-integrations')
  ),
  action(groups.billingContacts, 'add_billing_contact', __('Add Billing Contact', 'bit-integrations')),
  action(
    groups.billingContacts,
    'update_billing_contact',
    __('Update Billing Contact', 'bit-integrations')
  ),
  action(
    groups.billingContacts,
    'remove_billing_contact',
    __('Remove Billing Contact', 'bit-integrations')
  ),
  action(groups.companies, 'create_company', __('Create Company', 'bit-integrations')),
  action(
    groups.companies,
    'create_or_update_company',
    __('Create or Update Company', 'bit-integrations')
  ),
  action(groups.companies, 'update_company', __('Update Company', 'bit-integrations')),
  action(groups.companies, 'delete_company', __('Delete Company', 'bit-integrations')),
  action(groups.deals, 'create_deal', __('Create Deal', 'bit-integrations')),
  action(groups.deals, 'create_or_update_deal', __('Create or Update Deal', 'bit-integrations')),
  action(groups.deals, 'update_deal', __('Update Deal', 'bit-integrations')),
  action(groups.deals, 'delete_deal', __('Delete Deal', 'bit-integrations')),
  action(groups.notes, 'create_note', __('Create Note', 'bit-integrations')),
  action(groups.notes, 'update_note', __('Update Note', 'bit-integrations')),
  action(groups.notes, 'delete_note', __('Delete Note', 'bit-integrations')),
  action(groups.tags, 'create_tag', __('Create Tag', 'bit-integrations')),
  action(groups.tags, 'update_tag', __('Update Tag', 'bit-integrations')),
  action(groups.tags, 'delete_tag', __('Delete Tag', 'bit-integrations')),
  action(groups.tags, 'update_record_tags', __('Add or Remove Tags on Records', 'bit-integrations')),
  action(groups.tasks, 'create_task', __('Create Task', 'bit-integrations')),
  action(groups.tasks, 'update_task', __('Update Task', 'bit-integrations')),
  action(groups.tasks, 'delete_task', __('Delete Task', 'bit-integrations')),
  action(groups.tasks, 'add_task_comment', __('Add Task Comment', 'bit-integrations')),
  action(groups.tasks, 'delete_task_comment', __('Delete Task Comment', 'bit-integrations')),
  action(groups.tasks, 'link_tasks', __('Link Tasks', 'bit-integrations')),
  action(groups.tasks, 'remove_task_link', __('Remove Task Link', 'bit-integrations')),
  action(groups.checklists, 'add_checklist', __('Add Checklist', 'bit-integrations')),
  action(groups.checklists, 'update_checklist', __('Update Checklist', 'bit-integrations')),
  action(groups.checklists, 'delete_checklist', __('Delete Checklist', 'bit-integrations')),
  action(groups.checklists, 'add_checklist_item', __('Add Checklist Item', 'bit-integrations')),
  action(groups.checklists, 'update_checklist_item', __('Update Checklist Item', 'bit-integrations')),
  action(groups.checklists, 'delete_checklist_item', __('Delete Checklist Item', 'bit-integrations')),
  action(
    groups.checklists,
    'convert_checklist_item',
    __('Convert Checklist Item to Subtask', 'bit-integrations')
  ),
  action(groups.tickets, 'create_ticket', __('Create Ticket', 'bit-integrations')),
  action(groups.tickets, 'update_ticket', __('Update Ticket', 'bit-integrations')),
  action(groups.tickets, 'add_ticket_comment', __('Add Ticket Comment', 'bit-integrations')),
  action(groups.tickets, 'add_ticket_attachment', __('Add Ticket Attachment', 'bit-integrations'))
]

const field = (key, label, required = false, when = null) => ({ key, label, required, when })

const contactId = (required = true) =>
  field('contact_id', __('Contact (ID or Email)', 'bit-integrations'), required)
const customerId = (required = true) =>
  field('customer_id', __('Customer (ID or Email)', 'bit-integrations'), required)
const companyId = (required = true) =>
  field('company_id', __('Company (ID, Domain or Name)', 'bit-integrations'), required)
const dealId = field('deal_id', __('Deal (ID or Title)', 'bit-integrations'), true)
const noteId = field('note_id', __('Note (ID or Title)', 'bit-integrations'), true)
const tagId = field('tag_id', __('Tag (ID or Name)', 'bit-integrations'), true)
const taskId = field('task_id', __('Task (ID or Title)', 'bit-integrations'), true)
const ticketId = field('ticket_id', __('Ticket (ID or Number)', 'bit-integrations'), true)
const checklistId = field('checklist_id', __('Checklist (ID or Name)', 'bit-integrations'), true)
const itemId = field('item_id', __('Checklist Item (ID or Text)', 'bit-integrations'), true)
const billingContactId = field(
  'billing_contact_id',
  __('Billing Contact (ID or Email)', 'bit-integrations'),
  true
)
const role = field('role', __('Role', 'bit-integrations'))
const position = field('position', __('Position (from 0)', 'bit-integrations'))
const comment = field('content', __('Comment', 'bit-integrations'), true)

const sourceFields = (required = false) => [
  field('source_system', __('Source System', 'bit-integrations'), required),
  field('source_id', __('Source ID', 'bit-integrations'), required)
]

const contactFields = required => [
  field('first_name', __('First Name', 'bit-integrations'), required),
  field('last_name', __('Last Name', 'bit-integrations'), required),
  field('email', __('Email', 'bit-integrations')),
  field('phone', __('Phone', 'bit-integrations')),
  field('mobile_phone', __('Mobile Phone', 'bit-integrations')),
  field('job_title', __('Job Title', 'bit-integrations')),
  field('department', __('Department', 'bit-integrations')),
  field('company_name', __('Company Name', 'bit-integrations')),
  companyId(false),
  customerId(false),
  field('lead_source', __('Lead Source', 'bit-integrations')),
  field('address_line1', __('Address Line 1', 'bit-integrations')),
  field('address_line2', __('Address Line 2', 'bit-integrations')),
  field('city', __('City', 'bit-integrations')),
  field('state', __('State', 'bit-integrations')),
  field('zip_code', __('ZIP Code', 'bit-integrations')),
  field('country', __('Country', 'bit-integrations')),
  field('website', __('Website', 'bit-integrations')),
  field('linkedin', __('LinkedIn', 'bit-integrations')),
  field('twitter', __('Twitter', 'bit-integrations')),
  field('notes', __('Notes', 'bit-integrations'))
]

const customerFields = required => [
  field('name', __('Name', 'bit-integrations'), required),
  field('email', __('Email', 'bit-integrations')),
  field('other_emails', __('Other Emails (comma separated)', 'bit-integrations')),
  field('phone', __('Phone', 'bit-integrations')),
  field('company', __('Company Name', 'bit-integrations')),
  field('address', __('Address', 'bit-integrations'))
]

const companyFields = required => [
  field('name', __('Name', 'bit-integrations'), required),
  field('domain', __('Domain', 'bit-integrations')),
  field('email', __('Email', 'bit-integrations')),
  field('phone', __('Phone', 'bit-integrations')),
  field('industry', __('Industry', 'bit-integrations')),
  field('size', __('Company Size', 'bit-integrations')),
  field('annual_revenue', __('Annual Revenue', 'bit-integrations')),
  field('description', __('Description', 'bit-integrations')),
  field('status', __('Status', 'bit-integrations')),
  field('lead_source', __('Lead Source', 'bit-integrations')),
  customerId(false),
  field('parent_company_id', __('Parent Company (ID, Domain or Name)', 'bit-integrations')),
  field('address', __('Address', 'bit-integrations')),
  field('city', __('City', 'bit-integrations')),
  field('state', __('State', 'bit-integrations')),
  field('country', __('Country', 'bit-integrations')),
  field('linkedin_url', __('LinkedIn URL', 'bit-integrations')),
  field('logo_url', __('Logo URL', 'bit-integrations'))
]

const dealFields = [
  field('value', __('Value', 'bit-integrations')),
  field('currency', __('Currency (for example, USD)', 'bit-integrations')),
  field('probability', __('Probability (0 to 100)', 'bit-integrations')),
  field('expected_close_date', __('Expected Close Date', 'bit-integrations')),
  contactId(false),
  companyId(false),
  customerId(false),
  field('description', __('Description', 'bit-integrations')),
  field('next_steps', __('Next Steps', 'bit-integrations')),
  field('close_reason', __('Close Reason', 'bit-integrations')),
  field('lost_reason', __('Lost Reason', 'bit-integrations'))
]

const taskFields = [
  field('description', __('Description', 'bit-integrations')),
  field('parent_task_id', __('Parent Task (ID or Title)', 'bit-integrations')),
  field('start_date', __('Start Date', 'bit-integrations')),
  field('due_date', __('Due Date', 'bit-integrations')),
  field('estimated_hours', __('Estimated Hours (whole number)', 'bit-integrations')),
  field('actual_hours', __('Actual Hours (whole number)', 'bit-integrations'))
]

const ticketFields = [
  field('description', __('Description', 'bit-integrations')),
  field('category', __('Category', 'bit-integrations')),
  contactId(false),
  customerId(false),
  field('requester_name', __('Requester Name', 'bit-integrations')),
  field('requester_email', __('Requester Email', 'bit-integrations'))
]

const title = required => field('title', __('Title', 'bit-integrations'), required)
const tagFields = required => [
  field('name', __('Name', 'bit-integrations'), required),
  field('color', __('Color (for example, #2C53F0)', 'bit-integrations')),
  field('description', __('Description', 'bit-integrations'))
]
const noteFields = [title(false), field('body_text', __('Body', 'bit-integrations'))]
const billingFields = [
  field('email', __('Email', 'bit-integrations')),
  field('name', __('Name', 'bit-integrations')),
  role
]
const itemFields = required => [
  field('text', __('Item Text', 'bit-integrations'), required),
  field('due_date', __('Due Date', 'bit-integrations')),
  position
]

export const fieldsByAction = {
  create_contact: contactFields(true),
  create_or_update_contact: [...contactFields(true), ...sourceFields()],
  update_contact: [contactId(), ...contactFields(false)],
  delete_contact: [contactId()],
  add_contact_to_company: [contactId(), companyId(), role],
  update_contact_company_role: [contactId(), companyId(), role],
  remove_contact_from_company: [contactId(), companyId()],
  create_customer: customerFields(true),
  update_customer: [customerId(), ...customerFields(false)],
  delete_customer: [customerId()],
  add_customer_to_company: [customerId(), companyId(), role],
  update_customer_company_role: [customerId(), companyId(), role],
  remove_customer_from_company: [customerId(), companyId()],
  add_billing_contact: [customerId(), contactId(false), ...billingFields],
  update_billing_contact: [customerId(), billingContactId, ...billingFields],
  remove_billing_contact: [customerId(), billingContactId],
  create_company: companyFields(true),
  create_or_update_company: [...companyFields(true), ...sourceFields()],
  update_company: [companyId(), ...companyFields(false)],
  delete_company: [companyId()],
  create_deal: [title(true), ...dealFields],
  create_or_update_deal: [title(true), ...sourceFields(true), ...dealFields],
  update_deal: [dealId, title(false), ...dealFields],
  delete_deal: [dealId],
  create_note: [
    ...noteFields,
    field(
      'target_id',
      __('Record (ID, Email, Domain or Title)', 'bit-integrations'),
      true,
      'target_type'
    )
  ],
  update_note: [noteId, ...noteFields],
  delete_note: [noteId],
  create_tag: tagFields(true),
  update_tag: [tagId, ...tagFields(false)],
  delete_tag: [tagId],
  update_record_tags: [field('record_ids', __('Records (comma separated)', 'bit-integrations'), true)],
  create_task: [title(true), ...taskFields],
  update_task: [taskId, title(false), ...taskFields],
  delete_task: [taskId],
  add_task_comment: [taskId, comment],
  delete_task_comment: [
    taskId,
    field('comment_id', __('Comment (ID or Text)', 'bit-integrations'), true)
  ],
  link_tasks: [
    taskId,
    field('other_task_id', __('Linked Task (ID or Title)', 'bit-integrations'), true)
  ],
  remove_task_link: [
    taskId,
    field('other_task_id', __('Linked Task (ID or Title)', 'bit-integrations'), true)
  ],
  add_checklist: [
    taskId,
    field('name', __('Name', 'bit-integrations'), true),
    field('items', __('Items (comma separated)', 'bit-integrations'))
  ],
  update_checklist: [taskId, checklistId, field('name', __('New Name', 'bit-integrations')), position],
  delete_checklist: [taskId, checklistId],
  add_checklist_item: [taskId, checklistId, ...itemFields(true)],
  update_checklist_item: [taskId, checklistId, itemId, ...itemFields(false)],
  delete_checklist_item: [taskId, checklistId, itemId],
  convert_checklist_item: [taskId, checklistId, itemId],
  create_ticket: [field('subject', __('Subject', 'bit-integrations'), true), ...ticketFields],
  update_ticket: [ticketId, field('subject', __('Subject', 'bit-integrations')), ...ticketFields],
  add_ticket_comment: [ticketId, comment],
  add_ticket_attachment: [
    ticketId,
    field('attachment', __('File (upload field or URL)', 'bit-integrations'), true)
  ]
}

export const customFieldEntityByAction = {
  create_contact: 'contact',
  create_or_update_contact: 'contact',
  update_contact: 'contact',
  create_company: 'company',
  create_or_update_company: 'company',
  update_company: 'company',
  create_deal: 'deal',
  create_or_update_deal: 'deal',
  update_deal: 'deal',
  create_task: 'task',
  update_task: 'task'
}

const recordTypeOptions = [
  { label: __('Contact', 'bit-integrations'), value: 'contact' },
  { label: __('Customer', 'bit-integrations'), value: 'customer' },
  { label: __('Company', 'bit-integrations'), value: 'company' },
  { label: __('Deal', 'bit-integrations'), value: 'deal' }
]

const tagRecordTypeOptions = [
  ...recordTypeOptions,
  { label: __('Project', 'bit-integrations'), value: 'project' },
  { label: __('Task', 'bit-integrations'), value: 'task' }
]

const bulkRecordTypeOptions = [
  { label: __('Contacts', 'bit-integrations'), value: 'contacts' },
  { label: __('Companies', 'bit-integrations'), value: 'companies' }
]

const linkKindOptions = [
  { label: __('Relates to', 'bit-integrations'), value: 'relates_to' },
  { label: __('Duplicates', 'bit-integrations'), value: 'duplicates' },
  { label: __('Duplicated by', 'bit-integrations'), value: 'duplicated_by' }
]

const select = (key, label, config) => ({ key, label, ...config })

const userSelect = (key, label) => select(key, label, { source: 'users' })
const workspaceSelect = select('workspace_id', __('Workspace:', 'bit-integrations'), {
  source: 'workspaces'
})
const addTagsSelect = select('add_tags', __('Add Tags:', 'bit-integrations'), {
  multi: true,
  source: 'tags'
})
const removeTagsSelect = select('remove_tags', __('Remove Tags:', 'bit-integrations'), {
  multi: true,
  source: 'tags'
})
const appliesToSelect = select('applies_to', __('Use Tag For:', 'bit-integrations'), {
  multi: true,
  options: tagRecordTypeOptions
})

const contactSelects = [
  userSelect('contact_owner_id', __('Contact Owner:', 'bit-integrations')),
  addTagsSelect
]
const companySelects = [userSelect('owner_id', __('Owner:', 'bit-integrations')), addTagsSelect]
const dealSelects = [
  select('pipeline_id', __('Pipeline:', 'bit-integrations'), { source: 'pipelines' }),
  select('stage', __('Stage:', 'bit-integrations'), { parent: 'pipeline_id', source: 'stages' }),
  userSelect('assigned_to', __('Assigned To:', 'bit-integrations'))
]
const taskSelects = [
  select('assignee_ids', __('Assignees:', 'bit-integrations'), { multi: true, source: 'users' }),
  select('tags', __('Tags:', 'bit-integrations'), { multi: true, source: 'tags' })
]
const ticketSelects = [userSelect('assigned_to', __('Assigned To:', 'bit-integrations'))]
const itemSelects = [userSelect('assignee_id', __('Assignee:', 'bit-integrations'))]

export const selectsByAction = {
  create_contact: [...contactSelects, workspaceSelect],
  create_or_update_contact: [...contactSelects, workspaceSelect],
  update_contact: [...contactSelects, removeTagsSelect],
  create_customer: [addTagsSelect, workspaceSelect],
  update_customer: [addTagsSelect, removeTagsSelect],
  create_company: [...companySelects, workspaceSelect],
  create_or_update_company: [...companySelects, workspaceSelect],
  update_company: [...companySelects, removeTagsSelect],
  create_deal: [...dealSelects, workspaceSelect],
  create_or_update_deal: [...dealSelects, workspaceSelect],
  update_deal: dealSelects,
  create_note: [
    select('target_type', __('Attach To:', 'bit-integrations'), { options: recordTypeOptions })
  ],
  create_tag: [appliesToSelect, workspaceSelect],
  update_tag: [appliesToSelect],
  update_record_tags: [
    select('entity_type', __('Record Type:', 'bit-integrations'), {
      options: bulkRecordTypeOptions,
      required: true
    }),
    addTagsSelect,
    removeTagsSelect
  ],
  create_task: [
    select('project_id', __('Project:', 'bit-integrations'), { source: 'projects' }),
    select('list_id', __('Task List:', 'bit-integrations'), {
      parent: 'project_id',
      source: 'taskLists'
    }),
    ...taskSelects
  ],
  update_task: [
    select('list_id', __('Task List:', 'bit-integrations'), { source: 'taskLists' }),
    ...taskSelects
  ],
  link_tasks: [select('kind', __('Link Type:', 'bit-integrations'), { options: linkKindOptions })],
  add_checklist_item: itemSelects,
  update_checklist_item: itemSelects,
  create_ticket: ticketSelects,
  update_ticket: ticketSelects
}

export const selectKeys = [
  ...new Set(
    Object.values(selectsByAction)
      .flat()
      .map(({ key }) => key)
  )
]

const contactStatusOptions = [
  { label: __('Lead', 'bit-integrations'), value: 'lead' },
  { label: __('Prospect', 'bit-integrations'), value: 'prospect' },
  { label: __('Client', 'bit-integrations'), value: 'client' },
  { label: __('Customer', 'bit-integrations'), value: 'customer' },
  { label: __('Inactive', 'bit-integrations'), value: 'inactive' },
  { label: __('Team', 'bit-integrations'), value: 'team' },
  { label: __('Partner', 'bit-integrations'), value: 'partner' },
  { label: __('Vendor', 'bit-integrations'), value: 'vendor' }
]

const personTypeOptions = [
  { label: __('Prospect', 'bit-integrations'), value: 'prospect' },
  { label: __('Client', 'bit-integrations'), value: 'client' },
  { label: __('Partner', 'bit-integrations'), value: 'partner' },
  { label: __('Vendor', 'bit-integrations'), value: 'vendor' },
  { label: __('Team', 'bit-integrations'), value: 'team' }
]

const companyTypeOptions = [
  { label: __('Prospect', 'bit-integrations'), value: 'prospect' },
  { label: __('Client', 'bit-integrations'), value: 'client' },
  { label: __('Partner', 'bit-integrations'), value: 'partner' },
  { label: __('Vendor', 'bit-integrations'), value: 'vendor' },
  { label: __('Other', 'bit-integrations'), value: 'other' }
]

const lifecycleStageOptions = [
  { label: __('Subscriber', 'bit-integrations'), value: 'subscriber' },
  { label: __('Lead', 'bit-integrations'), value: 'lead' },
  { label: __('Qualified', 'bit-integrations'), value: 'qualified' },
  { label: __('Trial', 'bit-integrations'), value: 'trial' },
  { label: __('Customer', 'bit-integrations'), value: 'customer' },
  { label: __('Churned', 'bit-integrations'), value: 'churned' },
  { label: __('Unqualified', 'bit-integrations'), value: 'unqualified' },
  { label: __('None', 'bit-integrations'), value: 'none' }
]

const languageOptions = [
  { label: __('Automatic', 'bit-integrations'), value: 'auto' },
  { label: __('English', 'bit-integrations'), value: 'en' },
  { label: __('Spanish', 'bit-integrations'), value: 'es' },
  { label: __('French', 'bit-integrations'), value: 'fr' },
  { label: __('German', 'bit-integrations'), value: 'de' },
  { label: __('Italian', 'bit-integrations'), value: 'it' },
  { label: __('Portuguese', 'bit-integrations'), value: 'pt' },
  { label: __('Chinese', 'bit-integrations'), value: 'zh' },
  { label: __('Japanese', 'bit-integrations'), value: 'ja' },
  { label: __('Korean', 'bit-integrations'), value: 'ko' },
  { label: __('Arabic', 'bit-integrations'), value: 'ar' },
  { label: __('Romanian', 'bit-integrations'), value: 'ro' },
  { label: __('Bulgarian', 'bit-integrations'), value: 'bg' }
]

const taskStatusOptions = [
  { label: __('To do', 'bit-integrations'), value: 'todo' },
  { label: __('In progress', 'bit-integrations'), value: 'in_progress' },
  { label: __('Review', 'bit-integrations'), value: 'review' },
  { label: __('Completed', 'bit-integrations'), value: 'completed' },
  { label: __('Cancelled', 'bit-integrations'), value: 'cancelled' }
]

const ticketStatusOptions = [
  { label: __('Open', 'bit-integrations'), value: 'open' },
  { label: __('In progress', 'bit-integrations'), value: 'in_progress' },
  { label: __('Waiting on customer', 'bit-integrations'), value: 'waiting_customer' },
  { label: __('Resolved', 'bit-integrations'), value: 'resolved' },
  { label: __('Closed', 'bit-integrations'), value: 'closed' }
]

const priorityOptions = [
  { label: __('Low', 'bit-integrations'), value: 'low' },
  { label: __('Medium', 'bit-integrations'), value: 'medium' },
  { label: __('High', 'bit-integrations'), value: 'high' },
  { label: __('Urgent', 'bit-integrations'), value: 'urgent' }
]

const recurrenceOptions = [
  { label: __('None', 'bit-integrations'), value: 'none' },
  { label: __('Daily', 'bit-integrations'), value: 'daily' },
  { label: __('Weekly', 'bit-integrations'), value: 'weekly' },
  { label: __('Monthly', 'bit-integrations'), value: 'monthly' }
]

const yesNoOptions = [
  { label: __('Yes', 'bit-integrations'), value: 'true' },
  { label: __('No', 'bit-integrations'), value: 'false' }
]

const checkboxUtility = (key, utilityTitle, subTitle, value = 'true') => ({
  checkbox: true,
  key,
  subTitle,
  title: utilityTitle,
  value
})

const selectUtility = (key, utilityTitle, subTitle, options) => ({
  key,
  options,
  subTitle,
  title: utilityTitle
})

const statusUtility = options =>
  selectUtility(
    'status',
    __('Status', 'bit-integrations'),
    __('Set the status', 'bit-integrations'),
    options
  )
const priorityUtility = selectUtility(
  'priority',
  __('Priority', 'bit-integrations'),
  __('Set the priority', 'bit-integrations'),
  priorityOptions
)
const languageUtility = selectUtility(
  'language',
  __('Language', 'bit-integrations'),
  __('Set the language', 'bit-integrations'),
  languageOptions
)
const mainCompanyUtility = checkboxUtility(
  'main',
  __('Main Company', 'bit-integrations'),
  __('Make this the main company of the person', 'bit-integrations')
)

const contactUtilities = [
  statusUtility(contactStatusOptions),
  selectUtility(
    'lifecycle_stage',
    __('Lifecycle Stage', 'bit-integrations'),
    __('Set the lifecycle stage. It also sets the status', 'bit-integrations'),
    lifecycleStageOptions
  ),
  selectUtility(
    'person_type',
    __('Person Type', 'bit-integrations'),
    __('Set the person type', 'bit-integrations'),
    personTypeOptions
  ),
  languageUtility
]

const companyUtilities = [
  selectUtility(
    'company_type',
    __('Company Type', 'bit-integrations'),
    __('Set the company type', 'bit-integrations'),
    companyTypeOptions
  )
]

const taskUtilities = [
  statusUtility(taskStatusOptions),
  priorityUtility,
  selectUtility(
    'recurrence',
    __('Recurrence', 'bit-integrations'),
    __('Set how often the task repeats', 'bit-integrations'),
    recurrenceOptions
  ),
  selectUtility(
    'client_visible',
    __('Visible to Client', 'bit-integrations'),
    __('Show the task to the client, or hide it', 'bit-integrations'),
    yesNoOptions
  )
]

const ticketUtilities = [statusUtility(ticketStatusOptions), priorityUtility]

export const utilitiesByAction = {
  create_contact: contactUtilities,
  create_or_update_contact: contactUtilities,
  update_contact: contactUtilities,
  add_contact_to_company: [mainCompanyUtility],
  update_contact_company_role: [mainCompanyUtility],
  create_customer: [languageUtility],
  update_customer: [languageUtility],
  add_customer_to_company: [mainCompanyUtility],
  update_customer_company_role: [mainCompanyUtility],
  create_company: companyUtilities,
  create_or_update_company: companyUtilities,
  update_company: companyUtilities,
  create_task: taskUtilities,
  update_task: taskUtilities,
  add_task_comment: [
    checkboxUtility(
      'internal',
      __('Internal Comment', 'bit-integrations'),
      __('Hide the comment from the client', 'bit-integrations')
    )
  ],
  add_checklist_item: [
    checkboxUtility(
      'done',
      __('Done', 'bit-integrations'),
      __('Add the item as done', 'bit-integrations')
    )
  ],
  update_checklist_item: [
    selectUtility(
      'done',
      __('Done', 'bit-integrations'),
      __('Mark the item as done or not done', 'bit-integrations'),
      yesNoOptions
    )
  ],
  create_ticket: ticketUtilities,
  update_ticket: ticketUtilities,
  add_ticket_comment: [
    checkboxUtility(
      'is_internal',
      __('Internal Note', 'bit-integrations'),
      __('Show the comment only to the team', 'bit-integrations')
    )
  ]
}

export const suggestedFieldByAction = {
  create_or_update_contact: 'email',
  create_or_update_company: 'domain'
}

export const requiredChoiceByAction = {
  create_or_update_contact: {
    keys: ['email', 'source_id'],
    message: __('Map Email, or map both Source System and Source ID.', 'bit-integrations')
  },
  create_or_update_company: {
    keys: ['domain', 'source_id'],
    message: __('Map Domain, or map both Source System and Source ID.', 'bit-integrations')
  },
  add_billing_contact: {
    keys: ['contact_id', 'email'],
    message: __('Map a contact or an email.', 'bit-integrations')
  },
  create_note: {
    keys: ['title', 'body_text'],
    message: __('Map a title or a body.', 'bit-integrations')
  },
  create_task: {
    keys: ['project_id', 'parent_task_id'],
    message: __('Select a project or map a parent task.', 'bit-integrations')
  },
  update_record_tags: {
    keys: ['add_tags', 'remove_tags'],
    message: __('Select a tag to add or remove.', 'bit-integrations')
  }
}

const keepValuesNote = __(
  'Map only the values to change. AutomateNexus CRM keeps the other values.',
  'bit-integrations'
)
const restoreNote = __(
  'AutomateNexus CRM keeps the deleted record in Recently deleted for 30 days.',
  'bit-integrations'
)
const uniqueTitleNote = __(
  'If you map a title, it must match only one record. Map the ID if the title is not unique.',
  'bit-integrations'
)
const contactMatchNote = __(
  'Map Email, or map both Source System and Source ID. The action uses them to find the contact. If there is no match, it creates a contact.',
  'bit-integrations'
)
const companyMatchNote = __(
  'Map Domain, or map both Source System and Source ID. The action uses them to find the company. If there is no match, it creates a company.',
  'bit-integrations'
)

const linkNote = __(
  'A contact, customer or company that you map must already be in AutomateNexus CRM.',
  'bit-integrations'
)

export const notesByAction = {
  create_contact: `${linkNote}<br/>${__(
    'Company Name saves only the name on the contact. It does not create a company.',
    'bit-integrations'
  )}`,
  create_company: linkNote,
  create_deal: linkNote,
  create_ticket: linkNote,
  create_or_update_contact: `${contactMatchNote}<br/>${linkNote}`,
  update_contact: keepValuesNote,
  delete_contact: restoreNote,
  update_customer: keepValuesNote,
  delete_customer: restoreNote,
  add_billing_contact: __('Map a contact, or map an email address with a name.', 'bit-integrations'),
  update_billing_contact: __(
    'You can change the name and email only if the billing contact is not a CRM contact.',
    'bit-integrations'
  ),
  create_or_update_company: `${companyMatchNote}<br/>${linkNote}`,
  update_company: keepValuesNote,
  delete_company: restoreNote,
  create_or_update_deal: __(
    'The action finds the deal by Source System and Source ID. If there is no match, it creates a deal.',
    'bit-integrations'
  ),
  update_deal: `${keepValuesNote}<br/>${uniqueTitleNote}`,
  delete_deal: `${restoreNote}<br/>${uniqueTitleNote}`,
  create_note: __(
    'Map a title, a body, or both. Select <b>Attach To</b> to link the note to a record. Then map the email of a contact or customer, the domain of a company, the title of a deal, or the record ID.',
    'bit-integrations'
  ),
  update_note: uniqueTitleNote,
  delete_note: uniqueTitleNote,
  update_tag: keepValuesNote,
  update_record_tags: __(
    'Map up to 200 record IDs, or up to 50 emails of contacts, or domains or names of companies. Select at least one tag.',
    'bit-integrations'
  ),
  create_task: __('Select a project. To create a subtask, map a parent task.', 'bit-integrations'),
  update_task: `${keepValuesNote}<br/>${uniqueTitleNote}`,
  delete_task: uniqueTitleNote,
  update_checklist_item: keepValuesNote,
  update_ticket: keepValuesNote,
  add_ticket_attachment: __(
    'The maximum file size is 10 MB. Map a file upload field, a file URL, or a path in the WordPress uploads folder.',
    'bit-integrations'
  )
}
