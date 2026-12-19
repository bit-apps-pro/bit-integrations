import { create } from 'mutative'
import { useRecoilValue } from 'recoil'
import { $appConfigState } from '../../../GlobalStates'
import { __, sprintf } from '../../../Utils/i18nwrap'
import { SmartTagField } from '../../../Utils/StaticData/SmartTagField'
import TagifyInput from '../../Utilities/TagifyInput'
import { addFieldMap, delFieldMap } from '../GlobalIntegrationHelper'
import { getActionFields } from './PrettyLinksCommonFunc'

export default function PrettyLinksFieldMap({
  i,
  formFields,
  field,
  prettyLinksConf,
  setPrettyLinksConf
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi

  const updateRow = changes => {
    setPrettyLinksConf(prevConf =>
      create(prevConf, draftConf => {
        if (draftConf.field_map[i]) {
          Object.assign(draftConf.field_map[i], changes)
        }
      })
    )
  }

  const handleFieldChange = ({ target: { name, value } }) => {
    updateRow(value === 'custom' ? { [name]: value, customValue: '' } : { [name]: value })
  }

  const actionFields = getActionFields(prettyLinksConf)
  const requiredFlds = actionFields.filter(fld => fld.required === true)
  const nonRequiredFlds = actionFields.filter(fld => fld.required === false)

  return (
    <div className="flx mt-2 mb-2 btcbi-field-map">
      <div className="pos-rel flx">
        <div className="flx integ-fld-wrp">
          <select
            className="btcd-paper-inp mr-2"
            name="formField"
            value={field.formField || ''}
            onChange={handleFieldChange}>
            <option value="">{__('Select Field', 'bit-integrations')}</option>
            <optgroup label={__('Form Fields', 'bit-integrations')}>
              {formFields?.map(f => (
                <option key={`ff-rm-${f.name}`} value={f.name}>
                  {f.label}
                </option>
              ))}
            </optgroup>
            <option value="custom">{__('Custom...', 'bit-integrations')}</option>
            <optgroup
              label={sprintf(
                __('General Smart Codes %s', 'bit-integrations'),
                isPro ? '' : `(${__('Pro', 'bit-integrations')})`
              )}>
              {isPro &&
                SmartTagField?.map(f => (
                  <option key={`ff-rm-${f.name}`} value={f.name}>
                    {f.label}
                  </option>
                ))}
            </optgroup>
          </select>

          {field.formField === 'custom' && (
            <TagifyInput
              onChange={event => updateRow({ customValue: event?.target?.value ?? event })}
              label={__('Custom Value', 'bit-integrations')}
              className="mr-2"
              type="text"
              value={field.customValue}
              placeholder={__('Custom Value', 'bit-integrations')}
              formFields={formFields}
            />
          )}

          <select
            className="btcd-paper-inp"
            disabled={i < requiredFlds.length}
            name="prettyLinksField"
            value={i < requiredFlds.length ? requiredFlds[i].key || '' : field.prettyLinksField || ''}
            onChange={handleFieldChange}>
            <option value="">{__('Select Field', 'bit-integrations')}</option>
            {i < requiredFlds.length ? (
              <option key={requiredFlds[i].key} value={requiredFlds[i].key}>
                {requiredFlds[i].label}
              </option>
            ) : (
              nonRequiredFlds.map(({ key, label }) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))
            )}
          </select>
        </div>
        {i >= requiredFlds.length && (
          <>
            <button
              onClick={() => addFieldMap(i, prettyLinksConf, setPrettyLinksConf)}
              className="icn-btn sh-sm ml-2 mr-1"
              type="button">
              +
            </button>
            <button
              onClick={() => delFieldMap(i, prettyLinksConf, setPrettyLinksConf)}
              className="icn-btn sh-sm ml-1"
              type="button"
              aria-label="btn">
              <span className="btcd-icn icn-trash-2" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
