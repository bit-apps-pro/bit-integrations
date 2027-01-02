import { create } from 'mutative'
import toast from 'react-hot-toast'
import bitsFetch from '../../../Utils/bitsFetch'
import { __, sprintf } from '../../../Utils/i18nwrap'
import { fieldsByAction, needsOptionalValue, selectsByAction, utilitiesByAction } from './staticData'

const routes = {
  commands: 'insta_wp_get_commands',
  libraryCommands: 'insta_wp_get_library_commands',
  plans: 'insta_wp_get_plans',
  presets: 'insta_wp_get_presets',
  snapshots: 'insta_wp_get_snapshots',
  sshKeys: 'insta_wp_get_ssh_keys',
  tags: 'insta_wp_get_tags',
  templates: 'insta_wp_get_templates',
  versions: 'insta_wp_get_versions'
}

const pendingFetches = new WeakMap()

const trackFetch = (setIsLoading, change) => {
  const count = (pendingFetches.get(setIsLoading) || 0) + change

  pendingFetches.set(setIsLoading, count)
  setIsLoading(count > 0)
}

const getErrorText = data => {
  const text = typeof data === 'string' ? data.trim() : ''

  return text && !text.startsWith('<') ? text : __('Cannot get the list. Try again.', 'bit-integrations')
}

export const handleInput = (e, setInstaWpConf) => {
  const { name, value } = e.target

  setInstaWpConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf[name] = value
    })
  )
}

export const handleCustomValue = (value, index, setInstaWpConf) => {
  setInstaWpConf(prevConf =>
    create(prevConf, draftConf => {
      if (draftConf.field_map[index]) {
        draftConf.field_map[index].customValue = value?.target?.value ?? value
      }
    })
  )
}

export const deleteFieldRow = (index, setInstaWpConf) => {
  setInstaWpConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf.field_map.splice(index, 1)
    })
  )
}

const getCommandFields = conf => {
  if (conf?.mainAction !== 'run_command') return []

  const command = conf.default?.commands?.find(({ id }) => id === conf.command_id)

  return (command?.arguments || []).map(name => ({
    key: `argument_${name}`,
    label: name,
    required: true
  }))
}

export const getActionFields = conf => [
  ...(fieldsByAction[conf?.mainAction] || []).filter(
    ({ recordTypes }) => !recordTypes || recordTypes.includes(conf.record_type)
  ),
  ...getCommandFields(conf)
]

export const generateMappedField = (conf, currentRows = []) => {
  const fields = getActionFields(conf)
  const requiredKeys = fields.filter(fld => fld.required).map(fld => fld.key)
  const optionalKeys = fields.filter(fld => !fld.required).map(fld => fld.key)

  return [
    ...requiredKeys.map(
      key => currentRows.find(row => row.instaWpField === key) || { formField: '', instaWpField: key }
    ),
    ...currentRows.filter(row => optionalKeys.includes(row.instaWpField))
  ]
}

export const fetchSource = (source, conf, setConf, setIsLoading, silent = false) => {
  trackFetch(setIsLoading, 1)

  const request = bitsFetch({ connection_id: conf?.connection_id }, routes[source])
    .then(result => {
      if (!result?.success) {
        throw new Error(getErrorText(result?.data))
      }

      setConf(prevConf => {
        if (prevConf.connection_id !== conf.connection_id) return prevConf

        const nextConf = create(prevConf, draftConf => {
          draftConf.default = { ...draftConf.default, [source]: result.data || [] }
        })

        if (source !== 'commands' || nextConf.mainAction !== 'run_command') return nextConf

        return { ...nextConf, field_map: generateMappedField(nextConf, nextConf.field_map) }
      })

      return __('List refreshed', 'bit-integrations')
    })
    .finally(() => trackFetch(setIsLoading, -1))

  if (silent) {
    return request.catch(error => toast.error(error.message))
  }

  return toast.promise(request, {
    error: error => error.message,
    loading: __('Loading the list...', 'bit-integrations'),
    success: message => message
  })
}

export const getActionSelects = conf =>
  (selectsByAction[conf?.mainAction] || []).filter(
    ({ when }) => !when || conf?.[when.key] === when.value
  )

export const getSelectOptions = ({ listKey, options, source, valueKey = 'id' }, conf) => {
  if (options) return options

  const list = conf?.default?.[source]
  const items = (listKey ? list?.[listKey] : list) || []

  return items.map(item => ({
    label:
      items.filter(({ name }) => name === item.name).length > 1
        ? `${item.name} (#${item.id})`
        : item.name,
    value: String(item[valueKey])
  }))
}

export const fetchActionSources = (conf, setConf, setIsLoading) => {
  const inputs = [...getActionSelects(conf), ...(utilitiesByAction[conf?.mainAction] || [])]
  const sources = new Set(inputs.map(({ source }) => source).filter(Boolean))

  sources.forEach(source => fetchSource(source, conf, setConf, setIsLoading, true))
}

export const getOptionsKey = options => options.map(({ label, value }) => `${value}:${label}`).join('|')

const isRowFilled = ({ customValue, formField, instaWpField }) =>
  Boolean(formField && instaWpField && (formField !== 'custom' || customValue))

const isMissingFromList = (select, value, conf) => {
  if (!select.source || !value?.length || !conf.default?.[select.source]) return false

  const values = getSelectOptions(select, conf).map(option => option.value)

  return String(value)
    .split(',')
    .some(id => !values.includes(id))
}

const getMissingValueError = name =>
  sprintf(
    __(
      'The saved value of "%s" is not in your InstaWP account. Select a different value.',
      'bit-integrations'
    ),
    name
  )

export const getFormError = conf => {
  if (!conf?.mainAction) return __('Select an action.', 'bit-integrations')

  const selects = getActionSelects(conf)
  const emptySelect = selects.find(select => select.required && !conf[select.key]?.length)

  if (emptySelect) {
    return sprintf(__('"%s" is empty. Fill it.', 'bit-integrations'), emptySelect.label)
  }

  const missingSelect = selects.find(select => isMissingFromList(select, conf[select.key], conf))

  if (missingSelect) return getMissingValueError(missingSelect.label)

  const missingUtility = (utilitiesByAction[conf.mainAction] || []).find(utility =>
    isMissingFromList(utility, conf.utilities?.[`selected_${utility.key}`], conf)
  )

  if (missingUtility) return getMissingValueError(missingUtility.title)

  const rows = conf.field_map || []
  const requiredFields = getActionFields(conf).filter(fld => fld.required)
  const unmappedField = requiredFields.find(
    ({ key }) => !rows.some(row => row.instaWpField === key && isRowFilled(row))
  )

  if (unmappedField) {
    return sprintf(__('"%s" is empty. Map a field to it.', 'bit-integrations'), unmappedField.label)
  }

  if (!rows.every(isRowFilled)) {
    return __('Some optional rows are empty. Fill them or delete them.', 'bit-integrations')
  }

  const hasOptionalValue =
    rows.length > requiredFields.length || Object.values(conf.utilities || {}).some(Boolean)

  if (needsOptionalValue.includes(conf.mainAction) && !hasOptionalValue) {
    return __('There is nothing to change. Map or select at least one more value.', 'bit-integrations')
  }

  return ''
}
