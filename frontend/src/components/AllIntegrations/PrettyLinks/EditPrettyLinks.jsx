import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useRecoilState, useRecoilValue } from 'recoil'
import { $actionConf, $formFields, $newFlow } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import SnackMsg from '../../Utilities/SnackMsg'
import { saveActionConf } from '../IntegrationHelpers/IntegrationHelpers'
import IntegrationStepThree from '../IntegrationHelpers/IntegrationStepThree'
import SetEditIntegComponents from '../IntegrationHelpers/SetEditIntegComponents'
import { getConfError, handleInput } from './PrettyLinksCommonFunc'
import PrettyLinksIntegLayout from './PrettyLinksIntegLayout'

export default function EditPrettyLinks({ allIntegURL }) {
  const navigate = useNavigate()
  const { id, formID } = useParams()

  const [prettyLinksConf, setPrettyLinksConf] = useRecoilState($actionConf)
  const [flow, setFlow] = useRecoilState($newFlow)
  const formFields = useRecoilValue($formFields)
  const [isLoading, setIsLoading] = useState(false)
  const [snack, setSnackbar] = useState({ show: false })

  const confError = getConfError(prettyLinksConf)

  return (
    <div style={{ width: 900 }}>
      <SnackMsg snack={snack} setSnackbar={setSnackbar} />

      <div className="flx mt-3">
        <b className="wdt-200 d-in-b">{__('Integration Name:', 'bit-integrations')}</b>
        <input
          className="btcd-paper-inp w-5"
          onChange={e => handleInput(e, prettyLinksConf, setPrettyLinksConf)}
          name="name"
          value={prettyLinksConf.name}
          type="text"
          placeholder={__('Integration Name...', 'bit-integrations')}
        />
      </div>
      <br />

      <SetEditIntegComponents entity={flow.triggered_entity} setSnackbar={setSnackbar} />

      <PrettyLinksIntegLayout
        formID={formID}
        formFields={formFields}
        prettyLinksConf={prettyLinksConf}
        setPrettyLinksConf={setPrettyLinksConf}
        setSnackbar={setSnackbar}
        setIsLoading={setIsLoading}
        isLoading={isLoading}
      />

      {confError && (
        <div className="txt-center w-9 mt-3" style={{ color: '#b32d2e' }} role="alert">
          {confError}
        </div>
      )}

      <IntegrationStepThree
        edit
        saveConfig={() =>
          saveActionConf({
            flow,
            setFlow,
            allIntegURL,
            conf: prettyLinksConf,
            navigate,
            id,
            edit: 1,
            setIsLoading,
            setSnackbar
          })
        }
        disabled={!!confError}
        isLoading={isLoading}
        dataConf={prettyLinksConf}
        setDataConf={setPrettyLinksConf}
        formFields={formFields}
      />
      <br />
    </div>
  )
}
