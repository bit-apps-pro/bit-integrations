import { useCallback } from 'react'
import { AUTH_TYPES } from '../../../Utils/connectionAuth'
import { __ } from '../../../Utils/i18nwrap'
import tutorialLinks from '../../../Utils/StaticData/tutorialLinks'
import Authorization from '../../Connections/Authorization'

export default function PrettyLinksAuthorization({
  prettyLinksConf,
  setPrettyLinksConf,
  step,
  nextPage,
  isInfo
}) {
  const setStep = useCallback(value => nextPage(value), [nextPage])
  return (
    <Authorization
      config={prettyLinksConf}
      setConfig={setPrettyLinksConf}
      step={step}
      setStep={setStep}
      isInfo={isInfo}
      tutorialTitle="Pretty Links"
      tutorialLinks={tutorialLinks?.prettyLinks || {}}
      authDetails={{
        authType: AUTH_TYPES.WP_PLUGIN_CHECK,
        pluginCheck: { checks: [{ type: 'constant', value: 'PRLI_FILE' }], logic: 'AND' }
      }}
      noteDetails={{
        note: __(
          'To use this integration, install the latest version of Pretty Links on your site and activate it.',
          'bit-integrations'
        )
      }}
    />
  )
}
