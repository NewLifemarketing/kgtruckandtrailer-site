import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/ui'
import { AREAS } from '@/data/areas'
import { STOCK } from '@/data/media'
import { SERVICES } from '@/data/services'
import { BRAND, BRAND_SHORT, EMAILS, MAP_QUERY, PHONE_E164, POSTAL_CODE, SITE_URL, SOCIAL, STREET, TECH_COUNT } from '@/data/site'

const BUSINESS_ID = `${SITE_URL}/#business`

const business = {
  '@context': 'https://schema.org',
  '@type': ['AutoRepair', 'LocalBusiness'],
  '@id': BUSINESS_ID,
  name: BRAND,
  alternateName: [BRAND_SHORT, 'KG Truck & Trailer Repair'],
  description: '24/7 emergency roadside for transport trucks, plus heavy truck, trailer and diesel repair in Thunder Bay and Northwestern Ontario by licensed heavy-duty technicians.',
  slogan: 'Broke down? We roll 24/7.',
  url: SITE_URL,
  telephone: PHONE_E164,
  email: EMAILS,
  logo: `${SITE_URL}/brand/kg-icon-512.png`,
  image: [`${SITE_URL}/og.png`, `${SITE_URL}${STOCK.kenworthBlue.src}`],
  address: { '@type': 'PostalAddress', streetAddress: STREET, addressLocality: 'Thunder Bay', addressRegion: 'ON', postalCode: POSTAL_CODE, addressCountry: 'CA' },
  geo: { '@type': 'GeoCoordinates', latitude: 48.38, longitude: -89.25 },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'emergency', name: '24/7 emergency roadside dispatch', telephone: PHONE_E164, areaServed: 'CA-ON', availableLanguage: 'English', hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' } }],
  areaServed: [
    ...AREAS.map((a) => ({ '@type': 'City', name: `${a.name.replace(/ \(.*\)/, '')}, Ontario`, url: `${SITE_URL}/service-areas/${a.slug}/` })),
    { '@type': 'AdministrativeArea', name: 'Northwestern Ontario' },
  ],
  knowsAbout: ['Heavy truck repair', 'Semi trailer repair', 'Diesel engine repair', 'Air brake systems', 'DPF and DEF aftertreatment', 'Mobile heavy-duty mechanic', 'Fleet preventive maintenance', 'Emergency truck roadside service'],
  numberOfEmployees: { '@type': 'QuantitativeValue', value: TECH_COUNT },
  sameAs: Object.values(SOCIAL).filter(Boolean),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Heavy-duty repair services', itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.short, url: `${SITE_URL}/services/${s.slug}/` } })) },
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: BRAND,
  alternateName: BRAND_SHORT,
  url: SITE_URL,
  inLanguage: 'en-CA',
  publisher: { '@id': BUSINESS_ID },
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[business, website]} />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:bg-white focus:p-3">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
