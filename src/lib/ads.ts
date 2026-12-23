import { PHONE } from '@/data/site'

// Google Ads conversion tracking, account 551-517-4390 (KG Truck & Trailer).
export const ADS_ID = 'AW-18641194616'

// Google Analytics 4, property 571449492 ("KG Truck & Trailer - GA4"), created 2026-12-23.
// It rides the one gtag.js load in AdsTracking rather than pulling a second copy of the
// library: Google takes any number of `config` calls on the same tag. The property is set
// to America/Toronto so its days line up with every other client's reporting.
export const GA_ID = 'G-7Z24EMRXNG'

const FORM_LEAD = `${ADS_ID}/02ZGCLWZ5c4dEPic6LhF` // "Form Lead": the Request Service form was sent
const WEBSITE_CALLS = `${ADS_ID}/kPTxCLKZ5c4dEPic6LhF` // "Website Calls": 60+ second call to the number on the site

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

export function trackFormLead() {
  window.gtag?.('event', 'conversion', { send_to: FORM_LEAD })
}

// For visitors who came from an ad, Google swaps PHONE on the page for a forwarding number and times the call.
// The number here must match the one shown on the site, or nothing is swapped.
export function trackWebsiteCalls() {
  window.gtag?.('config', WEBSITE_CALLS, { phone_conversion_number: PHONE })
}

// True only for the message the GoHighLevel form sends after a request is saved. It carries the saved contact.
// Email is optional on KG's form, so a phone number alone counts.
export function isFormLead(origin: string, data: unknown): boolean {
  if (!/^https:\/\/([\w-]+\.)*(leadconnectorhq|msgsndr|gohighlevel)\.com$/i.test(origin)) return false
  if (!Array.isArray(data) || data[0] !== 'set-sticky-contacts' || data[1] !== '_ud' || typeof data[2] !== 'string') return false
  try {
    const contact = JSON.parse(data[2]) as Record<string, unknown> | null
    return Boolean(contact?.customer_id && (contact.phone || contact.email))
  } catch {
    return false
  }
}
