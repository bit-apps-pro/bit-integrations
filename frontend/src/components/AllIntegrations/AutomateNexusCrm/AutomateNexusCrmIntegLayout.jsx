import { useEffect } from 'react'
import { create } from 'mutative'
import MultiSelect from 'react-multiple-select-dropdown-lite'
import { useRecoilValue } from 'recoil'
import { $appConfigState } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import Loader from '../../Loaders/Loader'
import Note from '../../Utilities/Note'
import { checkIsPro, getProLabel } from '../../Utilities/ProUtilHelpers'
import { addFieldMap } from '../GlobalIntegrationHelper'
import AutomateNexusCrmActions from './AutomateNexusCrmActions'
import {
  CUSTOM_FIELDS_SOURCE,
  fetchActionSources,
  fetchSource,
  generateMappedField,
  syncMappedFields
} from './AutomateNexusCrmCommonFunc'
import AutomateNexusCrmFieldMap from './AutomateNexusCrmFieldMap'
import {
  customFieldEntityByAction,
  modules,
  notesByAction,
  selectKeys,
  selectsByAction,
  utilitiesByAction
} from './staticData'
import 'react-multiple-select-dropdown-lite/dist/index.css'

export default function AutomateNexusCrmIntegLayout({
  formFields,
  automateNexusCrmConf,
  setAutomateNexusCrmConf,
  isLoading,
  setIsLoading
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi

  const action = automateNexusCrmConf?.mainAction
  const selects = selectsByAction[action] || []

  useEffect(() => {
    if (action && automateNexusCrmConf?.connection_id) {
      fetchActionSources(automateNexusCrmConf, setAutomateNexusCrmConf, setIsLoading)
    }
  }, [])

  const actionOptions = [...new Set(modules.map(({ group }) => group))].map(group => ({
    childs: modules
      .filter(module => module.group === group)
      .map(module => ({
        disabled: !checkIsPro(isPro, module.is_pro),
        label: checkIsPro(isPro, module.is_pro) ? module.label : getProLabel(module.label),
        value: module.name
      })),
    title: group,
    type: 'group'
  }))

  const handleMainAction = value => {
    const nextConf = create(automateNexusCrmConf, draftConf => {
      draftConf.mainAction = value
      draftConf.utilities = {}
      selectKeys.forEach(key => {
        delete draftConf[key]
      })
    })

    nextConf.field_map = generateMappedField(nextConf)
    setAutomateNexusCrmConf(nextConf)
    fetchActionSources(nextConf, setAutomateNexusCrmConf, setIsLoading)
  }

  const findParent = (select, value) =>
    automateNexusCrmConf?.default?.[select.source]?.find(({ id }) => String(id) === value)?.parent

  const handleSelect = (select, value) => {
    setAutomateNexusCrmConf(prevConf => {
      const nextConf = create(prevConf, draftConf => {
        if (value) {
          draftConf[select.key] = value

          if (select.parent && !draftConf[select.parent]) {
            draftConf[select.parent] = findParent(select, value)
          }
        } else {
          delete draftConf[select.key]
        }

        if ((prevConf?.[select.key] || '') === (value || '')) return

        selects
          .filter(({ parent }) => parent === select.key)
          .forEach(({ key }) => {
            delete draftConf[key]
          })
      })

      return { ...nextConf, field_map: syncMappedFields(nextConf) }
    })
  }

  const selectOptions = select => {
    if (select.options) return select.options

    const parentValue = select.parent && automateNexusCrmConf?.[select.parent]
    const items = (automateNexusCrmConf?.default?.[select.source] || []).filter(
      item => !parentValue || item.parent === parentValue
    )

    return items.map(({ id, name }) => ({
      label: items.filter(item => item.name === name).length > 1 ? `${name} (#${id})` : name,
      value: String(id)
    }))
  }

  return (
    <>
      <br />
      <div className="flx">
        <b className="wdt-200 d-in-b">{__('Action:', 'bit-integrations')}</b>
        <MultiSelect
          title="mainAction"
          defaultValue={action ?? null}
          className="mt-2 w-5"
          onChange={value => handleMainAction(value)}
          options={actionOptions}
          singleSelect
          closeOnSelect
        />
      </div>

      {selects.map(select => {
        const options = selectOptions(select)

        return (
          <div key={`${action}-${select.key}`}>
            <br />
            <div className="flx">
              <b className="wdt-200 d-in-b">
                {select.label}
                {select.required && ' *'}
              </b>
              <MultiSelect
                key={`${select.key}-${options.map(option => option.value).join()}`}
                title={select.key}
                defaultValue={automateNexusCrmConf?.[select.key] ?? null}
                className="btcd-paper-drpdwn w-5"
                options={options}
                onChange={value => handleSelect(select, value)}
                singleSelect={!select.multi}
                closeOnSelect={!select.multi}
              />
              {select.source && (
                <button
                  onClick={() =>
                    fetchSource(
                      select.source,
                      automateNexusCrmConf,
                      setAutomateNexusCrmConf,
                      setIsLoading
                    )
                  }
                  className="icn-btn sh-sm ml-2 mr-2 tooltip"
                  style={{ '--tooltip-txt': `'${__('Refresh', 'bit-integrations')}'` }}
                  type="button"
                  disabled={isLoading}>
                  &#x21BB;
                </button>
              )}
            </div>
          </div>
        )
      })}

      {isLoading && (
        <Loader
          style={{
            alignItems: 'center',
            display: 'flex',
            height: 100,
            justifyContent: 'center',
            transform: 'scale(0.7)'
          }}
        />
      )}

      {automateNexusCrmConf?.field_map?.length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Map Fields', 'bit-integrations')}</b>
          {customFieldEntityByAction[action] && (
            <button
              onClick={() =>
                fetchSource(
                  CUSTOM_FIELDS_SOURCE,
                  automateNexusCrmConf,
                  setAutomateNexusCrmConf,
                  setIsLoading
                )
              }
              className="icn-btn sh-sm ml-2 mr-2 tooltip"
              style={{ '--tooltip-txt': `'${__('Refresh Custom Fields', 'bit-integrations')}'` }}
              type="button"
              disabled={isLoading}>
              &#x21BB;
            </button>
          )}
          <div className="btcd-hr mt-1" />
          <div className="flx flx-around mt-2 mb-2 btcbi-field-map-label">
            <div className="txt-dp">
              <b>{__('Form Fields', 'bit-integrations')}</b>
            </div>
            <div className="txt-dp">
              <b>{__('AutomateNexus CRM Fields', 'bit-integrations')}</b>
            </div>
          </div>

          {automateNexusCrmConf.field_map.map((itm, i) => (
            <AutomateNexusCrmFieldMap
              key={`anx-m-${i + 9}`}
              i={i}
              field={itm}
              automateNexusCrmConf={automateNexusCrmConf}
              formFields={formFields}
              setAutomateNexusCrmConf={setAutomateNexusCrmConf}
            />
          ))}

          <div className="txt-center btcbi-field-map-button mt-2">
            <button
              onClick={() =>
                addFieldMap(
                  automateNexusCrmConf.field_map.length,
                  automateNexusCrmConf,
                  setAutomateNexusCrmConf
                )
              }
              className="icn-btn sh-sm"
              type="button">
              +
            </button>
          </div>
        </div>
      )}

      {utilitiesByAction[action]?.length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Utilities', 'bit-integrations')}</b>
          <div className="btcd-hr mt-1" />
          <AutomateNexusCrmActions
            automateNexusCrmConf={automateNexusCrmConf}
            setAutomateNexusCrmConf={setAutomateNexusCrmConf}
          />
        </div>
      )}

      {notesByAction[action] && (
        <>
          <br />
          <Note note={notesByAction[action]} />
        </>
      )}
    </>
  )
}
