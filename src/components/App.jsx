import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import flag from 'cozy-flags'

import OpenMail from '@/components/OpenMail'
import { buildMailUrl } from '@/helpers/mailUrl'

// Still on screen after it: the flagship app opened Twake Mail in its in-app
// browser, or the page did not leave
const STILL_HERE_MS = 1500

// Twake Mail opens at its own URL, never in a frame: links to this app are
// redirected there, deep link included. The flagship app opens that other
// origin in its in-app browser
const App = () => {
  const location = useLocation()
  const mailUrl = buildMailUrl(flag('mail.embedded-app-url'), location)
  const [isStillHere, setIsStillHere] = useState(false)

  useEffect(() => {
    if (!mailUrl) return undefined
    window.location.replace(mailUrl)
    const timer = setTimeout(() => setIsStillHere(true), STILL_HERE_MS)
    return () => clearTimeout(timer)
  }, [mailUrl])

  return isStillHere ? <OpenMail href={mailUrl} /> : null
}

export default App
