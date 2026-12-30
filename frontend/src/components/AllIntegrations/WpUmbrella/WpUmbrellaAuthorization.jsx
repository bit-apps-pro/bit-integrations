import { AUTH_TYPES } from '../../../Utils/connectionAuth'
import { __ } from '../../../Utils/i18nwrap'
import tutorialLinks from '../../../Utils/StaticData/tutorialLinks'
import Authorization from '../../Connections/Authorization'

const tokenPageUrl = 'https://app.wp-umbrella.com/profile/api'
const note = `
    <h4>${__('Steps to get your WP Umbrella token:', 'bit-integrations')}</h4>
    <ul>
      <li>${__('Open the', 'bit-integrations')} <a href=${tokenPageUrl} target="_blank" rel="noreferrer">${__(
        'WP Umbrella API page',
        'bit-integrations'
      )}</a>.</li>
      <li>${__('Go to the <b>Public API (for developers)</b> section. If you have no token, generate one.', 'bit-integrations')}</li>
      <li>${__('Copy the token and paste it into the <b>Bearer Token</b> field, then click <b>Authorize</b>.', 'bit-integrations')}</li>
    </ul>
    <p>${__('The <b>WordPress API</b> key on the same page does not work here.', 'bit-integrations')}</p>
  `

export default function WpUmbrellaAuthorization({
  wpUmbrellaConf,
  setWpUmbrellaConf,
  step,
  setstep,
  isInfo
}) {
  return (
    <Authorization
      config={wpUmbrellaConf}
      setConfig={setWpUmbrellaConf}
      step={step}
      setStep={setstep}
      isInfo={isInfo}
      tutorialTitle="WP Umbrella"
      tutorialLinks={tutorialLinks?.wpUmbrella || {}}
      authDetails={{
        authType: AUTH_TYPES.BEARER_TOKEN,
        apiEndpoint: 'https://public-api.wp-umbrella.com/me',
        method: 'GET',
        headers: { Accept: 'application/json' }
      }}
      noteDetails={{ note }}
    />
  )
}
