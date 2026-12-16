import { create } from 'mutative'
import TableCheckBox from '../../Utilities/TableCheckBox'
import { getActionUtilities } from './RedirectionCommonFunc'

export default function RedirectionActions({ redirectionConf, setRedirectionConf }) {
  const toggleUtility = (key, value) => {
    setRedirectionConf(prevConf =>
      create(prevConf, draftConf => {
        if (!draftConf.utilities) {
          draftConf.utilities = {}
        }

        if (draftConf.utilities[key] === value) {
          delete draftConf.utilities[key]
        } else {
          draftConf.utilities[key] = value
        }
      })
    )
  }

  return (
    <div className="pos-rel d-flx flx-wrp">
      {getActionUtilities(redirectionConf).map(({ key, value, title, subTitle }) => (
        <TableCheckBox
          key={`${key}-${value}`}
          checked={redirectionConf?.utilities?.[key] === value}
          onChange={() => toggleUtility(key, value)}
          className="wdt-200 mt-4 mr-2"
          value={`${key}-${value}`}
          title={title}
          subTitle={subTitle}
        />
      ))}
    </div>
  )
}
