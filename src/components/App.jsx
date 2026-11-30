import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import flag from 'cozy-flags'

import { buildMailUrl } from '@/helpers/mailUrl'

// Twake Mail opens at its own URL, never in a frame: links to this app are
// redirected there, deep link included. The flagship app opens that other
// origin in its in-app browser
const App = () => {
  const location = useLocation()
  const mailUrl = buildMailUrl(flag('mail.embedded-app-url'), location)

  useEffect(() => {
    if (mailUrl) window.location.replace(mailUrl)
  }, [mailUrl])

  return null
}

export default App
