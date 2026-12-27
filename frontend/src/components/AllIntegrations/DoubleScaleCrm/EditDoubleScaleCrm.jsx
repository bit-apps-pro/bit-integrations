import { useEffect, useState } from 'react'
import { create } from 'mutative'
import { useNavigate, useParams } from 'react-router'
import { useRecoilState, useRecoilValue } from 'recoil'
import { $actionConf, $formFields, $newFlow } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import SnackMsg from '../../Utilities/SnackMsg'
import { saveActionConf } from '../IntegrationHelpers/IntegrationHelpers'
import IntegrationStepThree from '../IntegrationHelpers/IntegrationStepThree'
import SetEditIntegComponents from '../IntegrationHelpers/SetEditIntegComponents'
import { getConfError, handleInput } from './DoubleScaleCrmCommonFunc'
import DoubleScaleCrmIntegLayout from './DoubleScaleCrmIntegLayout'
import { fieldsByAction } from './staticData'

export default function EditDoubleScaleCrm({ allIntegURL }) {
  const navigate = useNavigate()
  const { id, formID } = useParams()

  const [doubleScaleCrmConf, setDoubleScaleCrmConf] = useRecoilState($actionConf)
  const [flow, setFlow] = useRecoilState($newFlow)
  const formFields = useRecoilValue($formFields)
  const [isLoading, setIsLoading] = useState(false)
  const [snack, setSnackbar] = useState({ show: false })

  useEffect(() => {
    const currentFields = fieldsByAction[doubleScaleCrmConf?.mainAction]

    if (!currentFields) {
      return
    }

    setDoubleScaleCrmConf(prevConf =>
      create(prevConf, draftConf => {
        draftConf.doubleScaleCrmFields = currentFields
      })
    )
  }, [doubleScaleCrmConf?.mainAction])

  return (
    <div style={{ width: 900 }}>
      <SnackMsg snack={snack} setSnackbar={setSnackbar} />

      <div className="flx mt-3">
        <b className="wdt-200 d-in-b">{__('Integration Name:', 'bit-integrations')}</b>
        <input
          className="btcd-paper-inp w-5"
          onChange={e => handleInput(e, doubleScaleCrmConf, setDoubleScaleCrmConf)}
          name="name"
          value={doubleScaleCrmConf.name}
          type="text"
          placeholder={__('Integration Name...', 'bit-integrations')}
        />
      </div>
      <br />

      <SetEditIntegComponents entity={flow.triggered_entity} setSnackbar={setSnackbar} />

      <DoubleScaleCrmIntegLayout
        formID={formID}
        formFields={formFields}
        doubleScaleCrmConf={doubleScaleCrmConf}
        setDoubleScaleCrmConf={setDoubleScaleCrmConf}
        setSnackbar={setSnackbar}
        setIsLoading={setIsLoading}
        isLoading={isLoading}
      />

      <IntegrationStepThree
        edit
        saveConfig={() =>
          saveActionConf({
            flow,
            setFlow,
            allIntegURL,
            conf: doubleScaleCrmConf,
            navigate,
            id,
            edit: 1,
            setIsLoading,
            setSnackbar
          })
        }
        disabled={!!getConfError(doubleScaleCrmConf)}
        isLoading={isLoading}
        dataConf={doubleScaleCrmConf}
        setDataConf={setDoubleScaleCrmConf}
        formFields={formFields}
      />
      <br />
    </div>
  )
}
