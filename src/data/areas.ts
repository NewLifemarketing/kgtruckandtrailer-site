export type AreaKind = 'home' | 'nearby' | 'east' | 'west' | 'corridor'

export type Area = {
  slug: string
  name: string
  kind: AreaKind
  region: string
  highway: string
  km: number // approximate road distance from Thunder Bay
  lat: number
  lon: number
  blurb: string
  local: string[]
  route?: [number, number][] // corridor pages: [lat, lon] points drawn on the map
}

const area = (slug: string, name: string, kind: AreaKind, region: string, highway: string, km: number, lat: number, lon: number, blurb: string, local: string[]): Area =>
  ({ slug, name, kind, region, highway, km, lat, lon, blurb, local })

// Distances are approximate highway kilometres from Thunder Bay.
export const AREAS: Area[] = [
  area('thunder-bay', 'Thunder Bay', 'home', 'Home base', 'Hwy 11/17 & 61', 0, 48.38, -89.25,
    'Home base. Our shop is at 2100 Mountdale Ave. Shop service, mobile yard service and 24/7 roadside right across the city, from the north side industrial parks to the south core and the Harbour Expressway.',
    ['Thunder Bay is the freight crossroads of Northwestern Ontario. Every truck on the Trans-Canada between Manitoba and Sault Ste. Marie passes through here, alongside local fleets, port and rail traffic, and the logging, mining and construction trucks that serve the region’s mines and forests.',
      'As truck and heavy-duty mechanics in Thunder Bay, we offer shop repairs, mobile service in your yard and emergency roadside on the Harbour Expressway, the Thunder Bay Expressway, Highway 61 and every industrial park in between. Because we are local, city calls are usually our fastest response.']),
  area('shuniah', 'Shuniah', 'nearby', 'Thunder Bay District', 'Hwy 11/17 east', 25, 48.47, -88.93,
    'Roadside and mobile service on the Highway 11/17 stretch east of the city, plus truck repair for contractors and owner-operators in Shuniah.',
    ['The four-lane east of Thunder Bay through Shuniah is one of the busiest pieces of the Trans-Canada in the region, and it is the first stretch of highway many eastbound trucks hit after fuelling up in the city.',
      'We respond to breakdowns from the city limits out past the Sleeping Giant turnoff, and we service trucks for local contractors, haulers and quarries in the municipality.']),
  area('oliver-paipoonge', 'Oliver Paipoonge & Murillo', 'nearby', 'Thunder Bay District', 'Hwy 11/17 west', 25, 48.40, -89.55,
    'Farm, construction and transport truck repair in Murillo, Rosslyn and across Oliver Paipoonge, plus roadside on Highway 11/17 west of the city.',
    ['Oliver Paipoonge mixes rural farms, gravel operations, contractors and owner-operators who park their trucks at home. That makes on-site service especially useful: we come to your farm yard or shop instead of you driving or towing a truck into town.',
      'We also cover the Highway 11/17 corridor west of Thunder Bay through Murillo, where westbound transports often run into trouble on the climb out of the city.']),
  area('kakabeka-falls', 'Kakabeka Falls', 'nearby', 'Thunder Bay District', 'Hwy 11/17 west', 30, 48.40, -89.62,
    'Truck and trailer repair for Kakabeka Falls and Conmee, and roadside response on Highway 11/17 toward Shabaqua Corners.',
    ['Kakabeka Falls sits right on the Trans-Canada west of the city, so a lot of our westbound roadside calls are in this area. We also service the trucks and trailers of local contractors, farms and logging operators in Kakabeka and Conmee Township.',
      'If you are broken down between Kakabeka and Shabaqua Corners, call with the closest landmark and we will give you an honest arrival time.']),
  area('neebing', 'Neebing & Pigeon River', 'nearby', 'Thunder Bay District', 'Hwy 61', 55, 48.17, -89.40,
    'Roadside service on Highway 61 between Thunder Bay and the Pigeon River border crossing, and truck repair in Neebing.',
    ['Highway 61 carries cross-border freight between Thunder Bay and Minnesota through the Pigeon River crossing. A truck stuck on that stretch can mean a missed crossing window, so we treat these calls with urgency.',
      'We also work on the trucks and trailers of farms, contractors and property owners in the Municipality of Neebing.']),
  area('dorion', 'Dorion', 'east', 'Thunder Bay District', 'Hwy 11/17 east', 80, 48.82, -88.55,
    'Highway 11/17 roadside service between Thunder Bay and Nipigon, and mobile repair for Dorion and the surrounding townships.',
    ['The Dorion stretch of Highway 11/17 is two lanes of hills and rock cuts with long gaps between services. A breakdown here in winter is serious, and we roll out from Thunder Bay with the parts most likely to get you moving.',
      'Local contractors and property owners in Dorion also use our mobile service for truck and trailer repairs.']),
  area('nipigon', 'Nipigon', 'east', 'Thunder Bay District', 'Hwy 11/17 junction', 110, 49.01, -88.27,
    'Where Highway 11 and Highway 17 split. Roadside, truck and trailer repair for Nipigon, including the Nipigon River Bridge approaches.',
    ['Nipigon is where Highway 11 and Highway 17 go their separate ways, and every vehicle crossing Canada on the northern route passes over the Nipigon River Bridge. That makes it one of the most important points on the whole Trans-Canada.',
      'We provide roadside service in and around Nipigon on both highways, and mobile repair for local fleets, contractors and logging trucks.']),
  area('red-rock', 'Red Rock', 'east', 'Thunder Bay District', 'Hwy 11/17 & 628', 115, 48.94, -88.26,
    'Mobile truck and trailer repair for Red Rock and the Highway 628 area, with roadside response on the nearby Trans-Canada.',
    ['Red Rock sits just off the Trans-Canada on Highway 628, beside Nipigon. Industrial, municipal and contractor trucks here often need on-site service rather than a long run to town.',
      'Our mobile trucks cover Red Rock together with Nipigon, so visits can often be grouped to keep travel costs down.']),
  area('schreiber', 'Schreiber', 'east', 'Thunder Bay District', 'Hwy 17 east', 200, 48.81, -87.26,
    'Highway 17 roadside along the Lake Superior shore near Schreiber, and mobile service for local fleets.',
    ['East of Nipigon, Highway 17 follows the Lake Superior shore through some of the most beautiful and most demanding highway in Canada: steep grades, tight curves, and long winter nights.',
      'We cover breakdowns along this stretch and service trucks for Schreiber and the surrounding area. Call with your kilometre marker and we will give you a realistic arrival time.']),
  area('terrace-bay', 'Terrace Bay', 'east', 'Thunder Bay District', 'Hwy 17 east', 215, 48.78, -87.10,
    'Truck and trailer repair for Terrace Bay, plus roadside on Highway 17 along the north shore.',
    ['Terrace Bay is a working town with heavy truck traffic serving its mill, plus all the through traffic on Highway 17. That mix keeps trucks and trailers working hard.',
      'We offer mobile service in Terrace Bay and roadside response on Highway 17 between Schreiber and Marathon.']),
  area('marathon', 'Marathon', 'east', 'Thunder Bay District', 'Hwy 17 east', 300, 48.72, -86.38,
    'Mobile truck and trailer service for Marathon and the Hemlo mining area, and roadside on Highway 17 east.',
    ['Marathon is the service centre for the Hemlo gold camp, with supply trucks, fuel trucks and transports moving constantly on Highway 17 and the roads to the mine.',
      'We provide mobile heavy-duty service for Marathon-area fleets and roadside response for transports on Highway 17. For planned work at this distance we schedule visits to make the most of every trip.']),
  area('beardmore', 'Beardmore', 'east', 'Greenstone', 'Hwy 11 north', 190, 49.60, -87.95,
    'Roadside service on Highway 11 north of Nipigon through Beardmore, and mobile repair for local trucks.',
    ['Highway 11 north of Nipigon is a long, lonely road with few services, and it carries steady traffic between Thunder Bay and Northeastern Ontario.',
      'We respond to breakdowns between Nipigon and Beardmore and on toward Geraldton, and we service trucks for contractors and owner-operators in the area.']),
  area('geraldton', 'Geraldton (Greenstone)', 'east', 'Greenstone', 'Hwy 11 north', 275, 49.72, -86.95,
    'Truck, trailer and transport repair for Geraldton and the Greenstone mining and forestry area.',
    ['Geraldton is at the heart of the Municipality of Greenstone, with major gold mining activity and forestry operations nearby. That means logging trucks, supply trucks and highway transports all needing reliable service.',
      'We travel to Greenstone for scheduled and emergency work, and we cover Highway 11 roadside between Beardmore and Longlac.']),
  area('longlac', 'Longlac', 'east', 'Greenstone', 'Hwy 11 north', 300, 49.78, -86.54,
    'Logging and heavy truck service for Longlac and the Highway 11 corridor east of Geraldton.',
    ['Longlac has deep forestry roots, with logging trucks and chip trailers running the bush roads all year.',
      'We provide mobile service for logging trucks and trailers in Longlac and roadside response on Highway 11 through the Greenstone area.']),
  area('upsala', 'Upsala', 'west', 'Thunder Bay District', 'Hwy 17 west', 140, 49.05, -90.47,
    'Highway 17 roadside service between Shabaqua Corners and Ignace, including the Upsala area.',
    ['West of Shabaqua Corners, Highway 17 crosses long stretches of forest with few services. Upsala is one of the few stops, and we take breakdown calls all along this corridor.',
      'Call with your kilometre marker and we will give you an honest arrival time based on weather and road conditions.']),
  area('ignace', 'Ignace', 'west', 'Kenora District', 'Hwy 17 west', 250, 49.42, -91.66,
    'Roadside and mobile truck service on Highway 17 around Ignace, plus truck repair for local operators.',
    ['Ignace sits on Highway 17 roughly halfway between Thunder Bay and Kenora. Through traffic, forestry and local construction all depend on the highway staying open.',
      'We cover breakdowns around Ignace and service trucks for operators in the area by appointment.']),
  area('dryden', 'Dryden', 'west', 'Kenora District', 'Hwy 17 west', 350, 49.78, -92.84,
    'Scheduled mobile service and long-distance roadside support for Dryden-area truck fleets.',
    ['Dryden is an important service point on the western end of our area, with mill traffic, forestry and highway transports all running on Highway 17.',
      'For Dryden we focus on scheduled mobile service and longer-range emergency support. Call us to talk through what you need and the best way to get it done.']),
  area('atikokan', 'Atikokan', 'west', 'Rainy River District', 'Hwy 11 west', 200, 48.76, -91.62,
    'Truck, trailer and logging truck repair for Atikokan, and roadside on Highway 11 west of Shabaqua.',
    ['Highway 11 west from Shabaqua to Atikokan is a quiet road with long distances between towns. Atikokan itself has logging, industrial and municipal trucks that benefit from mobile service.',
      'We take roadside calls along Highway 11 and travel to Atikokan for scheduled and emergency truck work.']),
  area('fort-frances', 'Fort Frances', 'west', 'Rainy River District', 'Hwy 11 west', 350, 48.61, -93.40,
    'Long-distance mobile service and roadside support for Fort Frances and the Rainy River border crossing.',
    ['Fort Frances is a border town with steady cross-border freight to International Falls, Minnesota, plus agriculture and forestry in the Rainy River District.',
      'We support Fort Frances-area fleets and owner-operators with scheduled mobile visits and long-range roadside help on Highway 11.']),
]

