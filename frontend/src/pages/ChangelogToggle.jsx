import { Fragment, useEffect, useState } from 'react'
import { useRecoilState } from 'recoil'
import Loader from '../components/Loaders/Loader'
import Modal from '../components/Utilities/Modal'
import { $appConfigState } from '../GlobalStates'
import ChangelogIcn from '../Icons/ChangeLogIcn'
import ExternalLinkIcn from '../Icons/ExternalLinkIcn'
import bitsFetch from '../Utils/bitsFetch'
import { __, sprintf } from '../Utils/i18nwrap'

const releaseDate = '29th November 2026'

// Example for items:
// items: [
//   {
//     label: 'Feature Name',
//     desc: 'Description of the feature.',
//     isPro: false
//   }
// ]
const changeLog = [
  {
    label: __('Note', 'bit-integrations'),
    headClass: 'new-note',
    itemClass: '',
    items: []
  },
  {
    label: __('New Triggers', 'bit-integrations'),
    headClass: 'new-trigger',
    itemClass: 'integration-list',
    items: [
      {
        label: 'Amelia Booking',
        desc: '34 new events added.',
        isPro: true
      }
    ]
  },
  {
    label: __('New Actions', 'bit-integrations'),
    headClass: 'new-integration',
    itemClass: 'integration-list',
    items: [
      {
        label: 'Amelia Booking',
        desc: '30 new events added.',
        isPro: true
      },
      {
        label: 'Sendy',
        desc: '3 new events added.',
        isPro: true
      }
    ]
  },
  {
    label: __('New Features', 'bit-integrations'),
    headClass: 'new-feature',
    itemClass: 'feature-list',
    items: [
      {
        label: 'Sendy',
        desc: 'Add Subscriber can now map Country, IP Address and Referrer, and has new GDPR and Skip Double Opt-in utilities.',
        isPro: false
      }
    ]
  },
  {
    label: __('Improvements', 'bit-integrations'),
    headClass: 'new-improvement',
    itemClass: 'feature-list',
    items: []
  },
  {
    label: __('Bug Fixes', 'bit-integrations'),
    headClass: 'fixes',
    itemClass: 'fixes-list',
    items: [
      {
        label: 'Pipedrive',
        desc: 'Pipedrive retired its v1 API. Persons, organizations, deals, activities and products are now created through API v2, and the person, organization and stage lists load from v2. Saved flows keep working without changes.',
        isPro: false
      },
      {
        label: 'Pipedrive',
        desc: 'A deal with status "Deleted" or an inactive product could be deleted because of a form value. It is now deleted only when the flow\'s settings ask for it.',
        isPro: false
      },
      {
        label: 'Pipedrive',
        desc: 'Related records are also sent through API v2, and failed requests are now logged as errors.',
        isPro: true
      },
      {
        label: 'Sendy',
        desc: 'Add Subscriber was logged as successful even when Sendy returned an error. The log now shows the error from Sendy.',
        isPro: false
      },
      {
        label: 'Sendy',
        desc: 'Errors from Sendy, such as "Invalid API key" or "No lists found", now show instead of an empty list. Brand and List are searchable, and changing the brand clears the old list.',
        isPro: false
      },
      {
        label: 'Asana',
        desc: 'The project list failed to load on large accounts with "The result is too large". Projects now load for each workspace, and the workspace name shows when the account has more than one.',
        isPro: false
      },
      {
        label: 'WP User Registration',
        desc: 'Roles with uppercase letters in their slug were ignored, and new users got the default role.',
        isPro: false
      },
      {
        label: 'LearnDash',
        desc: 'Quiz triggers could send the wrong quiz title, and did not run when the quiz was not in a course.',
        isPro: true
      }
    ]
  },
  {
    label: __('Security', 'bit-integrations'),
    headClass: 'fixes',
    itemClass: 'fixes-list',
    items: [
      {
        label: 'Flows',
        desc: 'Condition operators are now checked against a fixed list, so a crafted request, such as a Contact Form 7 5.1.8 or 5.1.9 submission, can no longer inject SQL.',
        isPro: false
      },
      {
        label: 'Contact Form 7',
        desc: 'The form ID is now validated before the plugin looks for a matching flow.',
        isPro: false
      },
      {
        label: 'WP User Registration',
        desc: "The user role saved in a flow is now checked against the site's roles before a user is created.",
        isPro: false
      },
      {
        label: 'LearnDash',
        desc: 'The Password field is removed from the user fields that LearnDash triggers send.',
        isPro: true
      }
    ]
  },
  {
    label: __('Compatibility & Compliance', 'bit-integrations'),
    headClass: 'new-improvement',
    itemClass: 'feature-list',
    items: []
  }
]

