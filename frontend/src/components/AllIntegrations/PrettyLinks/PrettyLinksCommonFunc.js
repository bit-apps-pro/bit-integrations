import { create } from 'mutative'
import toast from 'react-hot-toast'
import bitsFetch from '../../../Utils/bitsFetch'
import { __ } from '../../../Utils/i18nwrap'
import { fieldsByAction, selectedKeys } from './staticData'

export const handleInput = (e, prettyLinksConf, setPrettyLinksConf) => {
  const { name, value } = e.target

  setPrettyLinksConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf[name] = value
    })
  )
}

export const refreshPrettyLinksRedirectTypes = (setPrettyLinksConf, setIsLoading, notify = true) => {
  setIsLoading?.(true)

  return bitsFetch(null, 'refresh_pretty_links_redirect_types')
    .then(result => {
      if (result?.success && Array.isArray(result?.data?.redirectTypes)) {
        setPrettyLinksConf(prevConf =>
          create(prevConf, draftConf => {
            draftConf.allRedirectTypes = result.data.redirectTypes.map(({ label, value }) => ({
              label,
              value: String(value)
            }))
          })
        )

        if (notify) {
          toast.success(__('The redirect types are loaded.', 'bit-integrations'))
        }
        return
      }

      toast.error(
        typeof result?.data === 'string' && result.data
          ? result.data
          : __('The redirect types did not load. Try again.', 'bit-integrations')
      )
    })
    .catch(() => toast.error(__('The redirect types did not load. Try again.', 'bit-integrations')))
    .finally(() => setIsLoading?.(false))
}

export const getActionFields = prettyLinksConf => fieldsByAction[prettyLinksConf?.mainAction] || []

export const syncFieldMap = (fieldMap, fields) => {
  const requiredFlds = fields.filter(field => field.required)
  const optionalKeys = fields.filter(field => !field.required).map(field => field.key)

  const requiredRows = requiredFlds.map(
    field =>
      fieldMap.find(mappedField => mappedField.prettyLinksField === field.key) || {
        formField: '',
        prettyLinksField: field.key
      }
  )
  const optionalRows = fieldMap.filter(
    ({ formField, prettyLinksField }) =>
      optionalKeys.includes(prettyLinksField) || (formField && !prettyLinksField)
  )
  const rows = [...requiredRows, ...optionalRows]

  return rows.length > 0 ? rows : [{ formField: '', prettyLinksField: '' }]
}

const isBlankRow = mappedField => !mappedField.formField && !mappedField.prettyLinksField

const isMapped = (prettyLinksConf, key) =>
  (prettyLinksConf?.field_map || []).some(
    mappedField => mappedField.prettyLinksField === key && mappedField.formField
  )

const hasIncompleteRow = prettyLinksConf =>
  (prettyLinksConf?.field_map || []).some(
    mappedField =>
      !isBlankRow(mappedField) &&
      (!mappedField.formField ||
        !mappedField.prettyLinksField ||
        (mappedField.formField === 'custom' && !mappedField.customValue))
  )

const hasRequiredFields = prettyLinksConf =>
  getActionFields(prettyLinksConf)
    .filter(field => field.required)
    .every(field => isMapped(prettyLinksConf, field.key))

const hasEncodedCustomUrl = prettyLinksConf =>
  (prettyLinksConf?.field_map || []).some(
    ({ formField, prettyLinksField, customValue }) =>
      formField === 'custom' && prettyLinksField === 'url' && /%[0-9a-f]{2}/i.test(customValue)
  )

const hasUpdateChange = prettyLinksConf =>
  getActionFields(prettyLinksConf).some(
    ({ key }) => key !== 'link_id' && isMapped(prettyLinksConf, key)
  ) || selectedKeys.some(key => prettyLinksConf[key])

export const getConfError = prettyLinksConf => {
  const { mainAction } = prettyLinksConf || {}

  if (!mainAction) {
    return __('Select an action to continue.', 'bit-integrations')
  }

  if (!hasRequiredFields(prettyLinksConf)) {
    return __('Map all required fields to continue.', 'bit-integrations')
  }

  if (hasIncompleteRow(prettyLinksConf)) {
    return __('A field row is not complete. Complete the row or remove it.', 'bit-integrations')
  }

  if (hasEncodedCustomUrl(prettyLinksConf)) {
    return __(
      'The custom Target URL has codes such as %20. Bit Integrations cannot save them. Map a trigger field or use a URL without these codes.',
      'bit-integrations'
    )
  }

  if (mainAction === 'update_link' && !hasUpdateChange(prettyLinksConf)) {
    return __('Map a field or select a setting to change.', 'bit-integrations')
  }

  return ''
}
