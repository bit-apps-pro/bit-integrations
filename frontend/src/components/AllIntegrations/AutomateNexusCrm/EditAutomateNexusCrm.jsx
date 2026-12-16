import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useRecoilState, useRecoilValue } from 'recoil'
import { $actionConf, $formFields, $newFlow } from '../../../GlobalStates'
import { __ } from '../../../Utils/i18nwrap'
import SnackMsg from '../../Utilities/SnackMsg'
import { saveActionConf } from '../IntegrationHelpers/IntegrationHelpers'
import IntegrationStepThree from '../IntegrationHelpers/IntegrationStepThree'
import SetEditIntegComponents from '../IntegrationHelpers/SetEditIntegComponents'
import { checkMappedFields, handleInput } from './AutomateNexusCrmCommonFunc'
import AutomateNexusCrmIntegLayout from './AutomateNexusCrmIntegLayout'

function EditAutomateNexusCrm({ allIntegURL }) {
  const navigate = useNavigate()
  const [flow] = useRecoilState($newFlow)
  const [automateNexusCrmConf, setAutomateNexusCrmConf] = useRecoilState($actionConf)
  const [isLoading, setIsLoading] = useState(false)
  const [snack, setSnackbar] = useState({ show: false })
  const formField = useRecoilValue($formFields)

  const saveConfig = () => {
    if (!checkMappedFields(automateNexusCrmConf)) {
      setSnackbar({
        show: true,
        msg: __('Please fill the required options and fields', 'bit-integrations')
      })

      return
    }
    saveActionConf({
      allIntegURL,
      conf: automateNexusCrmConf,
      edit: 1,
      flow,
      navigate,
      setIsLoading,
      setSnackbar
    })
  }

  return (
    <div style={{ width: 900 }}>
      <SnackMsg snack={snack} setSnackbar={setSnackbar} />

      <div className="flx mt-3">
        <b className="wdt-200 d-in-b">{__('Integration Name:', 'bit-integrations')}</b>
        <input
          className="btcd-paper-inp w-5"
          onChange={e => handleInput(e, automateNexusCrmConf, setAutomateNexusCrmConf)}
          name="name"
          value={automateNexusCrmConf.name}
          type="text"
          placeholder={__('Integration Name...', 'bit-integrations')}
        />
      </div>
      <br />

      <SetEditIntegComponents entity={flow.triggered_entity} setSnackbar={setSnackbar} />

      <AutomateNexusCrmIntegLayout
        formFields={formField}
        automateNexusCrmConf={automateNexusCrmConf}
        setAutomateNexusCrmConf={setAutomateNexusCrmConf}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />

      <IntegrationStepThree
        edit
        saveConfig={saveConfig}
        isLoading={isLoading}
        dataConf={automateNexusCrmConf}
        setDataConf={setAutomateNexusCrmConf}
        formFields={formField}
      />
      <br />
    </div>
  )
}

export default EditAutomateNexusCrm
