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
import WpUmbrellaActions from './WpUmbrellaActions'
import {
  fetchActionSources,
  fetchSource,
  generateMappedField,
  getActionFields,
  getActionSelects
} from './WpUmbrellaCommonFunc'
import WpUmbrellaFieldMap from './WpUmbrellaFieldMap'
import { dependentKeys, modules, notesByAction, selectKeys, utilitiesByAction } from './staticData'
import 'react-multiple-select-dropdown-lite/dist/index.css'

export default function WpUmbrellaIntegLayout({
  formFields,
  wpUmbrellaConf,
  setWpUmbrellaConf,
  isLoading,
  setIsLoading
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi

  const action = wpUmbrellaConf?.mainAction
  const selects = getActionSelects(wpUmbrellaConf)
  const hasOptionalFields = getActionFields(wpUmbrellaConf).some(fld => !fld.required)

  useEffect(() => {
    if (action && wpUmbrellaConf?.connection_id) {
      fetchActionSources(wpUmbrellaConf, setWpUmbrellaConf, setIsLoading)
    }
  }, [])

  const handleMainAction = value => {
    if (value === action) return

    const nextConf = create(wpUmbrellaConf, draftConf => {
      draftConf.mainAction = value
      draftConf.utilities = {}
      selectKeys.forEach(key => {
        delete draftConf[key]
      })
    })

    nextConf.field_map = generateMappedField(nextConf)
    setWpUmbrellaConf(nextConf)
    fetchActionSources(nextConf, setWpUmbrellaConf, setIsLoading)
  }

  const handleSelect = (select, value) => {
    if (value === (wpUmbrellaConf?.[select.key] ?? '')) return

    const nextConf = create(wpUmbrellaConf, draftConf => {
      if (value) {
        draftConf[select.key] = value
      } else {
        delete draftConf[select.key]
      }

      dependentKeys[select.key]?.forEach(key => {
        delete draftConf[key]
      })

      if (select.key === 'project_id') {
        draftConf.default = { ...draftConf.default, plugins: [], themes: [] }
      }
    })

    setWpUmbrellaConf(nextConf)

    if (select.key === 'project_id') {
      fetchActionSources(nextConf, setWpUmbrellaConf, setIsLoading, true)
    }
  }

  const selectOptions = select => {
    if (select.options) return select.options

    const items = wpUmbrellaConf?.default?.[select.source] || []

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
          options={modules?.map(module => ({
            disabled: !checkIsPro(isPro, module.is_pro),
            label: checkIsPro(isPro, module.is_pro) ? module.label : getProLabel(module.label),
            value: module.name
          }))}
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
                key={`${options.length}-${select.source === 'projects' || wpUmbrellaConf?.project_id}`}
                title={select.key}
                defaultValue={wpUmbrellaConf?.[select.key] ?? null}
                className="btcd-paper-drpdwn w-5"
                options={options}
                onChange={value => handleSelect(select, value)}
                singleSelect={!select.multi}
                closeOnSelect={!select.multi}
              />
              {select.source && (
                <button
                  onClick={() =>
                    fetchSource(select.source, wpUmbrellaConf, setWpUmbrellaConf, setIsLoading)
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

      {wpUmbrellaConf?.field_map?.length > 0 && (
        <div className="mt-4">
          <b className="wdt-100">{__('Map Fields', 'bit-integrations')}</b>
          <div className="btcd-hr mt-1" />
          <div className="flx flx-around mt-2 mb-2 btcbi-field-map-label">
            <div className="txt-dp">
              <b>{__('Form Fields', 'bit-integrations')}</b>
            </div>
            <div className="txt-dp">
              <b>{__('WP Umbrella Fields', 'bit-integrations')}</b>
            </div>
          </div>

          {wpUmbrellaConf.field_map.map((itm, i) => (
            <WpUmbrellaFieldMap
              key={`wu-m-${i + 9}`}
              i={i}
              field={itm}
              wpUmbrellaConf={wpUmbrellaConf}
              formFields={formFields}
              setWpUmbrellaConf={setWpUmbrellaConf}
            />
          ))}

          {hasOptionalFields && (
            <div className="txt-center btcbi-field-map-button mt-2">
              <button
                onClick={() =>
                  addFieldMap(wpUmbrellaConf.field_map.length, wpUmbrellaConf, setWpUmbrellaConf)
                }
                className="icn-btn sh-sm"
                type="button">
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
          <WpUmbrellaActions wpUmbrellaConf={wpUmbrellaConf} setWpUmbrellaConf={setWpUmbrellaConf} />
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
