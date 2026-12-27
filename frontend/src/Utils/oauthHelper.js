import { APP_CONFIG } from '../config/app'
import { oauthConnectionExchange } from './connectionApi'

const OAUTH_CHANNEL = 'bit_integrations_oauth_share'
const EARLY_CLOSE_MS = 3000
const IGNORED_CLOSE_TIMEOUT_MS = 10 * 60 * 1000
const PKCE_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'

const base64UrlEncode = bytes => {
  let str = ''
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i])
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export const generateCodeVerifier = (length = 64) => {
  const charsetLen = PKCE_CHARSET.length
  // Reject bytes >= max to avoid modulo bias (RFC 7636 wants uniform).
  const max = 256 - (256 % charsetLen)
  const buf = new Uint8Array(1)
  let result = ''
  while (result.length < length) {
    window.crypto.getRandomValues(buf)
    if (buf[0] < max) result += PKCE_CHARSET.charAt(buf[0] % charsetLen)
  }
  return result
}

export const generateCodeChallengeS256 = async codeVerifier => {
  const data = new TextEncoder().encode(codeVerifier)
  const digest = await window.crypto.subtle.digest('SHA-256', data)
  return base64UrlEncode(new Uint8Array(digest))
}

// PHP picks the active endpoint; the fallback covers configs localized before it existed.
export const getRedirectUri = () => {
  if (APP_CONFIG?.redirectURI) return APP_CONFIG.redirectURI
  const api = (APP_CONFIG?.api || '').replace(/\/+$/, '')
  return `${api}/redirect`
}

export const getCallbackState = () => {
  const baseURL = APP_CONFIG?.baseURL || ''
  return `${baseURL}/auth-response/`
}

const randomToken = (bytes = 16) => {
  const arr = new Uint8Array(bytes)
  window.crypto.getRandomValues(arr)
  return base64UrlEncode(arr)
}

const getChannelName = channelKey => (channelKey ? `${OAUTH_CHANNEL}:${channelKey}` : OAUTH_CHANNEL)

export const createOauthChannelKey = () => randomToken(18)

export const buildCallbackState = channelKey => {
  const baseState = getCallbackState()
  return channelKey ? `${baseState}&oauth_channel=${encodeURIComponent(channelKey)}` : baseState
}

