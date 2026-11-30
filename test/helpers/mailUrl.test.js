import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildMailUrl } from '../../src/helpers/mailUrl.js'

const at = (pathname, search = '', hash = '') => ({ pathname, search, hash })
const MAIL = 'https://mail.example.com'

describe('buildMailUrl', () => {
  it('opens Twake Mail when this app is opened at its root', () => {
    assert.equal(buildMailUrl(MAIL, at('/')), MAIL)
  })

  it('opens the page of Twake Mail a link to this app names', () => {
    assert.equal(
      buildMailUrl(MAIL, at('/bridge/inbox', '?q=x')),
      'https://mail.example.com/inbox?q=x'
    )
    assert.equal(buildMailUrl(MAIL, at('/bridge')), 'https://mail.example.com/')
  })

  it('takes /bridgeX for no link to Twake Mail', () => {
    assert.equal(buildMailUrl(MAIL, at('/bridgeX')), MAIL)
  })

  it('never leaves the origin of Twake Mail', () => {
    assert.equal(
      new URL(buildMailUrl(MAIL, at('/bridge//evil.example/x'))).origin,
      MAIL
    )
  })

  it('opens nothing but an http(s) URL', () => {
    assert.equal(buildMailUrl('javascript:alert(1)', at('/')), null)
    assert.equal(buildMailUrl('javascript:alert(1)', at('/bridge/x')), null)
    assert.equal(buildMailUrl(undefined, at('/')), null)
  })
})
