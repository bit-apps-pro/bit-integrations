import { useEffect, useState } from 'react'
import { create } from 'mutative'
import MultiSelect from 'react-multiple-select-dropdown-lite'
import { useRecoilValue } from 'recoil'
import { $appConfigState } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import Loader from '../../Loaders/Loader'
import Note from '../../Utilities/Note'
import { getModuleOptions } from '../../Utilities/ProUtilHelpers'
import { addFieldMap } from '../GlobalIntegrationHelper'
import InstaWpActions from './InstaWpActions'
import {
  deleteFieldRow,
  fetchActionSources,
  fetchSource,
  generateMappedField,
  getActionFields,
  getActionSelects,
  getOptionsKey,
  getSelectOptions
} from './InstaWpCommonFunc'
import InstaWpFieldMap from './InstaWpFieldMap'
import { dependentKeys, modules, notesByAction, selectKeys, utilitiesByAction } from './staticData'
import 'react-multiple-select-dropdown-lite/dist/index.css'

const fieldSourceKeys = ['command_id', 'record_type']

const isAlwaysSelected = ({ isText, multi, required }) => required && !isText && !multi

export default function InstaWpIntegLayout({
  formFields,
  instaWpConf,
  setInstaWpConf,
  isLoading,
  setIsLoading
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi
  const [rowsVersion, setRowsVersion] = useState(0)
  const [selectsVersion, setSelectsVersion] = useState(0)

  const action = instaWpConf?.mainAction
  const selects = getActionSelects(instaWpConf)
  const actionFields = getActionFields(instaWpConf)
  const hasOptionalFields = actionFields.some(fld => !fld.required)

  useEffect(() => {
    if (action && instaWpConf?.connection_id) {
      fetchActionSources(instaWpConf, setInstaWpConf, setIsLoading)
    }
  }, [])

  const addRow = index => {
    addFieldMap(index, instaWpConf, setInstaWpConf)
    setRowsVersion(version => version + 1)
  }

  const deleteRow = index => {
    deleteFieldRow(index, setInstaWpConf)
    setRowsVersion(version => version + 1)
  }

  const restoreSelects = () => setSelectsVersion(version => version + 1)

  const handleMainAction = value => {
    if (!value) {
      restoreSelects()

      return
    }

    if (value === action) return

    const nextConf = create(instaWpConf, draftConf => {
      draftConf.mainAction = value
      draftConf.utilities = {}
      selectKeys.forEach(key => {
        delete draftConf[key]
      })
    })

    const mappedConf = { ...nextConf, field_map: generateMappedField(nextConf) }

    setInstaWpConf(mappedConf)
    fetchActionSources(mappedConf, setInstaWpConf, setIsLoading)
  }

  const handleSelect = (select, value) => {
    if (!value && isAlwaysSelected(select)) {
      restoreSelects()

      return
    }

    setInstaWpConf(prevConf => {
      if (value === (prevConf[select.key] ?? '')) return prevConf

      const nextConf = create(prevConf, draftConf => {
        if (value) {
          draftConf[select.key] = value
        } else {
          delete draftConf[select.key]
        }

        dependentKeys[select.key]?.forEach(key => {
          delete draftConf[key]
        })
      })

      return fieldSourceKeys.includes(select.key)
        ? { ...nextConf, field_map: generateMappedField(nextConf, nextConf.field_map) }
        : nextConf
    })
  }

  return (
    <>
      <br />
      <div className="flx">
        <b className="wdt-200 d-in-b">{__('Action:', 'bit-integrations')}</b>
        <MultiSelect
          key={selectsVersion}
          title="mainAction"
          defaultValue={action ?? null}
          className="mt-2 w-5"
          onChange={value => handleMainAction(value)}
          options={getModuleOptions(modules, isPro)}
          singleSelect
          closeOnSelect
          clearable={false}
          largeData
        />
      </div>

      {selects.map(select => {
        const options = getSelectOptions(select, instaWpConf)

        return (
          <div key={`${action}-${select.key}`}>
            <br />
            <div className="flx">
              <b className="wdt-200 d-in-b">
                {select.label}
                {select.required && ' *'}
              </b>
              {select.isText ? (
                <input
                  className="btcd-paper-inp w-5"
                  type="text"
                  aria-label={select.label}
                  value={instaWpConf?.[select.key] ?? ''}
                  placeholder={select.placeholder}
                  onChange={e => handleSelect(select, e.target.value)}
                />
              ) : (
                <MultiSelect
                  key={`${selectsVersion}-${getOptionsKey(options)}`}
                  title={select.key}
                  defaultValue={instaWpConf?.[select.key] ?? null}
                  className="btcd-paper-drpdwn w-5"
                  options={options}
                  onChange={value => handleSelect(select, value)}
                  singleSelect={!select.multi}
                  closeOnSelect={!select.multi}
                  clearable={!isAlwaysSelected(select)}
                  largeData
                />
              )}
              {select.source && (
                <button
                  onClick={() => fetchSource(select.source, instaWpConf, setInstaWpConf, setIsLoading)}
                  className="icn-btn sh-sm ml-2 mr-2 tooltip"
                  style={{ '--tooltip-txt': `'${__('Refresh', 'bit-integrations')}'` }}
                  type="button"
                  aria-label={__('Refresh', 'bit-integrations')}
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

      {actionFields.length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Map Fields', 'bit-integrations')}</b>
          <div className="btcd-hr mt-1" />
          <div className="flx flx-around mt-2 mb-2 btcbi-field-map-label">
            <div className="txt-dp">
              <b>{__('Form Fields', 'bit-integrations')}</b>
            </div>
            <div className="txt-dp">
              <b>{__('InstaWP Fields', 'bit-integrations')}</b>
            </div>
          </div>

          {instaWpConf?.field_map?.map((itm, i) => (
            <InstaWpFieldMap
              key={`iw-m-${i + 9}`}
              i={i}
              field={itm}
              instaWpConf={instaWpConf}
              formFields={formFields}
              setInstaWpConf={setInstaWpConf}
              rowsVersion={rowsVersion}
              addRow={addRow}
              deleteRow={deleteRow}
            />
          ))}

          {hasOptionalFields && (
            <div className="txt-center btcbi-field-map-button mt-2">
              <button
                onClick={() => addRow(instaWpConf.field_map.length)}
                className="icn-btn sh-sm"
                type="button"
                aria-label={__('Add field', 'bit-integrations')}>
                +
              </button>
            </div>
          )}
        </div>
      )}

      {utilitiesByAction[action]?.length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Utilities', 'bit-integrations')}</b>
          <div className="btcd-hr mt-1" />
          <InstaWpActions
            instaWpConf={instaWpConf}
            setInstaWpConf={setInstaWpConf}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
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
