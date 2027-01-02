import { useRecoilValue } from 'recoil'
import { $appConfigState } from '../../../GlobalStates'
import { __, sprintf } from '../../../Utils/i18nwrap'
import { SmartTagField } from '../../../Utils/StaticData/SmartTagField'
import TagifyInput from '../../Utilities/TagifyInput'
import { handleFieldMapping } from '../GlobalIntegrationHelper'
import { getActionFields, handleCustomValue } from './InstaWpCommonFunc'

export default function InstaWpFieldMap({
  i,
  formFields,
  field,
  instaWpConf,
  setInstaWpConf,
  rowsVersion,
  addRow,
  deleteRow
}) {
  const btcbi = useRecoilValue($appConfigState)
  const { isPro } = btcbi

  const actionFields = getActionFields(instaWpConf)
  const requiredFlds = actionFields.filter(fld => fld.required)
  const nonRequiredFlds = actionFields.filter(fld => !fld.required)

  return (
    <div className="flx mt-2 mb-2 btcbi-field-map">
      <div className="pos-rel flx">
        <div className="flx integ-fld-wrp">
          <select
            className="btcd-paper-inp mr-2"
            name="formField"
            value={field.formField || ''}
            onChange={ev => handleFieldMapping(ev, i, instaWpConf, setInstaWpConf)}>
            <option value="">{__('Select Field', 'bit-integrations')}</option>
            <optgroup label={__('Form Fields', 'bit-integrations')}>
              {formFields?.map(f => (
                <option key={`ff-iw-${f.name}`} value={f.name}>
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
                  <option key={`iw-sc-${f.name}`} value={f.name}>
                    {f.label}
                  </option>
                ))}
            </optgroup>
          </select>

          {field.formField === 'custom' && (
            <TagifyInput
              key={`${rowsVersion}-${i}-${field.instaWpField}`}
              onChange={e => handleCustomValue(e, i, setInstaWpConf)}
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
            name="instaWpField"
            value={field.instaWpField || ''}
            onChange={ev => handleFieldMapping(ev, i, instaWpConf, setInstaWpConf)}>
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
              onClick={() => addRow(i)}
              className="icn-btn sh-sm ml-2 mr-1"
              type="button"
              aria-label={__('Add field', 'bit-integrations')}>
              +
            </button>
            <button
              onClick={() => deleteRow(i)}
              className="icn-btn sh-sm ml-1"
              type="button"
              aria-label={__('Delete field', 'bit-integrations')}>
              <span className="btcd-icn icn-trash-2" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
