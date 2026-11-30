import React from 'react'

import Buttons from 'cozy-ui/transpiled/react/Buttons'
import Empty from 'cozy-ui/transpiled/react/Empty'
import { useI18n } from 'twake-i18n'

import Mail from './Icons/Mail'

const OpenMail = ({ href }) => {
  const { t } = useI18n()

  return (
    <Empty centered icon={Mail} title={t('OpenMail.title')}>
      <Buttons component="a" href={href} label={t('OpenMail.button')} />
    </Empty>
  )
}

export default OpenMail
