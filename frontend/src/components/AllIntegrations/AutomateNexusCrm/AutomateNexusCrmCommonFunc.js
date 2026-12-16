import { create } from 'mutative'
import toast from 'react-hot-toast'
import bitsFetch from '../../../Utils/bitsFetch'
import { __ } from '../../../Utils/i18nwrap'
import { customFieldEntityByAction, fieldsByAction, selectsByAction } from './staticData'

export const CUSTOM_FIELDS_SOURCE = 'customFields'

const CUSTOM_FIELD_PREFIX = 'custom_fields.'

const sources = {
  customFields: 'automate_nexus_crm_get_custom_fields',
  pipelines: 'automate_nexus_crm_get_pipelines',
  projects: 'automate_nexus_crm_get_projects',
  stages: 'automate_nexus_crm_get_stages',
  tags: 'automate_nexus_crm_get_tags',
  taskLists: 'automate_nexus_crm_get_task_lists',
  users: 'automate_nexus_crm_get_users',
  workspaces: 'automate_nexus_crm_get_workspaces'
}

const setSourceOptions = (setConf, source, options) =>
  setConf(prev => ({
    ...prev,
    default: { ...(prev.default || {}), [source]: options }
  }))

export const handleInput = (e, automateNexusCrmConf, setAutomateNexusCrmConf) => {
  const newConf = { ...automateNexusCrmConf }
  const { name } = e.target
  if (e.target.value !== '') {
    newConf[name] = e.target.value
  } else {
    delete newConf[name]
  }
  setAutomateNexusCrmConf({ ...newConf })
}

export const fetchSource = (source, conf, setConf, setIsLoading, silent = false) => {
  const route = sources[source]

  if (!route) return

  setIsLoading(true)

  const request = bitsFetch(
    { connection_id: conf?.connection_id, entity_type: customFieldEntityByAction[conf?.mainAction] },
    route
  ).then(result => {
    setIsLoading(false)

    if (result?.success) {
      setSourceOptions(setConf, source, result.data || [])
      return __('Options refreshed', 'bit-integrations')
    }

    throw new Error(
      typeof result?.data === 'string'
        ? result.data
        : __('Refresh failed. Please try again', 'bit-integrations')
    )
  })

  if (silent) {
    return request.catch(error => toast.error(error.message))
  }

  toast.promise(request, {
    error: error => error.message,
    loading: __('Loading options...', 'bit-integrations'),
    success: message => message
  })
}

export const fetchActionSources = (conf, setConf, setIsLoading) => {
  const actionSources = [
    ...new Set((selectsByAction[conf?.mainAction] || []).map(select => select.source).filter(Boolean))
  ]

  if (customFieldEntityByAction[conf?.mainAction]) actionSources.push(CUSTOM_FIELDS_SOURCE)

  if (actionSources.length === 0) return

  setIsLoading(true)
  Promise.allSettled(
    actionSources.map(source => fetchSource(source, conf, setConf, () => {}, true))
  ).finally(() => setIsLoading(false))
}

export const handleCustomValue = (value, index, setConf) =>
  setConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf.field_map[index].customValue = value
    })
  )

export const getActionFields = automateNexusCrmConf =>
  (fieldsByAction[automateNexusCrmConf?.mainAction] || []).filter(
    fld => !fld.when || automateNexusCrmConf?.[fld.when]?.length > 0
  )

export const getCustomFields = automateNexusCrmConf =>
  customFieldEntityByAction[automateNexusCrmConf?.mainAction]
    ? (automateNexusCrmConf?.default?.[CUSTOM_FIELDS_SOURCE] || []).map(({ id, name }) => ({
        key: `${CUSTOM_FIELD_PREFIX}${id}`,
        label: name
      }))
    : []

export const syncMappedFields = automateNexusCrmConf => {
  const actionFields = getActionFields(automateNexusCrmConf)
  const requiredKeys = actionFields.filter(fld => fld.required).map(fld => fld.key)
  const allowedKeys = ['', ...actionFields.map(fld => fld.key)]
  const isAllowedKey = key =>
    allowedKeys.includes(key) ||
    (!!customFieldEntityByAction[automateNexusCrmConf?.mainAction] &&
      key.startsWith(CUSTOM_FIELD_PREFIX))
  const fieldMap = automateNexusCrmConf?.field_map || []

  const requiredRows = requiredKeys.map(
    key =>
      fieldMap.find(row => row.automateNexusCrmField === key) || {
        formField: '',
        automateNexusCrmField: key
      }
  )
  const optionalRows = fieldMap.filter(
    row =>
      !requiredKeys.includes(row.automateNexusCrmField) && isAllowedKey(row.automateNexusCrmField ?? '')
  )
  const rows = [...requiredRows, ...optionalRows]

  if (rows.length === 0 && allowedKeys.length > 1) {
    return [{ formField: '', automateNexusCrmField: '' }]
  }

  return rows
}

export const generateMappedField = automateNexusCrmConf =>
  syncMappedFields({ ...automateNexusCrmConf, field_map: [] })

export const checkMappedFields = automateNexusCrmConf => {
  if (!automateNexusCrmConf?.mainAction) return false

  const missingSelect = (selectsByAction[automateNexusCrmConf.mainAction] || []).some(
    select => select.required && !automateNexusCrmConf[select.key]?.length
  )

  if (missingSelect) return false

  const fieldMap = automateNexusCrmConf.field_map || []
  const mappedKeys = fieldMap.map(row => row.automateNexusCrmField)
  const missingRequired = getActionFields(automateNexusCrmConf).some(
    fld => fld.required && !mappedKeys.includes(fld.key)
  )

  if (missingRequired) return false

  const incompleteRows = fieldMap.filter(
    mappedField =>
      !mappedField.formField ||
      !mappedField.automateNexusCrmField ||
      (mappedField.formField === 'custom' && !mappedField.customValue)
  )

  return incompleteRows.length === 0
}