// Carry the channel key on a redirect/return URL for providers that do NOT echo `state`
// (e.g. Trello's token flow returns to return_url#token=… with no state), so the popup
// still broadcasts on our keyed channel instead of only the shared fallback one.
export const appendOauthChannel = (url, channelKey) => {
  if (!url || !channelKey) return url
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}oauth_channel=${encodeURIComponent(channelKey)}`
}

const appendQueryParam = (url, key, value) => {
  url.searchParams.append(key, String(value))
}

export const buildAuthUrl = (authCodeEndpoint, { state, redirectUri, extraParams = {} }) => {
  const url = new URL(authCodeEndpoint.url)
  const queryParams = authCodeEndpoint.queryParams || {}

  Object.entries(queryParams).forEach(([key, value]) => appendQueryParam(url, key, value))
  Object.entries(extraParams).forEach(([key, value]) => appendQueryParam(url, key, value))
  url.searchParams.append('redirect_uri', redirectUri)
  url.searchParams.append('state', state)

  return url.toString()
}

const extractChannelFromState = stateValue => {
  if (!stateValue || typeof stateValue !== 'string') return ''

  try {
    const decoded = decodeURIComponent(stateValue)
    const match = decoded.match(/(?:\?|&)oauth_channel=([^&]+)/)
    return match?.[1] ? decodeURIComponent(match[1]) : ''
  } catch {
    return ''
  }
}

// The popup's window name must never come from user input. A connection named `_top`,
// `_self` or `_parent` is a reserved browsing-context name: the admin tab itself would
// navigate to the provider instead of a popup opening, and the promise would never
// settle because `popup.closed` stays false. Two connections sharing a name also reuse
// the same window, so one flow hijacks the other's. channelKey is random and unique per
// attempt, which is exactly the property the window name needs.
const getPopupName = channelKey => `bit_oauth_${channelKey || randomToken(8)}`

export const openOauthPopup = (
  authUrl,
  { channelKey = '', includeLegacyFallback = false, ignoreEarlyClose = false } = {}
) =>
  new Promise(resolve => {
    const openedAt = Date.now()
    let closeIgnoredAt = 0
    const popup = window.open(authUrl, getPopupName(channelKey), 'width=500,height=650,toolbar=off')

    if (!popup) {
      resolve({ error: 'popup_blocked' })
      return
    }

    let resolved = false
    const channel = new BroadcastChannel(getChannelName(channelKey))
    const fallbackChannel =
      includeLegacyFallback && channelKey ? new BroadcastChannel(OAUTH_CHANNEL) : null

    const cleanup = () => {
      channel.close()
      fallbackChannel?.close()
      clearInterval(closeTimer)
    }

    const resolveMessage = event => {
      if (resolved) return
      resolved = true
      cleanup()
      try {
        popup.close()
      } catch (_) {} // eslint-disable-line no-unused-vars, no-empty
      resolve(event.data || {})
    }
    channel.onmessage = resolveMessage

    if (fallbackChannel) {
      // The bare channel is shared by every concurrent attempt, so a legacy
      // message must prove it belongs to THIS attempt (our random channelKey is
      // echoed back via oauth_channel or the provider-echoed state) before we
      // resolve — otherwise a sibling tab could cross-resolve on it.
      fallbackChannel.onmessage = event => {
        const data = event?.data || {}
        const messageChannel = data.oauth_channel || extractChannelFromState(data.state)
        if (messageChannel !== channelKey) return
        resolveMessage(event)
      }
    }

    const closeTimer = setInterval(() => {
      if (popup.closed && !resolved) {
        // A login page sending Cross-Origin-Opener-Policy (FreshBooks) makes `popup.closed`
        // read true while the window is still open, so wait for the channel message instead.
        if (ignoreEarlyClose && !closeIgnoredAt && Date.now() - openedAt < EARLY_CLOSE_MS) {
          closeIgnoredAt = Date.now()
        }
        if (closeIgnoredAt && Date.now() - closeIgnoredAt < IGNORED_CLOSE_TIMEOUT_MS) return

        resolved = true
        cleanup()
        resolve({ error: 'popup_closed' })
      }
    }, 800)
  })

export const broadcastAuthCodeResponse = response => {
  const channelKey = response?.oauth_channel || extractChannelFromState(response?.state)
  const channel = new BroadcastChannel(getChannelName(channelKey))
  channel.postMessage(response)
  setTimeout(() => channel.close(), 200)
}

export const readAuthResponseFromUrl = () => {
  const response = {}
  const search = new URLSearchParams(window.location.search)
  for (const [key, value] of search) if (value) response[key] = value

  // backend redirect appends "&code=...&state=..." after the hash route
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
  for (const [key, value] of hashParams) if (value) response[key] = value

  return response
}

const buildClientAuthHeaders = ({ clientId, clientSecret, clientAuthentication }) => {
  if (clientAuthentication === 'header') {
    return { Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}` }
  }
  return {}
}

const buildClientAuthBody = ({ clientId, clientSecret, clientAuthentication }) => {
  if (clientAuthentication === 'header') return {}
  return { client_id: clientId, client_secret: clientSecret }
}

const requestToken = ({
  tokenEndpoint,
  clientId,
  clientSecret,
  clientAuthentication,
  grantParams,
  sslVerify
}) => {
  const bodyParams = {
    ...grantParams,
    ...(tokenEndpoint?.bodyParams || {}),
    ...buildClientAuthBody({ clientId, clientSecret, clientAuthentication })
  }

  return oauthConnectionExchange({
    url: tokenEndpoint.url,
    method: tokenEndpoint.method || 'POST',
    body_params: bodyParams,
    headers: {
      ...(tokenEndpoint?.headers || {}),
      ...buildClientAuthHeaders({ clientId, clientSecret, clientAuthentication })
    },
    ssl_verify: sslVerify
  })
}

export const exchangeAuthCodeForToken = ({
  tokenEndpoint,
  clientId,
  clientSecret,
  clientAuthentication = 'body',
  code,
  codeVerifier,
  redirectUri,
  sslVerify = true
}) => {
  const grantParams = {
    // `code` is already percent-decoded once by URLSearchParams in
    // readAuthResponseFromUrl; decoding again corrupts codes containing '%'.
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri
  }

  if (codeVerifier) grantParams.code_verifier = codeVerifier

  return requestToken({
    tokenEndpoint,
    clientId,
    clientSecret,
    clientAuthentication,
    grantParams,
    sslVerify
  })
}

export const exchangeClientCredentialsForToken = ({
  tokenEndpoint,
  clientId,
  clientSecret,
  clientAuthentication = 'body',
  scope,
  sslVerify = true
}) => {
  const grantParams = { grant_type: 'client_credentials' }

  if (scope) grantParams.scope = scope

  return requestToken({
    tokenEndpoint,
    clientId,
    clientSecret,
    clientAuthentication,
    grantParams,
    sslVerify
  })
}
