import { AUTH_TYPES } from '../../../Utils/connectionAuth'
import { __ } from '../../../Utils/i18nwrap'
import tutorialLinks from '../../../Utils/StaticData/tutorialLinks'
import Authorization from '../../Connections/Authorization'

const tokenPageUrl = 'https://app.instawp.io/user/api-tokens'
const note = `
    <h4>${__('Steps to get your InstaWP token:', 'bit-integrations')}</h4>
    <ul>
      <li>${__('Open the', 'bit-integrations')} <a href=${tokenPageUrl} target="_blank" rel="noreferrer">${__(
        'InstaWP API token page',
        'bit-integrations'
      )}</a>.</li>
      <li>${__('Click <b>Add New</b> and enter a name.', 'bit-integrations')}</li>
      <li>${__('Set the role to <b>General - Read Write</b>. The actions do not work with a read-only token.', 'bit-integrations')}</li>
      <li>${__('Copy the token and paste it into the <b>Bearer Token</b> field, then click <b>Authorize</b>.', 'bit-integrations')}</li>
    </ul>
  `

export default function InstaWpAuthorization({ instaWpConf, setInstaWpConf, step, setstep, isInfo }) {
  return (
    <Authorization
      config={instaWpConf}
      setConfig={setInstaWpConf}
      step={step}
      setStep={setstep}
      isInfo={isInfo}
      tutorialTitle="InstaWP"
      tutorialLinks={tutorialLinks?.instaWp || {}}
      authDetails={{
        authType: AUTH_TYPES.BEARER_TOKEN,
        apiEndpoint: 'https://app.instawp.io/api/v2/teams',
        method: 'GET',
        headers: { Accept: 'application/json' }
      }}
      noteDetails={{ note }}
    />
  )
}
