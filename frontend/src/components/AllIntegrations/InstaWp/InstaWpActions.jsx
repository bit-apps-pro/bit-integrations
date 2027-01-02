import { Fragment, useState } from 'react'
import { create } from 'mutative'
import MultiSelect from 'react-multiple-select-dropdown-lite'
import { __ } from '../../../Utils/i18nwrap'
import ConfirmModal from '../../Utilities/ConfirmModal'
import TableCheckBox from '../../Utilities/TableCheckBox'
import { fetchSource, getOptionsKey, getSelectOptions } from './InstaWpCommonFunc'
import { utilitiesByAction } from './staticData'
import 'react-multiple-select-dropdown-lite/dist/index.css'

const valueName = key => `selected_${key}`

export default function InstaWpActions({ instaWpConf, setInstaWpConf, isLoading, setIsLoading }) {
  const [actionMdl, setActionMdl] = useState({ show: false })

  const utilities = utilitiesByAction[instaWpConf?.mainAction] || []

  const clsActionMdl = () => {
    setActionMdl({ show: false })
  }

  const cancelActionMdl = key => {
    setAction('', key)
    clsActionMdl()
  }

  const actionHandler = key => {
    if (instaWpConf?.utilities?.[valueName(key)]) {
      setInstaWpConf(prevConf =>
        create(prevConf, draftConf => {
          if (draftConf.utilities) delete draftConf.utilities[valueName(key)]
        })
      )

      return
    }

    setActionMdl({ show: key })
  }

  const toggleCheckbox = (key, value) => {
    setInstaWpConf(prevConf =>
      create(prevConf, draftConf => {
        if (!draftConf.utilities) {
          draftConf.utilities = {}
        }

        if (draftConf.utilities[valueName(key)] === value) {
          delete draftConf.utilities[valueName(key)]
        } else {
          draftConf.utilities[valueName(key)] = value
        }
      })
    )
  }

  const setAction = (value, key) => {
    setInstaWpConf(prevConf =>
      create(prevConf, draftConf => {
        if (!draftConf.utilities) {
          draftConf.utilities = {}
        }

        if (value) {
          draftConf.utilities[valueName(key)] = value
        } else {
          delete draftConf.utilities[valueName(key)]
        }
      })
    )
  }

  return (
    <div className="pos-rel d-flx flx-wrp">
      {utilities.map(utility => {
        const { checkbox, key, subTitle, title, value } = utility
        const options = checkbox ? [] : getSelectOptions(utility, instaWpConf)
        const selected = instaWpConf?.utilities?.[valueName(key)]
        const selectedOption = options.find(option => option.value === selected)

        return (
          <Fragment key={key}>
            <TableCheckBox
              checked={checkbox ? selected === value : !!selected?.length}
              onChange={() => (checkbox ? toggleCheckbox(key, value) : actionHandler(key))}
              className="wdt-200 mt-4 mr-2"
              value={key}
              title={title}
              subTitle={selectedOption?.label || subTitle}
            />
            {!checkbox && (
              <ConfirmModal
                className="custom-conf-mdl"
                mainMdlCls="o-v"
                btnClass="purple"
                btnTxt={__('Ok', 'bit-integrations')}
                show={actionMdl.show === key}
                close={() => cancelActionMdl(key)}
                action={clsActionMdl}
                title={title}>
                <div className="btcd-hr mt-2 mb-2" />
                <div className="mt-2">{subTitle}</div>
                <div className="flx flx-between mt-2">
                  <MultiSelect
                    key={getOptionsKey(options)}
                    options={options}
                    className="msl-wrp-options"
                    singleSelect
                    closeOnSelect
                    defaultValue={selected || undefined}
                    onChange={val => setAction(val, key)}
                    largeData
                  />
                  {utility.source && (
                    <button
                      onClick={() =>
                        fetchSource(utility.source, instaWpConf, setInstaWpConf, setIsLoading)
                      }
                      className="icn-btn sh-sm ml-2 mr-2 tooltip"
                      style={{ '--tooltip-txt': `'${__('Refresh', 'bit-integrations')}'` }}
                      type="button"
                      aria-label={__('Refresh', 'bit-integrations')}
                      disabled={isLoading}>
                      &#x21BB;
                    </button>
                  )}
                </div>
              </ConfirmModal>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}
