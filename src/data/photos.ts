import { STOCK, type Photo, type StockKey } from './media'

// Which stock photo goes where. Swap keys here when KG's own photos arrive.
const SERVICE: Record<string, [StockKey, StockKey[]]> = {
  '24-7-emergency-roadside': ['wreckerNight', ['hwy11Storm', 'truckDusk', 'hwy17Snow']],
  'heavy-truck-repair': ['peteBlack', ['kenworthBlue', 'cascadiaRed', 'volvoBlue']],
  'trailer-repair': ['cascadiaRed', ['grainTrailer', 'peteRed', 'hwy17Snow']],
  'diesel-engine-repair': ['kenworthBlue', ['peteRed', 'volvoBlue', 'truckDusk']],
  'mobile-field-service': ['northGravel', ['hwy11West', 'truckDusk', 'hwy17Snow']],
  'brakes-air-systems': ['peteRed', ['grainTrailer', 'cascadiaRed', 'hwy11West']],
  'electrical-diagnostics': ['truckDusk', ['volvoBlue', 'wreckerNight', 'peteBlack']],
  'emissions-aftertreatment': ['volvoBlue', ['hwy17Shore', 'truckDusk', 'kenworthBlue']],
  'preventive-maintenance': ['northGravel', ['peteBlack', 'cascadiaRed', 'volvoBlue']],
}

const AREA: Record<string, StockKey> = {
  'thunder-bay': 'tbSkyline', shuniah: 'sleepingGiantMarina', 'oliver-paipoonge': 'grainTrailer', 'kakabeka-falls': 'kakabeka', neebing: 'mountMcKay',
  dorion: 'sleepingGiant', nipigon: 'nipigonBridge', 'red-rock': 'nipigonBridge', schreiber: 'hwy17Shore', 'terrace-bay': 'peteBlack', marathon: 'hwy17Shore',
  beardmore: 'hwy11Road', geraldton: 'northGravel', longlac: 'hwy11Storm', upsala: 'hwy17Snow', ignace: 'northGravel', dryden: 'truckDusk',
  atikokan: 'hwy11West', 'fort-frances': 'hwy11Road', 'highway-17-trans-canada': 'hwy17Snow', 'highway-11': 'hwy11Storm',
}

const POST: Record<string, StockKey> = {
  'what-to-do-when-your-truck-breaks-down-on-highway-17': 'hwy17Snow',
  'winterizing-your-diesel-truck-for-northern-ontario': 'hwy11Storm',
  'why-is-my-truck-in-derate': 'volvoBlue',
  'air-brake-inspection-checklist': 'peteRed',
  'mobile-mechanic-vs-shop-repair': 'northGravel',
  'preventive-maintenance-schedule-for-fleets': 'cascadiaRed',
  'trailer-lights-not-working': 'truckDusk',
  'diesel-fuel-gelling-prevention': 'wreckerNight',
}

export const servicePhoto = (slug: string): Photo => STOCK[SERVICE[slug]?.[0] ?? 'peteBlack']
export const serviceGallery = (slug: string): Photo[] => (SERVICE[slug]?.[1] ?? []).map((k) => STOCK[k])
export const areaPhoto = (slug: string): Photo => STOCK[AREA[slug] ?? 'tbSkyline']
export const postPhoto = (slug: string): Photo => STOCK[POST[slug] ?? 'hwy17Snow']
