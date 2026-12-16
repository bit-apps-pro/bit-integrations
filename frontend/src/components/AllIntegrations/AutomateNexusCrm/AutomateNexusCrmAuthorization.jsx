import { AUTH_TYPES } from '../../../Utils/connectionAuth'
import { __ } from '../../../Utils/i18nwrap'
import tutorialLinks from '../../../Utils/StaticData/tutorialLinks'
import Authorization from '../../Connections/Authorization'

const dashboardUrl = 'https://app.automatenexuscrm.com/settings/integrations?tab=developer'
const note = `
    <h4>${__('Steps to get your AutomateNexus CRM API key:', 'bit-integrations')}</h4>
    <ul>
      <li>${__('Open the', 'bit-integrations')} <a href=${dashboardUrl} target="_blank" rel="noreferrer">${__(
        'Developer page of AutomateNexus CRM',
        'bit-integrations'
      )}</a>.</li>
      <li>${__('Under <b>API keys</b>, create a key with <b>Read and write</b> access.', 'bit-integrations')}</li>
      <li>${__('Copy the key and paste it into the <b>Bearer Token</b> field, then click <b>Authorize</b>.', 'bit-integrations')}</li>
    </ul>
    <p>${__('AutomateNexus CRM shows the key only one time.', 'bit-integrations')}</p>
  `

export default function AutomateNexusCrmAuthorization({
  automateNexusCrmConf,
  setAutomateNexusCrmConf,
  step,
  setstep,
  isInfo
}) {
  return (
    <Authorization
      config={automateNexusCrmConf}
      setConfig={setAutomateNexusCrmConf}
      step={step}
      setStep={setstep}
      isInfo={isInfo}
      tutorialTitle="AutomateNexus CRM"
      tutorialLinks={tutorialLinks?.automateNexusCrm || {}}
      authDetails={{
        authType: AUTH_TYPES.BEARER_TOKEN,
        apiEndpoint: 'https://app.automatenexuscrm.com/functions/v1/api/me',
        method: 'GET',
        headers: { Accept: 'application/json' }
      }}
      noteDetails={{ note }}
    />
  )
}
