import { create } from 'mutative'
import toast from 'react-hot-toast'
import bitsFetch from '../../../Utils/bitsFetch'
import { __ } from '../../../Utils/i18nwrap'
import { fieldsByAction, scopeLabels, snippetFormActions } from './staticData'

export const handleInput = (e, codeSnippetsConf, setCodeSnippetsConf) => {
  const { name, value } = e.target

  setCodeSnippetsConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf[name] = value
    })
  )
}

export const refreshCodeSnippetsScopes = (setCodeSnippetsConf, setIsLoading, notify = true) => {
  setIsLoading?.(true)

  return bitsFetch(null, 'refresh_code_snippets_scopes')
    .then(result => {
      if (result?.success && Array.isArray(result?.data?.scopes)) {
        setCodeSnippetsConf(prevConf =>
          create(prevConf, draftConf => {
            draftConf.allScopes = result.data.scopes.map(scope => ({
              label: scopeLabels[scope] || scope,
              value: scope
            }))
          })
        )

        if (notify) {
          toast.success(__('The locations are loaded.', 'bit-integrations'))
        }
        return
      }

      toast.error(
        typeof result?.data === 'string' && result.data
          ? result.data
          : __('The locations did not load. Try again.', 'bit-integrations')
      )
    })
    .catch(() => toast.error(__('The locations did not load. Try again.', 'bit-integrations')))
    .finally(() => setIsLoading?.(false))
}

export const getActionFields = codeSnippetsConf => fieldsByAction[codeSnippetsConf?.mainAction] || []

export const showContentSettings = codeSnippetsConf => {
  const { mainAction, selectedScope } = codeSnippetsConf || {}

  if (!snippetFormActions.includes(mainAction)) {
    return false
  }

  return selectedScope === 'content' || (mainAction === 'update_snippet' && !selectedScope)
}

export const syncFieldMap = (fieldMap, fields) => {
  const requiredFlds = fields.filter(field => field.required)
  const optionalKeys = fields.filter(field => !field.required).map(field => field.key)

  const requiredRows = requiredFlds.map(
    field =>
      fieldMap.find(mappedField => mappedField.codeSnippetsField === field.key) || {
        formField: '',
        codeSnippetsField: field.key
      }
  )
  const optionalRows = fieldMap.filter(
    ({ formField, codeSnippetsField }) =>
      optionalKeys.includes(codeSnippetsField) || (formField && !codeSnippetsField)
  )
  const rows = [...requiredRows, ...optionalRows]

  return rows.length > 0 ? rows : [{ formField: '', codeSnippetsField: '' }]
}

const isBlankRow = mappedField => !mappedField.formField && !mappedField.codeSnippetsField

const isMapped = (codeSnippetsConf, key) =>
  (codeSnippetsConf?.field_map || []).some(
    mappedField => mappedField.codeSnippetsField === key && mappedField.formField
  )

const hasIncompleteRow = codeSnippetsConf =>
  (codeSnippetsConf?.field_map || []).some(
    mappedField =>
      !isBlankRow(mappedField) &&
      (!mappedField.formField ||
        !mappedField.codeSnippetsField ||
        (mappedField.formField === 'custom' && !mappedField.customValue))
  )

const hasRequiredFields = codeSnippetsConf =>
  getActionFields(codeSnippetsConf)
    .filter(field => field.required)
    .every(field => isMapped(codeSnippetsConf, field.key))

const hasCustomCode = codeSnippetsConf =>
  (codeSnippetsConf?.field_map || []).some(
    mappedField => mappedField.formField === 'custom' && mappedField.codeSnippetsField === 'code'
  )

const hasUpdateChange = codeSnippetsConf =>
  getActionFields(codeSnippetsConf).some(
    ({ key }) => key !== 'snippet_id' && isMapped(codeSnippetsConf, key)
  ) ||
  ['selectedScope', 'selectedStatus', 'selectedRunPhp', 'selectedProcessShortcodes'].some(
    key => codeSnippetsConf[key]
  )

export const getConfError = codeSnippetsConf => {
  const { mainAction } = codeSnippetsConf || {}

  if (!mainAction) {
    return __('Select an action to continue.', 'bit-integrations')
  }

  if (mainAction === 'create_snippet' && !codeSnippetsConf.selectedScope) {
    return __('Select a location to continue.', 'bit-integrations')
  }

  if (!hasRequiredFields(codeSnippetsConf)) {
    return __('Map all required fields to continue.', 'bit-integrations')
  }

  if (hasIncompleteRow(codeSnippetsConf)) {
    return __('A field row is not complete. Complete the row or remove it.', 'bit-integrations')
  }

  if (hasCustomCode(codeSnippetsConf)) {
    return __(
      'Map the Code field to a trigger field. A custom value cannot hold code.',
      'bit-integrations'
    )
  }

  if (mainAction === 'update_snippet' && !hasUpdateChange(codeSnippetsConf)) {
    return __('Map a field or select a setting to change.', 'bit-integrations')
  }

  return ''
}
