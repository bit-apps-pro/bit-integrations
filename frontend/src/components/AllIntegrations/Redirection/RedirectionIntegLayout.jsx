import { useEffect } from 'react'
import { create } from 'mutative'
import MultiSelect from 'react-multiple-select-dropdown-lite'
import { useRecoilValue } from 'recoil'
import { $appConfigState } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import Loader from '../../Loaders/Loader'
import Note from '../../Utilities/Note'
import { checkIsPro, getProLabel } from '../../Utilities/ProUtilHelpers'
import { addFieldMap } from '../IntegrationHelpers/IntegrationHelpers'
import RedirectionActions from './RedirectionActions'
import {
  getActionFields,
  getActionUtilities,
  refreshRedirectionGroups,
  refreshRedirectionRoles,
  syncFieldMap
} from './RedirectionCommonFunc'
import RedirectionFieldMap from './RedirectionFieldMap'
import {
  actionNotes,
  actionTypeOptions,
  defaultHttpCodes,
  deleteLogActions,
  deleteModeOptions,
  httpCodeOptionsByActionType,
  matchTypeOptions,
  moduleActions,
  moduleOptions,
  modules,
  queryParameterOptions,
  redirectFormActions,
  regexMatchTypes,
  requestMethodOptions
} from './staticData'

const SELECTED_KEYS = [
  'selectedGroup',
  'selectedActionType',
  'selectedHttpCode',
  'selectedMatchType',
  'selectedRole',
  'selectedQueryParameters',
  'selectedModule',
  'selectedDeleteMode',
  'selectedRequestMethod'
]

const DEFAULTS_BY_ACTION = {
  create_redirect: { selectedActionType: 'url', selectedHttpCode: '301', selectedMatchType: 'url' },
  create_group: { selectedModule: '1' }
}

