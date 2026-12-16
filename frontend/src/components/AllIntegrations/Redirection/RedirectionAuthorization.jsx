import { useCallback } from 'react'
import { AUTH_TYPES } from '../../../Utils/connectionAuth'
import { __ } from '../../../Utils/i18nwrap'
import tutorialLinks from '../../../Utils/StaticData/tutorialLinks'
import Authorization from '../../Connections/Authorization'

export default function RedirectionAuthorization({
  redirectionConf,
  setRedirectionConf,
  step,
  nextPage,
  isInfo
}) {
  const setStep = useCallback(value => nextPage(value), [nextPage])
  return (
    <Authorization
      config={redirectionConf}
      setConfig={setRedirectionConf}
      step={step}
      setStep={setStep}
      isInfo={isInfo}
      tutorialTitle="Redirection"
      tutorialLinks={tutorialLinks?.redirection || {}}
      authDetails={{
        authType: AUTH_TYPES.WP_PLUGIN_CHECK,
        pluginCheck: { checks: [{ type: 'constant', value: 'REDIRECTION_VERSION' }], logic: 'AND' }
      }}
      noteDetails={{
        note: __(
          'To use this integration, install and activate the Redirection plugin on your site.',
          'bit-integrations'
        )
      }}
    />
  )
}
