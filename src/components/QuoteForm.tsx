import { Siren } from 'lucide-react'
import Script from 'next/script'
import { PHONE, PHONE_HREF } from '@/data/site'

// GoHighLevel "Request Service" form. Every submission goes straight to GHL; nothing is sent anywhere else.
// Same embed on every page. The form is 927px tall; form_embed.js resizes the iframe if that changes.
const GHL_FORM_ID = 'UjNfCijpZN42pTye0JAP'
const GHL_FORM_HEIGHT = 927

export function QuoteForm({ title = 'Request service' }: { title?: string }) {
  return (
    <div className="relative overflow-hidden rounded-md border border-line bg-white shadow-xl">
      <div className="hazard-thin" aria-hidden />
      <div className="p-6 sm:p-7">
        <h2 className="font-display text-3xl font-extrabold uppercase">{title}</h2>
        <p className="mt-1 text-muted">Book a repair, PM or quote. We reply fast during business hours.</p>
        <a href={PHONE_HREF} className="mt-4 flex items-center gap-3 rounded bg-kg-dark/10 p-3 text-sm font-semibold text-kg-darker ring-1 ring-kg-dark/30">
          <Siren size={20} className="shrink-0" aria-hidden /><span>Broken down now? Call <span className="whitespace-nowrap underline">{PHONE}</span>. It is faster than any form.</span>
        </a>
      </div>
      <div className="px-2 pb-2 sm:px-3 sm:pb-3">
        <iframe
          src={`https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}`}
          style={{ width: '100%', height: GHL_FORM_HEIGHT, border: 'none', borderRadius: 8 }}
          id={`inline-${GHL_FORM_ID}`}
          data-layout="{'id':'INLINE'}"
          data-trigger-type="alwaysShow"
          data-trigger-value=""
          data-activation-type="alwaysActivated"
          data-activation-value=""
          data-deactivation-type="neverDeactivate"
          data-deactivation-value=""
          data-form-name="Request Service"
          data-height={GHL_FORM_HEIGHT}
          data-layout-iframe-id={`inline-${GHL_FORM_ID}`}
          data-form-id={GHL_FORM_ID}
          data-cookie-consent="true"
          data-cookie-consent-provider="auto"
          title="Request Service"
        />
      </div>
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  )
}
