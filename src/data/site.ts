// All business facts live here.

export const BRAND = 'KG Truck and Trailer'
export const BRAND_SHORT = 'KG Truck & Trailer'
export const TAGLINE = 'Truck & Trailer Repair in Thunder Bay'
export const SITE_URL = 'https://kgtruckandtrailer.ca'
export const PHONE = '(807) 623-4994'
export const PHONE_E164 = '+1-807-623-4994'
export const PHONE_HREF = 'tel:+18076234994'
// IndexNow key (public by design; the matching file is public/<key>.txt). Used by scripts/indexnow.mjs.
export const INDEXNOW_KEY = '9f5d619ecdaf2fc033dfa619c1d91772'
export const EMAILS = ['lynetta@kgtruckandtrailer.ca', 'lara@kgtruckandtrailer.ca']
export const CITY = 'Thunder Bay'
export const STREET = '2100 Mountdale Ave'
export const POSTAL_CODE = 'P7E 6S6' // Canada Post, confirmed by Caden 2026-12-21
export const ADDRESS = `${STREET}, Thunder Bay, ON ${POSTAL_CODE}`
export const MAP_QUERY = encodeURIComponent(ADDRESS)
export const TECH_COUNT = 3
export const HOURS = [
  ['Emergency roadside', '24 hours, 7 days a week'],
  ['Shop', 'Mon to Fri, 7 a.m. to 6 p.m.'],
  ['Saturday', 'By appointment'],
] as const

export const SOCIAL = {
  facebook: '',
  google: '',
}

export const ROTATING_LINES = [
  '24/7 emergency roadside for transport trucks',
  'Licensed heavy-duty technicians',
  'Trucks · Trailers · Winter roads',
  'Thunder Bay & all of Northwestern Ontario',
  'Broke down on Highway 11 or 17? Call us now',
]

export type Faq = { q: string; a: string }

export const NAV_SERVICES = [
  { slug: '24-7-emergency-roadside', label: '24/7 Emergency Roadside' },
  { slug: 'heavy-truck-repair', label: 'Heavy Truck Repair' },
  { slug: 'trailer-repair', label: 'Trailer Repair' },
  { slug: 'diesel-engine-repair', label: 'Diesel Engine Repair' },
  { slug: 'mobile-field-service', label: 'Mobile Field Service' },
  { slug: 'brakes-air-systems', label: 'Brakes & Air Systems' },
  { slug: 'electrical-diagnostics', label: 'Electrical & Diagnostics' },
  { slug: 'emissions-aftertreatment', label: 'DPF, DEF & Emissions' },
  { slug: 'preventive-maintenance', label: 'Fleet Preventive Maintenance' },
]

export const STATS = [
  { value: '24/7', label: 'Emergency roadside' },
  { value: `${TECH_COUNT}`, label: 'Licensed technicians' },
  { value: '11 & 17', label: 'Highways we cover' },
  { value: '1', label: 'Call for truck, trailer & iron' },
]

export const GENERAL_FAQS: Faq[] = [
  { q: 'Are you really available 24/7?', a: `Yes. Our emergency roadside line is answered day and night, 365 days a year, including long weekends and holidays. Call ${PHONE} and a technician will talk you through it and get rolling.` },
  { q: 'What area do you cover?', a: 'We are based in Thunder Bay and cover Northwestern Ontario, including the Highway 11 and Highway 17 corridors east toward Nipigon, Marathon and Greenstone and west toward Atikokan, Ignace and Dryden. Call with your location and we will give you an honest arrival time.' },
  { q: 'Are your technicians licensed?', a: 'Yes. Our team is made up of licensed heavy-duty technicians who work on highway tractors, vocational trucks and trailers every day.' },
  { q: 'Do you work on all makes?', a: 'Yes. We service Freightliner, Peterbilt, Kenworth, Volvo, Mack, International and Western Star trucks, and all major trailer builds, with Cummins, Detroit, PACCAR, Volvo, Mack and Cat engines.' },
  { q: 'Can you come to my yard or job site?', a: 'Yes. Our mobile service trucks come to your yard, job site or camp, so your truck does not have to be towed to the shop for most repairs.' },
  { q: 'Do you set up fleet accounts?', a: 'Yes. We work with owner-operators, local fleets and long-haul carriers. Fleet accounts get scheduled preventive maintenance, priority dispatch and records for every unit.' },
  { q: 'How do I get a quote?', a: `Call ${PHONE} or use the service request form. For breakdowns, always call: it is the fastest way to get a technician moving.` },
  { q: 'Do you work on trucks that run the winter roads?', a: 'Yes. We repair and service trucks and trailers that haul on winter roads and snowy roads across Northwestern Ontario: winter road prep before the season, 24/7 roadside when something fails, and truck repair in Thunder Bay when the haul is done.' },
]