export default function ChangelogToggle() {
  const [config, setConfig] = useRecoilState($appConfigState)
  const [show, setShow] = useState(config.changelogVersion !== config.version)
  const [telemetry, setTelemetry] = useState(null)
  const [loading, setLoading] = useState('')
  const [step, setStep] = useState(2)

  const setChangeLogVersion = val => {
    setShow(val)
    if (!val) {
      bitsFetch(
        {
          version: config.version
        },
        'changelog_version'
      ).then(() => {
        setConfig(prevConfig => ({ ...prevConfig, changelogVersion: prevConfig.version }))
      })
    }
  }

  const askConsent = Boolean(telemetry?.canManage && !telemetry.allowed && !telemetry.decided)

  const handleSubmit = () => {
    bitsFetch({ allow: true, source: 'changelog' }, 'telemetry/consent')
    closeModal()
  }

  const handleSkip = () => {
    bitsFetch({ allow: false }, 'telemetry/consent')
    closeModal()
  }

  const closeModal = () => {
    setShow(false)
    setChangeLogVersion()
  }

  useEffect(() => {
    if (show) {
      setLoading(true)
      bitsFetch({}, 'telemetry/status', '', 'GET').then(res => {
        if (res?.success) setTelemetry(res.data)
        setLoading(false)
      })
    }
  }, [show])

  return (
    <div className="changelog-toggle">
      <button
        title={__("What's New", 'bit-integrations')}
        type="button"
        className="changelog-btn"
        onClick={() => {
          setStep(2)
          setShow(true)
        }}>
        <ChangelogIcn size={25} />
      </button>
      <Modal
        md={step === 1}
        sm={step !== 1}
        show={show}
        setModal={closeModal}
        closeIcon={!askConsent && step === 2}
        style={{
          height: 'auto',
          width: '550px'
        }}>
        {
          // (step === 1 && show === true && (
          //   <>
          //     <div>
          //       <a href={dealURL} target="_blank" rel="noreferrer">
          //         <img
          //           src={NewYear}
          //           style={{ width: '100%', height: 'auto', marginTop: '-2px', borderRadius: '20px' }}
          //           alt=""
          //         />
          //       </a>
          //     </div>
          //     <div className="txt-right" style={{ marginTop: '-2px' }}>
          //       <button
          //         type="button"
          //         className="btn round btcd-btn-lg purple purple-sh"
          //         onClick={() => setStep(2)}>
          //         {__('Next', 'bit-integrations')}
          //       </button>
          //     </div>
          //   </>
          // )) ||
          step === 2 && (
            <div className="changelog content">
              <div className="flx flx-col flx-center whats-new">
                <h3>{sprintf(__("What's New in v%s", 'bit-integrations'), config.version)}?</h3>
                <small className="date">
                  {__('Updated at:', 'bit-integrations')} <b>{releaseDate}</b>
                </small>
              </div>
              <div className="changelog-content" style={!askConsent ? { maxHeight: '60vh' } : undefined}>
                {changeLog.map((log, index) => (
                  <Fragment key={index}>
                    {log.items.length > 0 && (
                      <>
                        <span className={log.headClass}>
                          <b>{log.label}</b>
                        </span>

                        <div className={log.itemClass}>
                          <ul>
                            {log.items.map((item, index) => (
                              <li key={index}>
                                {item?.label && <b>{item.label}</b>}
                                {item?.label && item?.desc && <b>:&nbsp;</b>}
                                {item?.desc && <span>{item.desc}</span>}
                                &nbsp;
                                {item?.isPro && <small className="pro-btn">Pro</small>}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </Fragment>
                ))}
                <div>
                  <span className="footer">{__('For more details,')}</span>
                  <a
                    href="https://bit-integrations.com/wp-docs/free-changelogs/"
                    target="_blank"
                    rel="noreferrer">
                    {__('Click here')}&nbsp;
                    <ExternalLinkIcn size="14" />
                  </a>
                </div>
              </div>
              {loading ? (
                <div className="flx flx-center" style={{ height: '150px' }}>
                  <Loader
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: 45,
                      transform: 'scale(0.5)'
                    }}
                  />
                </div>
              ) : (
                askConsent && (
                  <div>
                    <div className="btcd-hr mt-2"></div>
                    <div className="flx flx-col flx-center">
                      <h4 className="mt-2 mb-0">
                        {__('Opt-In For Plugin Improvement', 'bit-integrations')}
                      </h4>
                    </div>
                    <div className="m-2 txt-sm">
                      {__(
                        'Accept and continue to send your site details, admin email and usage data to Bit Apps once a week, to help us improve the plugin. The plugin will still function if you skip.',
                        'bit-integrations'
                      )}
                      <br />
                      <a
                        className="app-link-active"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://bitapps.pro/terms-of-service/">
                        {__('Terms and conditions', 'bit-integrations')}&nbsp;
                        <ExternalLinkIcn size="14" />
                      </a>
                      &nbsp;&nbsp;
                      <a
                        className="app-link-active"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://bitapps.pro/privacy-policy/">
                        {__('Privacy Policy', 'bit-integrations')}&nbsp;
                        <ExternalLinkIcn size="14" />
                      </a>
                    </div>
                    <div className="flx flx-between">
                      <button
                        type="button"
                        className="btn round btn-md gray gray-sh"
                        onClick={() => handleSkip()}>
                        {__('Skip', 'bit-integrations')}
                      </button>
                      <button
                        type="button"
                        className="btn round btcd-btn-lg purple purple-sh"
                        onClick={() => handleSubmit()}>
                        {__('Accept and continue', 'bit-integrations')}
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          )
        }
      </Modal>
    </div>
  )
}
