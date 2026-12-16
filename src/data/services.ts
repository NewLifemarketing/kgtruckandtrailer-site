import type { Faq } from './site'

export type Service = {
  slug: string
  icon: string
  name: string
  short: string
  title: string
  description: string
  h1: string // keyword H1, shown as the small green line above the big header
  lead: string // hero intro on the service page, carries the keyword + Thunder Bay
  intro: string[]
  includes: string[]
  signs: { title: string; text: string }[]
  steps: { title: string; text: string }[]
  faqs: Faq[]
}

// No prices are published.
export const SERVICES: Service[] = [
  {
    slug: '24-7-emergency-roadside',
    icon: 'Siren',
    name: '24/7 Emergency Roadside',
    short: 'Broke down on the highway? A licensed technician rolls to you, day or night.',
    title: '24/7 Truck Roadside Assistance, Thunder Bay',
    description: "24/7 truck roadside assistance in Thunder Bay, on Highways 11 and 17 and on winter roads. Licensed heavy-duty mechanics, mobile service trucks, day or night.",
    h1: '24/7 Truck Roadside Assistance in Thunder Bay',
    lead: "Broke down on Highway 11, 17 or a winter road? Our 24/7 truck roadside assistance sends a licensed technician from Thunder Bay to you, day or night, all year.",
    intro: [
      'A breakdown on the Trans-Canada at two in the morning, in January, forty kilometres from the next town, is not an inconvenience. It is a safety problem and a delivery problem at the same time. That is why our emergency line is answered by a person around the clock, and why our service trucks are stocked to fix the most common highway failures on the spot.',
      'We cover Thunder Bay and the long stretches of Highway 11 and Highway 17 that run through Northwestern Ontario. When you call, we ask where you are, what the truck is doing and what the dash is telling you. Then we give you an honest arrival time, not a guess.',
      'Most roadside calls are fixed right there: air leaks, blown hoses, brake chambers, tires, electrical faults, fuel gelling, sensor and derate problems. If the truck needs a shop, we tell you straight and help arrange the tow.',
    ],
    includes: ['Air line, glad hand and brake chamber repair', 'Coolant, fuel and hydraulic hose replacement', 'Electrical faults, lighting and charging problems', 'Fuel gelling, filters and no-start in extreme cold', 'Engine derate, sensor and code diagnosis with laptop software', 'Trailer brakes, lights, landing gear and air ride', 'Jump starts, batteries and cold-weather starts', 'Help arranging heavy tows when the truck needs the shop'],
    signs: [
      { title: 'Derate or limp mode', text: 'Power cut, check engine or stop engine light, or the truck capped at low speed.' },
      { title: 'Air pressure dropping', text: 'Low air warning, audible leak, brakes dragging or spring brakes setting.' },
      { title: 'Will not start', text: 'Cold soak, gelled fuel, dead batteries or a starter that only clicks.' },
      { title: 'Something let go', text: 'A burst hose, coolant on the ground, a smoking wheel end or a blown tire.' },
    ],
    steps: [
      { title: 'Call dispatch', text: 'A real person answers. Tell us where you are: highway, kilometre marker or nearest town.' },
      { title: 'Triage by phone', text: 'We ask the right questions so the truck arrives with the parts and tools you need.' },
      { title: 'Technician on site', text: 'A licensed technician diagnoses and repairs at the roadside wherever it is safe.' },
      { title: 'Back on the road', text: 'You get a clear invoice and notes on anything that should be looked at soon.' },
    ],
    faqs: [
      { q: 'How fast can you get to me?', a: 'It depends on where you are. Inside Thunder Bay we are usually there fast. On the highway we give you an honest arrival time on the phone based on your kilometre marker, weather and road conditions.' },
      { q: 'What should I do while I wait?', a: 'Get the truck as far off the travelled lane as you safely can, turn on your four-ways, set out your triangles and stay in the cab if the shoulder is narrow. Keep your phone on so the technician can reach you.' },
      { q: 'Do you charge more at night or on holidays?', a: 'After-hours rates apply to emergency calls. We tell you the rate on the phone before we roll, so there are no surprises.' },
      { q: 'Is it really 24 hour truck repair?', a: 'Yes. Nights, weekends, long weekends and holidays. Semi truck roadside assistance is exactly what this line is for, whether you are an owner-operator or a company driver.' },
      { q: 'Do you work for out-of-province carriers?', a: 'Yes. A lot of our commercial truck roadside assistance is for long-haul carriers passing through Northern Ontario. We can bill your fleet or take payment on site.' },
      { q: "Do you offer truck roadside assistance on winter roads?", a: "Yes. 24/7 truck roadside assistance on winter roads and snowy roads is a big part of what we do from Thunder Bay. Call with the road name, kilometre marker or GPS pin, and we will tell you honestly how far we can safely get and how long it will take." },
    ],
  },
  {
    slug: 'heavy-truck-repair',
    icon: 'Truck',
    name: 'Heavy Truck Repair',
    short: 'Full mechanical repair for Class 8 tractors, straight trucks and vocational trucks.',
    title: 'Heavy Truck Repair in Thunder Bay',
    description: "Heavy truck and semi truck repair in Thunder Bay: engine, drivetrain, suspension, brakes and electrical, for trucks on the highway and on winter roads.",
    h1: 'Heavy Truck Repair in Thunder Bay',
    lead: "Heavy truck repair in Thunder Bay for Class 8 tractors, straight trucks and vocational units on highways and winter roads, from a check-engine light to a full drivetrain job.",
    intro: [
      'Your truck is how you get paid. When it is down, every hour counts. Our licensed truck mechanics handle semi truck repair for highway tractors, plus straight trucks, dump trucks, logging trucks and vocational units, from a check-engine light to a full drivetrain job.',
      'We work on every major make, including Freightliner, Peterbilt, Kenworth, Volvo, Mack, International and Western Star, with Cummins, Detroit, PACCAR, Volvo and Mack engines. We use dealer-level diagnostic software, so we find the actual fault instead of throwing parts at it.',
      'Before we start, you get a clear estimate. If we find something else while the truck is in, we call you first. No surprise invoices.',
    ],
    includes: ['Engine diagnostics and repair', 'Clutch, transmission and driveline', 'Differentials, axles and wheel ends', 'Steering, kingpins and front-end work', 'Air ride and spring suspension', 'Cooling systems, radiators and fans', 'Fifth wheels and frame components', 'Pre-trip and post-repair road test'],
    signs: [
      { title: 'Warning lights', text: 'Check engine, stop engine, ABS or a fault code you cannot clear.' },
      { title: 'Noises and vibration', text: 'Grinding, whining driveline, clunking from the front end or a new shake at speed.' },
      { title: 'Losing power or fuel', text: 'Down on power, burning more fuel or more oil than it should.' },
      { title: 'Leaks', text: 'Oil, coolant, fuel or gear lube on the ground or on the frame.' },
    ],
    steps: [
      { title: 'Book or call', text: 'Tell us the unit, the symptom and any codes. We schedule around your loads.' },
      { title: 'Diagnose', text: 'Scan tool, inspection and testing to find the real cause.' },
      { title: 'Approve the estimate', text: 'Parts and labour laid out before any work starts.' },
      { title: 'Repair & road test', text: 'Fixed, tested and documented, then back to work.' },
    ],
    faqs: [
      { q: 'Do you work on all truck makes?', a: 'Yes. Freightliner, Peterbilt, Kenworth, Volvo, Mack, International, Western Star and more, with Cummins, Detroit, PACCAR, Volvo and Mack engines.' },
      { q: 'Can you repair a truck that is still under warranty?', a: 'Many repairs can be done outside the dealer without affecting warranty, but some warranty claims must go through the dealer. Ask us and we will tell you honestly which applies.' },
      { q: 'Do you supply parts?', a: 'Yes. We source OEM and quality aftermarket parts and tell you which we are quoting. You can also supply your own parts for some jobs.' },
      { q: "Can you get my truck ready for the winter roads?", a: "Yes. Before winter road season we check suspension, frames, fifth wheels, lights, block heaters, batteries and fuel systems, and fix what will not survive weeks on ice and snowy roads. Heavy truck repair in Thunder Bay before the haul costs less than a breakdown 300 km north." },
    ],
  },
  {
    slug: 'trailer-repair',
    icon: 'Container',
    name: 'Trailer Repair',
    short: 'Dry vans, reefers, flatbeds, tankers and logging trailers: brakes, lights, axles and structure.',
    title: 'Trailer Repair in Thunder Bay',
    description: "Trailer repair in Thunder Bay: brakes, air, ABS, lights, wiring, axles, suspension and welding for highways and winter roads. Shop, mobile and 24/7 roadside.",
    h1: 'Trailer Repair in Thunder Bay',
    lead: "Trailer repair in Thunder Bay for dry vans, reefers, flatbeds, tankers and logging trailers: brakes, lights, axles and structure for highways and winter roads.",
    intro: [
      'Trailers take a beating in the north. Salt, gravel, frost-heaved roads and logging roads are hard on brakes, wiring, suspension and floors. We keep trailers safe, legal and earning, whether it is one flatbed or a whole yard of vans.',
      'We handle the full trailer: air and brake systems, ABS, lighting and wiring, axles, hubs and bearings, air ride, landing gear, doors, floors and structural welding. We can do the work in our shop, in your yard, or at the side of the road.',
      'Fleet customers can book trailers in batches so repairs line up with their schedule, with a record kept for every unit.',
    ],
    includes: ['Trailer brake repair: shoes, drums, chambers and slack adjusters', 'Air lines, valves, glad hands and leak repair', 'ABS diagnosis and repair', 'Trailer light repair, harnesses and seven-way plugs', 'Hubs, seals, bearings and axle work', 'Air ride and spring suspension', 'Landing gear, kingpins and upper couplers', 'Doors, floors, crossmembers and welding'],
    signs: [
      { title: 'Lights out', text: 'Dead marker or brake lights, flickering lights, a corroded seven-way.' },
      { title: 'ABS light on', text: 'The trailer ABS lamp stays on after start-up.' },
      { title: 'Hot wheel end', text: 'Smoke, smell or a hub far hotter than the rest after a run.' },
      { title: 'Air leaks', text: 'Hissing at the chambers or valves, slow build-up, brakes dragging.' },
    ],
    steps: [
      { title: 'Drop it or call us out', text: 'Bring the trailer in, or we come to your yard or roadside.' },
      { title: 'Inspect', text: 'Brakes, air, lights, wheel ends, suspension and structure checked.' },
      { title: 'Repair', text: 'Approved work done with quality parts and clean wiring.' },
      { title: 'Document', text: 'Work order and findings recorded for your maintenance file.' },
    ],
    faqs: [
      { q: 'Do you repair reefer trailers?', a: 'We repair the trailer itself, including brakes, lights, suspension, doors and structure. Ask us about refrigeration unit work and we will tell you what we can take on.' },
      { q: 'Can you do trailer repairs in my yard?', a: 'Yes. Mobile trailer repair is one of the most common things we do for local fleets. It saves the time of shuttling trailers to a shop.' },
      { q: 'Do you weld?', a: 'Yes. We do structural and repair welding on frames, crossmembers, landing gear mounts, headboards and more.' },
      { q: "Do you repair trailers damaged on winter roads?", a: "Yes. Snowy roads and winter roads are hard on trailers: frozen brakes, broken lights, cracked crossmembers and suspension damage. We do trailer repair in our Thunder Bay shop, at your yard or at the roadside." },
    ],
  },
  {
    slug: 'diesel-engine-repair',
    icon: 'Cog',
    name: 'Diesel Engine Repair',
    short: 'Diagnosis, repair and overhaul for Cummins, Detroit, PACCAR, Volvo, Mack and Cat diesels.',
    title: 'Diesel Mechanic in Thunder Bay | Engine Repair',
    description: "Diesel mechanic in Thunder Bay: diesel engine repair, diagnostics, injectors, turbos, EGR, cooling and cold starts for trucks on highways and winter roads.",
    h1: 'Diesel Mechanic in Thunder Bay',
    lead: "Licensed diesel mechanics in Thunder Bay for diagnosis, repair and overhaul of Cummins, Detroit, PACCAR, Volvo, Mack and Cat engines, including cold starts on winter roads.",
    intro: [
      'The engine is the most expensive part of any truck. Getting the diagnosis right the first time saves you money and downtime. Our licensed diesel technicians use OEM-level software to read live data, run tests and pinpoint the problem.',
      'We repair and service Cummins, Detroit, PACCAR, Volvo, Mack and Cat diesels in highway and vocational trucks. That covers injectors, turbos, EGR valves and coolers, fuel systems, cooling systems, oil leaks, and in-frame work.',
      'Northern winters are hard on diesels. We know cold-start problems, fuel gelling, block heaters and the extra wear that comes with long idling and short trips in deep cold.',
    ],
    includes: ['Computer diagnostics and parameter programming', 'Injectors and high-pressure fuel systems', 'Turbochargers and charge air leaks', 'EGR valve and cooler repair', 'Head gaskets, oil leaks and coolant loss', 'Cold-start, glow plug and block heater problems', 'In-frame and out-of-frame overhauls', 'Oil analysis and engine health checks'],
    signs: [
      { title: 'Hard starting', text: 'Long cranking, white smoke on start-up or no start in the cold.' },
      { title: 'Smoke', text: 'Black, white or blue smoke that was not there before.' },
      { title: 'Losing coolant or oil', text: 'Topping up often, milky oil or overheating.' },
      { title: 'Low power', text: 'Struggling on grades, turbo whistle or boost codes.' },
    ],
    steps: [
      { title: 'Connect & read', text: 'Live data, fault history and freeze-frame records.' },
      { title: 'Test', text: 'Cylinder cutout, boost, fuel pressure and leak-down tests as needed.' },
      { title: 'Plan the repair', text: 'We explain what failed, why, and the options.' },
      { title: 'Repair & verify', text: 'Repair, clear codes and confirm with a road or load test.' },
    ],
    faqs: [
      { q: 'Should I overhaul or replace my engine?', a: 'It depends on hours, the condition of the block and the value of the truck. We give you honest numbers for each option so you can decide.' },
      { q: 'Can you program engine parameters?', a: 'Yes. We can adjust many parameters such as road speed and idle shutdown with the right OEM software for the engine.' },
      { q: 'Why does my diesel struggle in the cold?', a: 'Gelled fuel, weak batteries, glow plug or grid heater faults and a failed block heater are the most common causes. We test each and fix the real cause.' },
      { q: "Can you fix a diesel that won't start on a winter road?", a: "Yes. Gelled fuel, weak batteries, block heater and intake heater faults are the usual causes in deep cold. Our diesel mechanics in Thunder Bay fix them in the shop, or come to you on snowy roads and winter roads with a mobile service truck." },
    ],
  },
  {
    slug: 'mobile-field-service',
    icon: 'MapPinned',
    name: 'Mobile Field Service',
    short: 'Fully equipped service trucks that come to your yard, job site, camp or roadside.',
    title: 'Mobile Truck Repair & Mechanic, Thunder Bay',
    description: "Mobile truck repair in Thunder Bay: a mobile heavy-duty and diesel mechanic at your yard, job site or camp, or out on winter roads, for trucks and trailers.",
    h1: 'Mobile Truck Repair in Thunder Bay',
    lead: "Mobile truck and trailer repair from Thunder Bay. Fully equipped service trucks come to your yard, job site or camp, and out on snowy roads and winter roads.",
    intro: [
      'Towing a broken truck to a shop costs time, a tow bill and a load. Our mobile service trucks bring the tools, parts and diagnostic software to you, so most repairs happen right where the truck is parked.',
      'Need a mobile diesel mechanic at your fleet yard in Thunder Bay, or a mobile heavy duty mechanic for logging, mining or construction trucks? We come to you. Book scheduled service for after hours or weekends so your trucks are ready when the drivers show up.',
      'Mobile service is also how we handle emergency roadside calls on the highway. The same licensed technicians, the same standard of work.',
    ],
    includes: ['Fully equipped service trucks', 'Diagnostic laptops and OEM software', 'Common parts, hoses and filters on board', 'Welding and fabrication on site', 'Yard service for fleets after hours', 'Job site and remote camp visits', 'Scheduled preventive maintenance on site', 'Emergency breakdown response'],
    signs: [
      { title: 'Truck down on site', text: 'A truck that cannot be safely or cheaply moved.' },
      { title: 'Fleet in the yard', text: 'Several units that need service without losing driver time.' },
      { title: 'Remote locations', text: 'Camps, mine roads and winter roads far from town.' },
      { title: 'After-hours work', text: 'Service that has to happen when the trucks are parked.' },
    ],
    steps: [
      { title: 'Book a visit', text: 'Tell us where, what units, and when they are available.' },
      { title: 'We roll out', text: 'Technician arrives with parts and tools for the job.' },
      { title: 'Repair on site', text: 'Work done safely where the truck sits.' },
      { title: 'Report back', text: 'Clear notes and an invoice per unit.' },
    ],
    faqs: [
      { q: 'How far will you travel?', a: 'We cover Thunder Bay and Northwestern Ontario. Travel time and distance are quoted up front, and we can group visits to share travel costs.' },
      { q: 'What can be fixed on site?', a: 'Most hydraulic, electrical, brake, air, hose, filter, sensor and many engine repairs. Jobs that need lifting equipment or a clean room are done in a shop.' },
      { q: 'Can you service my fleet after hours?', a: 'Yes. Evening and weekend yard service is available so your trucks are ready for the next shift.' },
      { q: "Will your mobile mechanic come out on winter roads?", a: "Yes, when it is safe to get there. Mobile truck repair on winter roads and snowy roads is planned with you: tell us where the truck is, what failed and what the road is like, and we will bring the right parts the first time." },
    ],
  },
  {
    slug: 'brakes-air-systems',
    icon: 'Disc3',
    name: 'Brakes & Air Systems',
    short: 'Air brakes, ABS, compressors, dryers and leaks: safety-critical work done right.',
    title: 'Truck & Air Brake Repair in Thunder Bay',
    description: "Truck brake repair in Thunder Bay: air brakes, slack adjusters, chambers, compressors, dryers, valves and ABS for trucks on highways and winter roads.",
    h1: 'Truck Brake Repair in Thunder Bay',
    lead: "Truck and trailer brake repair in Thunder Bay: air brakes, ABS, compressors, dryers and leaks. Safety-critical work for icy highways and winter roads, done right.",
    intro: [
      'Brakes are the system you cannot cut corners on. Out-of-adjustment brakes and air leaks are among the most common reasons trucks get put out of service at roadside inspections, and the stakes on a northern grade in winter are high.',
      'We do complete brake and air work on tractors and trailers: shoes and drums, discs, chambers, slack adjusters, valves, compressors, air dryers, lines and ABS. Every brake job ends with adjustment checks and a full air system test.',
      'Pair brake work with scheduled preventive maintenance and you will catch wear long before an inspector or a hill does.',
    ],
    includes: ['Drum and air disc brake jobs', 'Automatic slack adjuster service', 'Brake chambers and spring brakes', 'Air compressor and governor repair', 'Air dryer service and cartridges', 'Valves, lines and leak-down testing', 'ABS diagnosis and sensor repair', 'Brake adjustment and air system test'],
    signs: [
      { title: 'Slow air build-up', text: 'Takes too long to reach pressure, or the compressor runs constantly.' },
      { title: 'Pulling or grabbing', text: 'Truck pulls to one side or one axle locks early.' },
      { title: 'Audible leaks', text: 'Hissing with the brakes applied or released.' },
      { title: 'Water in the tanks', text: 'Moisture when draining, a sign of a failing air dryer.' },
    ],
    steps: [
      { title: 'Inspect', text: 'Stroke measurement, lining thickness and drum or rotor condition.' },
      { title: 'Leak test', text: 'Build-up, governor and leak-down tests on the whole system.' },
      { title: 'Repair', text: 'Worn and failed parts replaced with quality components.' },
      { title: 'Verify', text: 'Adjustment checked and system re-tested before release.' },
    ],
    faqs: [
      { q: 'How often should air brakes be checked?', a: 'Drivers check brakes daily during the circle check. We recommend a full brake and air system inspection at every preventive maintenance interval, and right away if anything changes.' },
      { q: 'Do automatic slack adjusters need service?', a: 'Yes. They still wear and need lubrication and inspection. A slack that keeps going out of adjustment usually points to another problem we should find.' },
      { q: 'Can you fix ABS lights?', a: 'Yes. We diagnose ABS faults on tractors and trailers, including sensors, tone rings, modulators and wiring.' },
      { q: "Why do air brakes freeze up on winter roads?", a: "Moisture in the air system freezes in lines and valves when the air dryer is worn or not purging. Before you run snowy roads or winter roads, have us service the dryer and check slack adjusters, chambers and lines at our Thunder Bay shop." },
    ],
  },
  {
    slug: 'electrical-diagnostics',
    icon: 'Cpu',
    name: 'Electrical & Diagnostics',
    short: 'Wiring, charging, starting, sensors and modules diagnosed with dealer-level software.',
    title: 'Truck Electrical Repair in Thunder Bay',
    description: "Truck electrical repair in Thunder Bay: wiring, trailer wiring, charging, starting, lights, sensors and ECMs, including salt and cold damage from winter roads.",
    h1: 'Truck Electrical Repair in Thunder Bay',
    lead: "Truck electrical repair in Thunder Bay: wiring, charging, starting, sensors and modules diagnosed with dealer-level software, for trucks that run snowy and winter roads.",
    intro: [
      'Modern trucks run on networks of sensors and computers. A single corroded connector can cause a derate, a no-start or a dashboard full of warnings. Finding it takes the right software and a methodical technician.',
      'We diagnose and repair wiring, charging and starting systems, lighting, sensors, ECMs and body controllers on trucks and trailers, using OEM-level diagnostic tools.',
      'Northern road salt and moisture are hard on electrical systems. We repair harnesses properly, with sealed connectors and protected routing, so the problem does not come back next winter.',
    ],
    includes: ['Computer diagnostics on all major makes', 'Wiring and harness repair', 'Alternator, starter and battery testing', 'Trailer wiring repair, lighting and seven-way circuits', 'Sensor and module diagnosis', 'Parasitic draw and no-start troubleshooting', 'Aftermarket accessory installs', 'Corrosion repair with sealed connectors'],
    signs: [
      { title: 'Intermittent problems', text: 'A fault that comes and goes with bumps, rain or temperature.' },
      { title: 'Dead batteries', text: 'Batteries flat after sitting, or the charging light is on.' },
      { title: 'Dash full of lights', text: 'Multiple warning lamps or gauges acting up together.' },
      { title: 'Lighting problems', text: 'Lights dim, flicker or fail on the truck or trailer.' },
    ],
    steps: [
      { title: 'Scan', text: 'Read all modules and fault history.' },
      { title: 'Trace', text: 'Wiring diagrams, voltage-drop and circuit testing.' },
      { title: 'Repair', text: 'Fix the cause properly with sealed, protected repairs.' },
      { title: 'Confirm', text: 'Codes cleared and the fix verified under real conditions.' },
    ],
    faqs: [
      { q: 'Why do my truck lights keep failing?', a: 'Corrosion in connectors and the seven-way plug, chafed wiring and poor grounds are the usual causes. Replacing bulbs does not fix them. We find and repair the circuit.' },
      { q: 'Can you install accessories?', a: 'Yes. We install lighting, inverters, cameras, beacons and other accessories with proper fusing and routing.' },
      { q: 'What diagnostic software do you use?', a: 'We use dealer-level diagnostic software for the major truck and engine makes, plus multi-brand tools.' },
      { q: "Do winter roads cause truck electrical problems?", a: "Yes. Salt, slush and deep cold corrode connectors, crack harnesses and kill batteries, and trailer lights take a beating on snowy roads and winter roads. We trace and repair those faults in Thunder Bay, in the shop or on the road." },
    ],
  },
  {
    slug: 'emissions-aftertreatment',
    icon: 'Wind',
    name: 'DPF, DEF & Emissions',
    short: 'DPF regens, DEF and SCR faults, EGR problems and derates sorted out properly.',
    title: 'DPF Cleaning & Emissions Repair, Thunder Bay',
    description: "DPF cleaning and emissions repair in Thunder Bay: regens, DEF and SCR faults, NOx sensors, EGR and derates, including frozen DEF on winter roads.",
    h1: 'DPF Cleaning & Emissions Repair in Thunder Bay',
    lead: "DPF cleaning and regens, DEF and SCR faults, EGR problems and derates sorted out properly, right here in Thunder Bay, before they strand you on a winter road.",
    intro: [
      'Aftertreatment problems are one of the most common reasons a modern diesel ends up in derate. Short trips, long idling in winter, cold DEF and failing sensors all play a part, and the truck usually picks the worst moment to quit.',
      'We diagnose and repair the whole system: DPF, DOC, SCR, DEF pumps, heaters and lines, NOx sensors, temperature and pressure sensors, and EGR components. When it makes sense, we run a forced regeneration and confirm the system is working before the truck leaves.',
      'We repair emissions systems to work as designed. We do not delete or tamper with emissions equipment.',
    ],
    includes: ['Forced and parked DPF regenerations', 'DPF cleaning service: DPF and DOC removal, cleaning or replacement', 'DEF pump, heater and line repair', 'NOx, temperature and pressure sensors', 'SCR efficiency diagnosis', 'EGR valve and cooler repair', 'Derate and inducement troubleshooting', 'Advice to reduce future regen problems'],
    signs: [
      { title: 'Derate', text: 'Speed limited or power cut with an emissions light on.' },
      { title: 'Frequent regens', text: 'Regens happening much more often than normal.' },
      { title: 'DEF warnings', text: 'DEF quality, level or heater warnings, especially in the cold.' },
      { title: 'Soot and smoke', text: 'Black soot at the stack or a failed DPF.' },
    ],
    steps: [
      { title: 'Read the system', text: 'Fault codes, soot load, sensor data and regen history.' },
      { title: 'Find the cause', text: 'A plugged DPF is usually a symptom. We find what caused it.' },
      { title: 'Repair', text: 'Fix the cause, then clean, regen or replace as needed.' },
      { title: 'Verify', text: 'Monitor the system to confirm it is working before release.' },
    ],
    faqs: [
      { q: 'Do you delete DPF or EGR systems?', a: 'No. Deleting or tampering with emissions equipment is illegal and we do not do it. We repair the system so it works as designed.' },
      { q: 'Why does my DPF plug up?', a: 'Common causes include excessive idling, short trips, leaking injectors, EGR problems and failed sensors. Cleaning the filter without fixing the cause means it plugs again.' },
      { q: 'Does DEF freeze?', a: 'Yes, DEF freezes around minus 11 degrees Celsius. Trucks have heaters for the tank and lines; when those fail in a northern winter, you get warnings and derates. We test and repair the heaters.' },
      { q: "Why does my truck derate on winter roads?", a: "Frozen or diluted DEF, failed DEF heaters, iced-up sensors and DPFs that cannot finish a regen at low speed on snowy roads are common causes. We find and fix the cause in Thunder Bay or at the roadside, without deleting anything." },
    ],
  },
  {
    slug: 'preventive-maintenance',
    icon: 'ClipboardCheck',
    name: 'Fleet Preventive Maintenance',
    short: 'Scheduled PM for trucks and trailers so breakdowns happen less often.',
    title: 'Fleet & Truck Maintenance in Thunder Bay',
    description: "Fleet maintenance in Thunder Bay: truck PM service, inspections, fluids and service records, plus winter roads prep for fleets and owner-operators.",
    h1: 'Fleet Maintenance in Thunder Bay',
    lead: "Fleet maintenance in Thunder Bay: scheduled PM for trucks and trailers, plus winter road prep, so breakdowns happen less often.",
    intro: [
      'The cheapest breakdown is the one that never happens. A preventive maintenance program catches worn brakes, leaking hoses, tired batteries and loose components in the shop, not at the side of Highway 17 in a snowstorm.',
      'We build PM schedules around your mileage, engine hours and how hard your units work. Each visit includes a full inspection, fluids and filters, greasing, brake and air checks, and a written report. You get a clear record for every unit, which also helps when it is time for annual inspections or resale.',
      'Fleet customers get priority booking and dispatch, consistent technicians who know their units, and service in our shop or in your yard.',
    ],
    includes: ['Oil, filters and fluid service', 'Full chassis lube and greasing', 'Brake and air system inspection', 'Tires, wheel ends and suspension check', 'Lights, batteries and charging check', 'Belts, hoses and cooling system', 'Written report and records per unit', 'Priority booking for fleet accounts'],
    signs: [
      { title: 'Due by kilometres', text: 'Your units hit their scheduled service interval.' },
      { title: 'Before winter', text: 'Batteries, block heaters, coolant and fuel ready for the cold.' },
      { title: 'Before inspection', text: 'A PM visit ahead of an annual safety inspection.' },
      { title: 'New to your fleet', text: 'A baseline inspection on a used unit you just bought.' },
    ],
    steps: [
      { title: 'Set the schedule', text: 'We build intervals for each unit.' },
      { title: 'Service on time', text: 'Shop or yard visits booked around your loads.' },
      { title: 'Report findings', text: 'Anything that needs attention is flagged with priority.' },
      { title: 'Keep records', text: 'Organized service history for every unit.' },
    ],
    faqs: [
      { q: 'How often should a transport truck get PM service?', a: 'It depends on the engine, duty cycle and the manufacturer schedule. Many highway tractors are on oil intervals between 25,000 and 50,000 km. We set the schedule based on your units.' },
      { q: 'Do you work with owner-operators?', a: 'Yes. Owner-operators are a big part of our work. We keep your truck on schedule and help you plan bigger repairs before they become breakdowns.' },
      { q: 'Do you do annual safety inspections?', a: 'Ask us about annual and semi-annual inspections. We can do the PM and repairs needed so your unit is ready for its inspection.' },
      { q: "Do you do winter road prep for fleets?", a: "Yes. Before winter road season and the first snowy roads, our fleet maintenance in Thunder Bay covers batteries, block heaters, fuel and DEF, air dryers, lights, tires and suspension on every unit, and we keep the records." },
    ],
  },
]

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)