// Highway corridor pages (roadside SEO). Drawn on the map as routes.
export const CORRIDORS: Area[] = [
  { slug: 'highway-17-trans-canada', name: 'Highway 17 (Trans-Canada)', kind: 'corridor', region: 'Dryden to Marathon', highway: 'Hwy 17', km: 0, lat: 48.38, lon: -89.25,
    blurb: '24/7 truck roadside along the Trans-Canada Highway 17, from the Lake Superior shore at Marathon through Thunder Bay and west to Ignace and Dryden.',
    local: ['Highway 17 is the main east-west freight route through Northern Ontario and one of the most demanding stretches of the Trans-Canada: Lake Superior grades and curves to the east, long forest stretches to the west, and real winter for half the year.',
      'Our emergency line is answered around the clock for breakdowns anywhere along the corridor. Tell us your direction of travel, kilometre marker or nearest town, and we will give you an honest arrival time and roll with the right parts.'],
    route: [[48.72, -86.38], [48.78, -87.10], [48.81, -87.26], [48.95, -87.9], [49.01, -88.27], [48.82, -88.55], [48.47, -88.93], [48.38, -89.25], [48.40, -89.62], [48.60, -89.90], [49.05, -90.47], [49.42, -91.66], [49.78, -92.84]] },
  { slug: 'highway-11', name: 'Highway 11', kind: 'corridor', region: 'Fort Frances to Longlac', highway: 'Hwy 11', km: 0, lat: 48.38, lon: -89.25,
    blurb: '24/7 truck roadside along Highway 11: north from Nipigon through Beardmore, Geraldton and Longlac, and west from Shabaqua to Atikokan and Fort Frances.',
    local: ['Highway 11 shares the road with Highway 17 between Shabaqua Corners and Nipigon, then splits into two long, remote branches: north-east through Greenstone and west through Atikokan to Fort Frances. Services are few and far between on both.',
      'We cover breakdowns along both branches. On remote stretches we will be upfront about travel time and help you decide between a roadside repair and a tow.'],
    route: [[49.78, -86.54], [49.72, -86.95], [49.60, -87.95], [49.01, -88.27], [48.82, -88.55], [48.47, -88.93], [48.38, -89.25], [48.40, -89.62], [48.60, -89.90], [48.76, -91.62], [48.61, -93.40]] },
]

export const ALL_AREAS = [...AREAS, ...CORRIDORS]
export const getArea = (slug: string) => ALL_AREAS.find((a) => a.slug === slug)
export const KIND_LABEL: Record<AreaKind, string> = { home: 'Home base', nearby: 'Thunder Bay area', east: 'East & north', west: 'West', corridor: 'Highway corridor' }
