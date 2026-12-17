import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { JsonLd, PageHero, breadcrumbLd } from '@/components/ui'
import { BRAND, EMAILS } from '@/data/site'

const EMAIL_LINKS = EMAILS.map((e, i) => (<span key={e}>{i > 0 && ' or '}<a href={`mailto:${e}`}>{e}</a></span>))

export const metadata: Metadata = pageMeta({ title: 'Privacy Policy', description: `How ${BRAND} in Thunder Bay collects, uses and protects the information you send us through this website, the phone and email.`, path: '/privacy' })

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Privacy', href: '/privacy' }])} />
      <PageHero title="Privacy policy" crumbs={[{ name: 'Privacy' }]} />
      <section className="py-14">
        <div className="container-x prose-hd max-w-3xl">
          <p>{BRAND} respects your privacy. This page explains what information we collect through this website and how we use it.</p>
          <h2>What we collect</h2>
          <p>When you send a service request or contact form, we collect the details you choose to give us, such as your name, company, phone number, email, location and information about your truck or trailer.</p>
          <h2>How we use it</h2>
          <p>We use your information only to respond to your request, provide service, send invoices and keep service records. We do not sell or rent your information.</p>
          <h2>Who we share it with</h2>
          <p>We share information only with service providers who help us run our business, such as email and hosting providers, and only as needed to provide our services, or when required by law.</p>
          <h2>Your choices</h2>
          <p>You can ask to see, correct or delete the personal information we hold about you by emailing {EMAIL_LINKS}.</p>
          <h2>Contact</h2>
          <p>Questions about this policy? Email {EMAIL_LINKS}.</p>
        </div>
      </section>
    </>
  )
}
