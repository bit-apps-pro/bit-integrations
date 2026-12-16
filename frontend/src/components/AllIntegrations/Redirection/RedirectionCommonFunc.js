import { create } from 'mutative'
import toast from 'react-hot-toast'
import bitsFetch from '../../../Utils/bitsFetch'
import { __ } from '../../../Utils/i18nwrap'
import {
  createGroupUtilities,
  createRedirectUtilities,
  deleteLogActions,
  deleteLogUtilities,
  fieldsByAction,
  fieldsByDeleteMode,
  fieldsByMatchType,
  redirectFormActions,
  redirectIdField,
  regexMatchTypes,
  updateRedirectUtilities
} from './staticData'

const TARGET_ACTION_TYPES = ['', 'url', 'pass']

const SINGLE_TARGET_MATCH_TYPES = ['', 'url', 'page']

export const handleInput = (e, redirectionConf, setRedirectionConf) => {
  const { name, value } = e.target

  setRedirectionConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf[name] = value
    })
  )
}

const fetchList =
  (route, dataKey, confKey, successMsg, errorMsg) =>
  (setRedirectionConf, setIsLoading, notify = true) => {
    setIsLoading?.(true)

    return bitsFetch(null, route)
      .then(result => {
        if (result?.success && Array.isArray(result?.data?.[dataKey])) {
          setRedirectionConf(prevConf =>
            create(prevConf, draftConf => {
              draftConf[confKey] = result.data[dataKey]
            })
          )

          if (notify) {
            toast.success(successMsg())
          }
          return
        }
        toast.error(typeof result?.data === 'string' && result.data ? result.data : errorMsg())
      })
      .catch(() => toast.error(errorMsg()))
      .finally(() => setIsLoading?.(false))
  }

export const refreshRedirectionGroups = fetchList(
  'refresh_redirection_groups',
  'groups',
  'allGroups',
  () => __('The groups are loaded.', 'bit-integrations'),
  () => __('The groups did not load. Try again.', 'bit-integrations')
)

export const refreshRedirectionRoles = fetchList(
  'refresh_redirection_roles',
  'roles',
  'allRoles',
  () => __('The roles are loaded.', 'bit-integrations'),
  () => __('The roles did not load. Try again.', 'bit-integrations')
)

const hasTargetUrl = redirectionConf =>
  TARGET_ACTION_TYPES.includes(redirectionConf?.selectedActionType || '')

const hasUnmatchedTargetUrl = redirectionConf =>
  hasTargetUrl(redirectionConf) &&
  !SINGLE_TARGET_MATCH_TYPES.includes(redirectionConf?.selectedMatchType || '')

const getTargetLabels = redirectionConf => {
  if (redirectionConf?.selectedMatchType === 'login') {
    return {
      matched: __('Target URL When Logged In', 'bit-integrations'),
      unmatched: __('Target URL When Logged Out', 'bit-integrations')
    }
  }

  return {
    matched: hasUnmatchedTargetUrl(redirectionConf)
      ? __('Target URL When Matched', 'bit-integrations')
      : __('Target URL', 'bit-integrations'),
    unmatched: __('Target URL When Not Matched', 'bit-integrations')
  }
}

const getRedirectFields = redirectionConf => {
  const isUpdate = redirectionConf.mainAction === 'update_redirect'
  const hasUnmatched = hasUnmatchedTargetUrl(redirectionConf)
  const { matched, unmatched } = getTargetLabels(redirectionConf)

  return [
    isUpdate && redirectIdField,
    { key: 'source_url', label: __('Source URL', 'bit-integrations'), required: !isUpdate },
    hasTargetUrl(redirectionConf) && {
      key: 'target_url',
      label: matched,
      required: !isUpdate && !hasUnmatched
    },
    ...(fieldsByMatchType[redirectionConf.selectedMatchType] || []),
    hasUnmatched && { key: 'unmatched_target_url', label: unmatched, required: false },
    { key: 'title', label: __('Title', 'bit-integrations'), required: false },
    { key: 'position', label: __('Position', 'bit-integrations'), required: false }
  ].filter(Boolean)
}

export const getActionFields = redirectionConf => {
  const { mainAction, selectedDeleteMode } = redirectionConf || {}

  if (redirectFormActions.includes(mainAction)) {
    return getRedirectFields(redirectionConf)
  }

  if (deleteLogActions.includes(mainAction)) {
    return fieldsByDeleteMode[selectedDeleteMode] || []
  }

  return fieldsByAction[mainAction] || []
}

