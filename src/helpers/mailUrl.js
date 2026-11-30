const BRIDGE_ROUTE_PREFIX = '/bridge'

/**
 * The page of Twake Mail to open: its URL, or, for a link to this app under
 * `#/bridge/`, that page of Twake Mail, as the bridge did for the frame. Null
 * for anything but an http(s) URL: never a script from a flag.
 */
export const buildMailUrl = (url, { pathname, search, hash }) => {
  if (!/^https?:\/\//.test(url ?? '')) return null
  const isBridge =
    pathname === BRIDGE_ROUTE_PREFIX ||
    pathname.startsWith(`${BRIDGE_ROUTE_PREFIX}/`)
  if (!isBridge) return url
  const target = new URL(url)
  target.pathname = pathname.slice(BRIDGE_ROUTE_PREFIX.length) || '/'
  target.search = search
  target.hash = hash
  return target.toString()
}
