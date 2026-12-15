import { Fragment, useEffect, useState } from 'react'
import { useRecoilState } from 'recoil'
import Loader from '../components/Loaders/Loader'
import Modal from '../components/Utilities/Modal'
import { $appConfigState } from '../GlobalStates'
import ChangelogIcn from '../Icons/ChangeLogIcn'
import ExternalLinkIcn from '../Icons/ExternalLinkIcn'
import bitsFetch from '../Utils/bitsFetch'
import { __, sprintf } from '../Utils/i18nwrap'

const releaseDate = '5th December 2026'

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
        label: 'DoubleScale CRM',
        desc: '47 new events added.',
        isPro: true
      },
      {
        label: 'MotoPress Hotel Booking',
        desc: '23 new events added.',
        isPro: true
      },
      {
        label: 'MotoPress Appointment Booking',
        desc: '20 new events added.',
        isPro: true
      },
      {
        label: 'WooCommerce',
        desc: '17 new events added.',
        isPro: true
      },
      {
        label: 'Cart Rebound',
        desc: '15 new events added.',
        isPro: true
      },
      {
        label: 'Bookit',
        desc: '13 new events added.',
        isPro: true
      },
      {
        label: 'VikRentCar',
        desc: '12 new events added.',
        isPro: true
      },
      {
        label: 'Salon Booking System',
        desc: '11 new events added.',
        isPro: true
      },
      {
        label: 'Easy Appointments',
        desc: '6 new events added.',
        isPro: true
      },
      {
        label: 'TablePress',
        desc: '5 new events added.',
        isPro: true
      },
      {
        label: 'NiroHelp',
        desc: '1 new event added.',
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
        label: 'WooCommerce',
        desc: '34 new events added.',
        isPro: true
      },
      {
        label: 'DoubleScale CRM',
        desc: '33 new events added.',
        isPro: true
      },
      {
        label: 'Maileroo',
        desc: '23 new events added.',
        isPro: true
      },
      {
        label: 'Bookit',
        desc: '20 new events added.',
        isPro: true
      },
      {
        label: 'Easy Appointments',
        desc: '20 new events added.',
        isPro: true
      },
      {
        label: 'MotoPress Appointment Booking',
        desc: '18 new events added.',
        isPro: true
      },
      {
        label: 'Salon Booking System',
        desc: '18 new events added.',
        isPro: true
      },
      {
        label: 'MotoPress Hotel Booking',
        desc: '16 new events added.',
        isPro: true
      },
      {
        label: 'Cart Rebound',
        desc: '12 new events added.',
        isPro: true
      },
      {
        label: 'VikRentCar',
        desc: '11 new events added.',
        isPro: true
      },
      {
        label: 'TablePress',
        desc: '10 new events added.',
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
        label: 'WooCommerce',
        desc: 'The log for Create Customer and Create Product now shows a message with the new ID, not only the ID.',
        isPro: false
      },
      {
        label: 'WooCommerce',
        desc: 'Product Removed from Cart now sends the Product ID, Product Name, Variation ID, Quantity and Cart Total, like Product Added to Cart.',
        isPro: true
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
        label: 'GetResponse',
        desc: 'An email with "+" failed the contact lookup and broke the form submission with a server error. A bad API key or rate limit failed the same way. The email is now encoded, and errors are logged.',
        isPro: false
      },
      {
        label: 'MailPoet',
        desc: 'An existing subscriber was logged with an empty result. The log now says the subscriber already exists, or that the update succeeded, and an error is logged when MailPoet is not active.',
        isPro: false
      },
      {
        label: 'Telegram',
        desc: 'Messages were always sent as legacy Markdown, so italic, underline, strikethrough and links were lost. Messages now use the selected parse mode, and text over 4096 characters is sent as several messages.',
        isPro: false
      },
      {
        label: 'Telegram',
        desc: 'More than 10 attachments, or documents and audio mixed with photos, failed to send. Attachments now go out in albums Telegram accepts, with the caption on the first item.',
        isPro: false
      },
      {
        label: 'Telegram',
        desc: 'Refreshing the chat list could clear it and remove the saved chat, because Telegram returns only the last 24 hours of updates. Known chats are now kept.',
        isPro: false
      },
      {
        label: 'Salesforce',
        desc: 'A failed token refresh showed a "blocked URL" error. The error from Salesforce now shows instead.',
        isPro: false
      },
      {
        label: 'WooCommerce',
        desc: 'Product triggers sent 1 as the low stock threshold for every product. They now send the threshold the product uses.',
        isPro: false
      },
      {
        label: 'WooCommerce',
        desc: 'Product Status Changed and Restore Product never ran, and Product Removed from Cart ran the flows of Product Added to Cart.',
        isPro: true
      },
      {
        label: 'The Events Calendar',
        desc: 'New Attendee did not run for RSVPs on Event Tickets 5.30 or later, which use Tickets Commerce.',
        isPro: true
      },
      {
        label: 'The Events Calendar',
        desc: 'User Attends Event sent an empty check-in value, and Tickets Commerce attendees had an empty purchase time.',
        isPro: true
      }
    ]
  },
  {
    label: __('Security', 'bit-integrations'),
    headClass: 'fixes',
    itemClass: 'fixes-list',
    items: []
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