export const getActionUtilities = redirectionConf => {
  const { mainAction, selectedMatchType, selectedDeleteMode } = redirectionConf || {}

  if (redirectFormActions.includes(mainAction)) {
    const utilities =
      mainAction === 'create_redirect' ? createRedirectUtilities : updateRedirectUtilities

    return utilities.filter(
      ({ key }) => key !== 'selected_match_is_regex' || regexMatchTypes.includes(selectedMatchType)
    )
  }

  if (mainAction === 'create_group') {
    return createGroupUtilities
  }

  return deleteLogActions.includes(mainAction) && selectedDeleteMode === 'filtered'
    ? deleteLogUtilities
    : []
}

export const syncFieldMap = (fieldMap, fields) => {
  const requiredFlds = fields.filter(field => field.required)
  const optionalKeys = fields.filter(field => !field.required).map(field => field.key)

  const requiredRows = requiredFlds.map(
    field =>
      fieldMap.find(mappedField => mappedField.redirectionField === field.key) || {
        formField: '',
        redirectionField: field.key
      }
  )
  const optionalRows = fieldMap.filter(
    ({ formField, redirectionField }) =>
      optionalKeys.includes(redirectionField) || (formField && !redirectionField)
  )
  const rows = [...requiredRows, ...optionalRows]

  return rows.length > 0 ? rows : [{ formField: '', redirectionField: '' }]
}

const isBlankRow = mappedField => !mappedField.formField && !mappedField.redirectionField

const isMapped = (redirectionConf, key) =>
  (redirectionConf?.field_map || []).some(
    mappedField => mappedField.redirectionField === key && mappedField.formField
  )

export const checkMappedFields = redirectionConf => {
  const hasInvalidRow = (redirectionConf?.field_map || []).some(
    mappedField =>
      !isBlankRow(mappedField) &&
      (!mappedField.formField ||
        !mappedField.redirectionField ||
        (mappedField.formField === 'custom' && !mappedField.customValue))
  )

  return (
    !hasInvalidRow &&
    getActionFields(redirectionConf)
      .filter(field => field.required)
      .every(field => isMapped(redirectionConf, field.key))
  )
}

const getRedirectFormError = redirectionConf => {
  const isUpdate = redirectionConf.mainAction === 'update_redirect'

  if (!isUpdate && !redirectionConf.selectedGroup) {
    return __('Select a group to continue.', 'bit-integrations')
  }

  if (!isUpdate && !redirectionConf.selectedActionType) {
    return __('Select an action type to continue.', 'bit-integrations')
  }

  if (!isUpdate && !redirectionConf.selectedMatchType) {
    return __('Select a match type to continue.', 'bit-integrations')
  }

  if (redirectionConf.selectedMatchType === 'role' && !redirectionConf.selectedRole) {
    return __('Select a role to continue.', 'bit-integrations')
  }

  if (
    !isUpdate &&
    hasUnmatchedTargetUrl(redirectionConf) &&
    !isMapped(redirectionConf, 'target_url') &&
    !isMapped(redirectionConf, 'unmatched_target_url')
  ) {
    return __('Map one or more target URLs to continue.', 'bit-integrations')
  }

  const hasChange =
    getActionFields(redirectionConf).some(
      ({ key }) => key !== 'redirect_id' && isMapped(redirectionConf, key)
    ) ||
    [
      'selectedGroup',
      'selectedActionType',
      'selectedHttpCode',
      'selectedMatchType',
      'selectedQueryParameters'
    ].some(key => redirectionConf[key]) ||
    Object.keys(redirectionConf.utilities || {}).length > 0

  return hasChange ? '' : __('Set one or more details to change to continue.', 'bit-integrations')
}

const getDeleteLogsError = redirectionConf => {
  if (!redirectionConf.selectedDeleteMode) {
    return __('Select the entries to delete to continue.', 'bit-integrations')
  }

  const hasFilter =
    redirectionConf.selectedRequestMethod ||
    fieldsByDeleteMode.filtered.some(({ key }) => isMapped(redirectionConf, key))

  return redirectionConf.selectedDeleteMode === 'filtered' && !hasFilter
    ? __('Set one or more filters to continue.', 'bit-integrations')
    : ''
}

export const getConfError = redirectionConf => {
  const { mainAction } = redirectionConf || {}

  if (!mainAction) {
    return __('Select an action to continue.', 'bit-integrations')
  }

  if (mainAction === 'create_group' && !redirectionConf.selectedModule) {
    return __('Select a module to continue.', 'bit-integrations')
  }

  if (!checkMappedFields(redirectionConf)) {
    return __('Map all required fields to continue.', 'bit-integrations')
  }

  if (redirectFormActions.includes(mainAction)) {
    return getRedirectFormError(redirectionConf)
  }

  if (deleteLogActions.includes(mainAction)) {
    return getDeleteLogsError(redirectionConf)
  }

  if (
    mainAction === 'update_group' &&
    !isMapped(redirectionConf, 'name') &&
    !redirectionConf.selectedModule
  ) {
    return __('Map a name or select a module to continue.', 'bit-integrations')
  }

  return ''
}