export default function RedirectionIntegLayout({
  formFields,
  redirectionConf,
  setRedirectionConf,
  isLoading,
  setIsLoading
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi
  const { mainAction } = redirectionConf || {}
  const isCreateRedirect = mainAction === 'create_redirect'
  const isRedirectForm = redirectFormActions.includes(mainAction)

  useEffect(() => {
    if (isRedirectForm) {
      refreshRedirectionGroups(setRedirectionConf, setIsLoading, false)
    }

    if (redirectionConf?.selectedMatchType === 'role') {
      refreshRedirectionRoles(setRedirectionConf, setIsLoading, false)
    }
  }, [])

  const handleMainAction = value => {
    setRedirectionConf(prevConf =>
      create(prevConf, draftConf => {
        SELECTED_KEYS.forEach(key => delete draftConf[key])
        Object.assign(draftConf, DEFAULTS_BY_ACTION[value])
        draftConf.mainAction = value
        draftConf.utilities = {}
        draftConf.field_map = syncFieldMap([], getActionFields(draftConf))
      })
    )

    if (redirectFormActions.includes(value)) {
      refreshRedirectionGroups(setRedirectionConf, setIsLoading, false)
    }
  }

  const setConfValue = (key, value) => {
    if (key === 'selectedMatchType' && value === 'role') {
      refreshRedirectionRoles(setRedirectionConf, setIsLoading, false)
    }

    setRedirectionConf(prevConf =>
      create(prevConf, draftConf => {
        if (value) {
          draftConf[key] = value
        } else {
          delete draftConf[key]
        }

        if (key === 'selectedActionType') {
          delete draftConf.selectedHttpCode

          if (isCreateRedirect && defaultHttpCodes[value]) {
            draftConf.selectedHttpCode = defaultHttpCodes[value]
          }
        }

        if (key === 'selectedMatchType') {
          delete draftConf.selectedRole

          if (value !== 'role') {
            delete draftConf.allRoles
          }

          if (!regexMatchTypes.includes(value)) {
            delete draftConf.utilities?.selected_match_is_regex
          }
        }

        if (key === 'selectedDeleteMode') {
          delete draftConf.selectedRequestMethod
          draftConf.utilities = {}
        }

        draftConf.field_map = syncFieldMap(draftConf.field_map, getActionFields(draftConf))
      })
    )
  }

  const actionFields = getActionFields(redirectionConf)
  const requiredCount = actionFields.filter(field => field.required).length
  const hasOptionalFields = actionFields.length > requiredCount
  const httpCodeOptions = httpCodeOptionsByActionType[redirectionConf?.selectedActionType || 'url']

  const selectRow = ({ confKey, label, options, required, refresh, refreshLabel }) => (
    <>
      <br />
      <div className="flx">
        <b className="wdt-200 d-in-b">
          {required ? `${label}:` : `${label} ${__('(optional)', 'bit-integrations')}:`}
        </b>
        <MultiSelect
          key={`${mainAction}-${confKey}-${options.length}`}
          title={confKey}
          defaultValue={redirectionConf?.[confKey] ?? null}
          className="btcd-paper-drpdwn w-5"
          options={options}
          onChange={val => setConfValue(confKey, val)}
          singleSelect
          closeOnSelect
        />
        {refresh && (
          <button
            onClick={() => refresh(setRedirectionConf, setIsLoading)}
            className="icn-btn sh-sm ml-2 mr-2 tooltip"
            style={{ '--tooltip-txt': `'${refreshLabel}'` }}
            type="button"
            aria-label={refreshLabel}
            disabled={isLoading}>
            &#x21BB;
          </button>
        )}
      </div>
    </>
  )

  return (
    <>
      <br />
      <div className="flx">
        <b className="wdt-200 d-in-b">{__('Action:', 'bit-integrations')}</b>
        <MultiSelect
          title="mainAction"
          defaultValue={mainAction ?? null}
          className="mt-2 w-5"
          onChange={value => handleMainAction(value)}
          options={modules.map(action => ({
            label: checkIsPro(isPro, action.is_pro) ? action.label : getProLabel(action.label),
            value: action.name,
            disabled: !checkIsPro(isPro, action.is_pro)
          }))}
          singleSelect
          closeOnSelect
        />
      </div>

      {isRedirectForm && (
        <>
          {selectRow({
            confKey: 'selectedGroup',
            label: __('Group', 'bit-integrations'),
            options: redirectionConf?.allGroups || [],
            required: isCreateRedirect,
            refresh: refreshRedirectionGroups,
            refreshLabel: __('Refresh Groups', 'bit-integrations')
          })}
          {selectRow({
            confKey: 'selectedActionType',
            label: __('Action Type', 'bit-integrations'),
            options: actionTypeOptions,
            required: isCreateRedirect
          })}
          {httpCodeOptions &&
            selectRow({
              confKey: 'selectedHttpCode',
              label: __('HTTP Code', 'bit-integrations'),
              options: httpCodeOptions,
              required: false
            })}
          {selectRow({
            confKey: 'selectedMatchType',
            label: __('Match Type', 'bit-integrations'),
            options: matchTypeOptions,
            required: isCreateRedirect
          })}
          {redirectionConf?.selectedMatchType === 'role' &&
            selectRow({
              confKey: 'selectedRole',
              label: __('Role', 'bit-integrations'),
              options: redirectionConf?.allRoles || [],
              required: true,
              refresh: refreshRedirectionRoles,
              refreshLabel: __('Refresh Roles', 'bit-integrations')
            })}
          {selectRow({
            confKey: 'selectedQueryParameters',
            label: __('Query Parameters', 'bit-integrations'),
            options: queryParameterOptions,
            required: false
          })}
        </>
      )}

      {moduleActions.includes(mainAction) &&
        selectRow({
          confKey: 'selectedModule',
          label: __('Module', 'bit-integrations'),
          options: moduleOptions,
          required: mainAction === 'create_group'
        })}

      {deleteLogActions.includes(mainAction) &&
        selectRow({
          confKey: 'selectedDeleteMode',
          label: __('Entries to Delete', 'bit-integrations'),
          options: deleteModeOptions,
          required: true
        })}

      {redirectionConf?.selectedDeleteMode === 'filtered' &&
        selectRow({
          confKey: 'selectedRequestMethod',
          label: __('Request Method', 'bit-integrations'),
          options: requestMethodOptions,
          required: false
        })}

      {isLoading && (
        <Loader
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: 100,
            transform: 'scale(0.7)'
          }}
        />
      )}

      {actionNotes[mainAction] && (
        <>
          <br />
          <Note note={actionNotes[mainAction][0]}>
            {actionNotes[mainAction].slice(1).map(text => (
              <div key={text} className="note-text mt-2">
                {text}
              </div>
            ))}
          </Note>
        </>
      )}

      {mainAction && actionFields.length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Map Fields', 'bit-integrations')}</b>
          <div className="btcd-hr mt-1" />
          <div className="flx flx-around mt-2 mb-2 btcbi-field-map-label">
            <div className="txt-dp">
              <b>{__('Form Fields', 'bit-integrations')}</b>
            </div>
            <div className="txt-dp">
              <b>{__('Redirection Fields', 'bit-integrations')}</b>
            </div>
          </div>

          {redirectionConf?.field_map?.map((itm, i) => (
            <RedirectionFieldMap
              key={
                i < requiredCount ? `redirection-${itm.redirectionField}` : `redirection-optional-${i}`
              }
              i={i}
              field={itm}
              redirectionConf={redirectionConf}
              formFields={formFields}
              setRedirectionConf={setRedirectionConf}
            />
          ))}
          {hasOptionalFields && (
            <div className="txt-center btcbi-field-map-button mt-2">
              <button
                onClick={() =>
                  addFieldMap(redirectionConf.field_map.length, redirectionConf, setRedirectionConf)
                }
                className="icn-btn sh-sm"
                type="button">
                +
              </button>
            </div>
          )}
          <br />
        </div>
      )}

      {getActionUtilities(redirectionConf).length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Utilities', 'bit-integrations')}</b>
          <div className="btcd-hr mt-1" />
          <RedirectionActions
            redirectionConf={redirectionConf}
            setRedirectionConf={setRedirectionConf}
          />
        </div>
      )}
    </>
  )
}
