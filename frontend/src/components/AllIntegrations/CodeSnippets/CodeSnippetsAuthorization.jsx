import { useCallback } from 'react'
import { AUTH_TYPES } from '../../../Utils/connectionAuth'
import { __ } from '../../../Utils/i18nwrap'
import tutorialLinks from '../../../Utils/StaticData/tutorialLinks'
import Authorization from '../../Connections/Authorization'

export default function CodeSnippetsAuthorization({
  codeSnippetsConf,
  setCodeSnippetsConf,
  step,
  nextPage,
  isInfo
}) {
  const setStep = useCallback(value => nextPage(value), [nextPage])
  return (
    <Authorization
      config={codeSnippetsConf}
      setConfig={setCodeSnippetsConf}
      step={step}
      setStep={setStep}
      isInfo={isInfo}
      tutorialTitle="Code Snippets"
      tutorialLinks={tutorialLinks?.codeSnippets || {}}
      authDetails={{
        authType: AUTH_TYPES.WP_PLUGIN_CHECK,
        pluginCheck: { checks: [{ type: 'constant', value: 'CODE_SNIPPETS_VERSION' }], logic: 'AND' }
      }}
      noteDetails={{
        note: __(
          'To use this integration, install and activate Code Snippets 4.2.0 or later on your site.',
          'bit-integrations'
        )
      }}
    />
  )
}
