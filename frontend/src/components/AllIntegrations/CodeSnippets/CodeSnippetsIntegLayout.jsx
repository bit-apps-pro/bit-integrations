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
import {
  getActionFields,
  refreshCodeSnippetsScopes,
  showContentSettings,
  syncFieldMap
} from './CodeSnippetsCommonFunc'
import CodeSnippetsFieldMap from './CodeSnippetsFieldMap'
import { actionNotes, modules, snippetFormActions, statusOptions, yesNoOptions } from './staticData'

const SELECTED_KEYS = ['selectedScope', 'selectedStatus', 'selectedRunPhp', 'selectedProcessShortcodes']

const DEFAULTS_BY_ACTION = {
  create_snippet: { selectedStatus: 'inactive' }
}

export default function CodeSnippetsIntegLayout({
  formFields,
  codeSnippetsConf,
  setCodeSnippetsConf,
  isLoading,
  setIsLoading
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi
  const { mainAction } = codeSnippetsConf || {}
  const isSnippetForm = snippetFormActions.includes(mainAction)
  const isCreate = mainAction === 'create_snippet'

  useEffect(() => {
    if (isSnippetForm) {
      refreshCodeSnippetsScopes(setCodeSnippetsConf, setIsLoading, false)
    }
  }, [])

  const handleMainAction = value => {
    setCodeSnippetsConf(prevConf =>
      create(prevConf, draftConf => {
        SELECTED_KEYS.forEach(key => delete draftConf[key])
        Object.assign(draftConf, DEFAULTS_BY_ACTION[value])
        draftConf.mainAction = value
        draftConf.field_map = syncFieldMap([], getActionFields(draftConf))
      })
    )

    if (snippetFormActions.includes(value)) {
      refreshCodeSnippetsScopes(setCodeSnippetsConf, setIsLoading, false)
    }
  }

  const setConfValue = (key, value) => {
    setCodeSnippetsConf(prevConf =>
      create(prevConf, draftConf => {
        if (value) {
          draftConf[key] = value
        } else {
          delete draftConf[key]
        }

        if (key === 'selectedScope' && value !== 'content' && isCreate) {
          delete draftConf.selectedRunPhp
          delete draftConf.selectedProcessShortcodes
        }
      })
    )
  }

  const actionFields = getActionFields(codeSnippetsConf)
  const requiredCount = actionFields.filter(field => field.required).length
  const hasOptionalFields = actionFields.length > requiredCount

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
          defaultValue={codeSnippetsConf?.[confKey] ?? null}
          className="btcd-paper-drpdwn w-5"
          options={options}
          onChange={val => setConfValue(confKey, val)}
          singleSelect
          closeOnSelect
          clearable={!required}
        />
        {refresh && (
          <button
            onClick={() => refresh(setCodeSnippetsConf, setIsLoading)}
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

      {isSnippetForm && (
        <>
          {selectRow({
            confKey: 'selectedScope',
            label: __('Location', 'bit-integrations'),
            options: codeSnippetsConf?.allScopes || [],
            required: isCreate,
            refresh: refreshCodeSnippetsScopes,
            refreshLabel: __('Refresh Locations', 'bit-integrations')
          })}
          {selectRow({
            confKey: 'selectedStatus',
            label: __('Status', 'bit-integrations'),
            options: statusOptions,
            required: false
          })}
        </>
      )}

      {showContentSettings(codeSnippetsConf) && (
        <>
          {selectRow({
            confKey: 'selectedRunPhp',
            label: __('Evaluate PHP Code', 'bit-integrations'),
            options: yesNoOptions,
            required: false
          })}
          {selectRow({
            confKey: 'selectedProcessShortcodes',
            label: __('Evaluate Additional Shortcode Tags', 'bit-integrations'),
            options: yesNoOptions,
            required: false
          })}
        </>
      )}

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
              <b>{__('Code Snippets Fields', 'bit-integrations')}</b>
            </div>
          </div>

          {codeSnippetsConf?.field_map?.map((itm, i) => (
            <CodeSnippetsFieldMap
              key={i < requiredCount ? itm.codeSnippetsField : `${i}-${itm.codeSnippetsField}`}
              i={i}
              field={itm}
              codeSnippetsConf={codeSnippetsConf}
              formFields={formFields}
              setCodeSnippetsConf={setCodeSnippetsConf}
            />
          ))}
          {hasOptionalFields && (
            <div className="txt-center btcbi-field-map-button mt-2">
              <button
                onClick={() =>
                  addFieldMap(codeSnippetsConf.field_map.length, codeSnippetsConf, setCodeSnippetsConf)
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
    </>
  )
}
