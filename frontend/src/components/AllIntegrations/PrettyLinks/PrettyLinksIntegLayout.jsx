import { Fragment, useEffect } from 'react'
import { create } from 'mutative'
import MultiSelect from 'react-multiple-select-dropdown-lite'
import { useRecoilValue } from 'recoil'
import { $appConfigState } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import Loader from '../../Loaders/Loader'
import Note from '../../Utilities/Note'
import { checkIsPro, getProLabel } from '../../Utilities/ProUtilHelpers'
import { addFieldMap } from '../IntegrationHelpers/IntegrationHelpers'
import { getActionFields, refreshPrettyLinksRedirectTypes, syncFieldMap } from './PrettyLinksCommonFunc'
import PrettyLinksFieldMap from './PrettyLinksFieldMap'
import {
  actionNotes,
  linkFormActions,
  modules,
  selectedKeys,
  yesNoOptions,
  yesNoSettings
} from './staticData'

export default function PrettyLinksIntegLayout({
  formFields,
  prettyLinksConf,
  setPrettyLinksConf,
  isLoading,
  setIsLoading
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi
  const { mainAction } = prettyLinksConf || {}
  const isLinkForm = linkFormActions.includes(mainAction)

  useEffect(() => {
    if (isLinkForm) {
      refreshPrettyLinksRedirectTypes(setPrettyLinksConf, setIsLoading, false)
    }
  }, [])

  const handleMainAction = value => {
    setPrettyLinksConf(prevConf =>
      create(prevConf, draftConf => {
        selectedKeys.forEach(key => delete draftConf[key])
        draftConf.mainAction = value
        draftConf.field_map = syncFieldMap([], getActionFields(draftConf))
      })
    )

    if (linkFormActions.includes(value)) {
      refreshPrettyLinksRedirectTypes(setPrettyLinksConf, setIsLoading, false)
    }
  }

  const setConfValue = (key, value) => {
    setPrettyLinksConf(prevConf =>
      create(prevConf, draftConf => {
        if (value) {
          draftConf[key] = value
        } else {
          delete draftConf[key]
        }
      })
    )
  }

  const actionFields = getActionFields(prettyLinksConf)
  const requiredCount = actionFields.filter(field => field.required).length
  const hasOptionalFields = actionFields.length > requiredCount

  const selectRow = ({ confKey, label, hint, options, refresh, refreshLabel }) => (
    <Fragment key={confKey}>
      <br />
      <div className="flx">
        <b className="wdt-200 d-in-b">
          {label} {__('(optional)', 'bit-integrations')}:
        </b>
        <MultiSelect
          key={`${mainAction}-${confKey}-${options.length}`}
          title={confKey}
          defaultValue={prettyLinksConf?.[confKey] ?? null}
          className="btcd-paper-drpdwn w-5"
          options={options}
          onChange={val => setConfValue(confKey, val)}
          singleSelect
          closeOnSelect
          clearable
        />
        {refresh && (
          <button
            onClick={() => refresh(setPrettyLinksConf, setIsLoading)}
            className="icn-btn sh-sm ml-2 mr-2 tooltip"
            style={{ '--tooltip-txt': `'${refreshLabel}'` }}
            type="button"
            aria-label={refreshLabel}
            disabled={isLoading}>
            &#x21BB;
          </button>
        )}
      </div>
      <div style={{ margin: '4px 0 0 200px', fontSize: 13, color: '#57606a' }}>{hint}</div>
    </Fragment>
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

      {isLinkForm && (
        <>
          {selectRow({
            confKey: 'selectedRedirectType',
            label: __('Redirect Type', 'bit-integrations'),
            hint: __(
              'Use 302 if the target URL can change later. Use 301 for a permanent redirect.',
              'bit-integrations'
            ),
            options: prettyLinksConf?.allRedirectTypes || [],
            refresh: refreshPrettyLinksRedirectTypes,
            refreshLabel: __('Refresh Redirect Types', 'bit-integrations')
          })}
          {yesNoSettings.map(setting => selectRow({ ...setting, options: yesNoOptions }))}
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
              <b>{__('Pretty Links Fields', 'bit-integrations')}</b>
            </div>
          </div>

          {prettyLinksConf?.field_map?.map((itm, i) => (
            <PrettyLinksFieldMap
              key={i < requiredCount ? itm.prettyLinksField : `${i}-${itm.prettyLinksField}`}
              i={i}
              field={itm}
              prettyLinksConf={prettyLinksConf}
              formFields={formFields}
              setPrettyLinksConf={setPrettyLinksConf}
            />
          ))}
          {hasOptionalFields && (
            <div className="txt-center btcbi-field-map-button mt-2">
              <button
                onClick={() =>
                  addFieldMap(prettyLinksConf.field_map.length, prettyLinksConf, setPrettyLinksConf)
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
