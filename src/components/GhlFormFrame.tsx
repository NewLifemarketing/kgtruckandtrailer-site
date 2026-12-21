'use client'

import { useSyncExternalStore } from 'react'

// The GHL form iframe, with the page it sits on passed as ?source_page=<url>.
// GHL fills a hidden field whose query key is source_page from that parameter, so the
// "Source Page" line in the request alert shows which page the form was sent from.
// The URL is read in the browser (the site is a static export), so the iframe loads once it is known.
const noSubscribe = () => () => {}
const pageUrl = () => window.location.origin + window.location.pathname
const noPageUrl = () => null

export function GhlFormFrame({ formId, height }: { formId: string; height: number }) {
  const page = useSyncExternalStore(noSubscribe, pageUrl, noPageUrl)
  const src = page ? `https://api.leadconnectorhq.com/widget/form/${formId}?source_page=${encodeURIComponent(page)}` : undefined

  return (
    <iframe
      src={src}
      style={{ width: '100%', height, border: 'none', borderRadius: 8 }}
      id={`inline-${formId}`}
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-trigger-value=""
      data-activation-type="alwaysActivated"
      data-activation-value=""
      data-deactivation-type="neverDeactivate"
      data-deactivation-value=""
      data-form-name="Request Service"
      data-height={height}
      data-layout-iframe-id={`inline-${formId}`}
      data-form-id={formId}
      data-cookie-consent="true"
      data-cookie-consent-provider="auto"
      title="Request Service"
    />
  )
}
