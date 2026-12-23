import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { getWhatsAppUrl } from './message'

/** The closing animation finishes before the dialog is removed. */
const CLOSE_TIME = 300

export const DemoNotice = ({ message, onClose }: { message: string; onClose: () => void }) => {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
  }, [])

  return (
    <dialog ref={dialog} onClose={() => window.setTimeout(onClose, CLOSE_TIME)} aria-labelledby='demo-title' aria-describedby='demo-text' className='demo-notice'>
      <h2 id='demo-title' className='text-2xl font-extrabold'>{t($ => $.demo.title)}</h2>
      <p id='demo-text' className='mt-3'>{t($ => $.demo.text)}</p>
      <h3 className='mt-6 text-sm font-semibold'>{t($ => $.demo.preview)}</h3>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable area must be reachable with the keyboard */}
      <p tabIndex={0} className='mt-2 max-h-56 overflow-y-auto rounded-xl bg-tint p-4 text-sm break-words whitespace-pre-wrap'>{message}</p>
      <div className='mt-6 flex flex-wrap gap-3'>
        <ExternalLink href={getWhatsAppUrl(message)} className='button button-action'>{t($ => $.demo.tryIt)}</ExternalLink>
        <button type='button' onClick={() => dialog.current?.close()} className='button button-quiet'>{t($ => $.demo.close)}</button>
      </div>
    </dialog>
  )
}
