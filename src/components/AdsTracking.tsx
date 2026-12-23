'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { useEffect } from 'react'
import { ADS_ID, GA_ID, isFormLead, trackFormLead, trackWebsiteCalls } from '@/lib/ads'

// Google tag for every page: Analytics, plus the two Ads conversions (request form sent, and
// calls from the website). One gtag.js load serves both.
export function AdsTracking() {
  const pathname = usePathname()

  useEffect(() => {
    window.dataLayer = window.dataLayer || []
    if (!window.gtag) {
      // gtag.js only reads real `arguments` objects, so this can't be an arrow function with rest args.
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', ADS_ID)
      // Analytics rides the same tag. This config sends the first page_view itself.
      window.gtag('config', GA_ID)
    } else {
      // Next moves between pages without reloading, so Analytics would only ever see the
      // page somebody landed on. Every page after the first has to be sent by hand. The Ads
      // tag needs nothing here: a conversion is an explicit event either way.
      window.gtag('event', 'page_view', {
        send_to: GA_ID,
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      })
    }
    // Links change the page without a reload, so the new page's phone numbers need swapping too.
    trackWebsiteCalls()
  }, [pathname])

  useEffect(() => {
    let last = 0
    const onMessage = (e: MessageEvent) => {
      if (!isFormLead(e.origin, e.data) || Date.now() - last < 5000) return
      last = Date.now()
      trackFormLead()
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return <Script id="google-tag" src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
}
