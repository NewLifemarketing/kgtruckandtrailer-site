export type Post = {
  slug: string
  title: string
  seoTitle?: string // shorter title for Google when the headline runs past ~60 characters
  description: string
  date: string
  readMins: number
  category: string
  icon: string
  sections: { h?: string; p: string[]; list?: string[] }[]
  /* Five questions a reader actually asks, matching the house standard the
   * rest of the estate's blog posts meet. Rendered as its own FAQ section and
   * emitted as FAQPage JSON-LD, which is what makes it eligible to show as a
   * rich result. Omit the field and no FAQ section and no FAQPage schema are
   * produced: an empty FAQ heading is worse than none. */
  faqs?: { q: string; a: string }[]
  related: string[] // service slugs
}

export const POSTS: Post[] = [
  {
    slug: 'wabco-abs-blink-codes',
    title: 'WABCO ABS Blink Codes: Reading the Lamp on the Side of Your Trailer',
    seoTitle: 'WABCO ABS Blink Codes: How to Read Them',
    description: 'How to pull WABCO ABS blink codes off the trailer lamp, and why the code list is different depending on which ECU is on that trailer.',
    date: '2026-12-29', readMins: 6, category: 'Diagnostics', icon: 'Gauge',
    related: ['[\'trailer-repair\'', '\'electrical-diagnostics\']'],
    sections: [
      { p: ['WABCO ABS blink codes are how the lamp on the left rear of your trailer tells you what is wrong, not just that something is. You read them with nothing but the ignition switch, which means you can get a fault number at a scale, in a yard, or on the shoulder of Highway 11 before you decide whether this trailer moves tonight.', 'The part nobody mentions is that there is no single WABCO blink code list. The numbers mean different things depending on which ECU is bolted to that trailer, and a code that exists on one product line is simply not used on another.'] },
      { h: 'How to pull WABCO ABS blink codes off the lamp', p: ['The procedure is the same across the WABCO trailer ABS manuals, and it uses ignition power activation. WABCO ABS blink codes are counted, not displayed, so wait for all three repetitions before you write the number down: one miscount sends you after the wrong component. On a constant power vehicle:'], list: ['Turn the ignition switch on for no longer than five seconds. The ABS indicator lamp comes on.', 'Turn the ignition switch off. The lamp goes out.', 'Turn the ignition switch on again. The lamp comes on, then goes out.', 'The code is then blinked three times by the trailer ABS lamp.'] },
      { h: 'WABCO ABS blink codes only show you active faults', p: ['WABCO splits faults into active and stored. An active fault is one happening right now, a broken wire or a sensor that is not reading. A stored fault happened earlier and is not present at the moment. The lamp can only ever show you active faults, and an active fault clears only after the repair is actually done.', 'So a trailer that drops its ABS lamp intermittently and shows nothing when you stand there with the ignition key has not healed. It has a stored fault, and stored faults come out with TOOLBOX software and a laptop, not with the lamp, which is [electrical diagnostics](/services/electrical-diagnostics/) rather than a roadside read. That is the single most common reason a driver reports a light that the shop then cannot find.'] },
      { h: 'The code list depends on which ECU you have', p: ['This is where most searches for a list go wrong. Two current ZF trailer manuals, both WABCO, list different sets of numbers.', 'RSS 1M Trailer ABS, 2S/1M, maintenance manual MM10168, uses:'], list: ['0 no failure', '3 sensor failure c', '4 sensor failure d', '7 external modulator failure', '10 internal modulator failure H1', '11 no speed failure', '14 power supply failure', '15 ECU internal failure', '16 SAE J1708 failure', '17 PLC failure', '18 generic IO failure', '19 load sensing failure', '20 roll stability system failure'] },
      { h: 'What RSSplus adds to that list', p: ['RSSplus Trailer ABS, 2S/2M and 4S/2M, maintenance manual MM0888, carries all of those and five more the 1M list does not have: 5 sensor failure e, 6 sensor failure f, 9 internal modulator failure H2, 12 control pressure failure, and 13 supply pressure failure.', 'Those extra numbers are not an oversight on the smaller system. A 2S/1M trailer has two sensors and one modulator, so there is no sensor e, no sensor f and no second internal modulator to fail. Read a 2S/1M trailer against the RSSplus list and the codes still line up, but read any trailer against a list you found without checking the product line and you are guessing.'] },
      { h: 'Two codes worth knowing before you chase anything', p: ['Code 15, ECU internal failure, also appears on a newly installed ECU that has never been put into service with the TOOLBOX end of line test. A brand new valve assembly throwing 15 is usually not a bad valve assembly. It is one nobody signed off.', 'Code 17 is a PLC failure, and the manual is specific about the inverse: if PLC is not behaving but there is no code 17, the ECU is working and does not need replacing. Check the trailer wiring harness instead. That one line has saved a lot of ECUs that were about to be thrown at a wiring problem.'] },
      { h: 'What each family of codes is actually telling you', p: ['The numbers fall into groups, and the group matters more than the digit when you are deciding what to look at first. Working the group is faster than working the number: a sensor code on a trailer that has just come off a gravel road in Nipigon is a different first check from the same code on a trailer that has been sitting in a yard all week.'], list: ['Sensor codes, 3 through 6, point at one wheel end. The usual causes are a sensor pushed back out of its clamp, a damaged tone ring, or a chafed sensor lead where it runs along the axle, and they are ordinary [trailer repair](/services/trailer-repair/) work. Push the sensor back in against the tone ring before you condemn it.', 'Modulator codes, 7, 9 and 10, separate an external modulator from one built into the valve assembly. External means a separate valve and its wiring are in play. Internal means the fault is inside the assembly itself.', 'Code 11, no speed failure, means the ECU expected a speed signal and did not get one while the trailer was moving. It is often the same wheel end as a sensor code, found a different way.', 'Pressure codes, 12 and 13, only exist on the larger systems and point at the air side, not the electrical side, so they belong with [brakes and air systems](/services/brakes-air-systems/).', 'Code 14, power supply, and code 16, SAE J1708, are almost always the trailer cord, the nose box or a corroded pin rather than anything on the trailer itself. Check the connection before you open the valve. The same corroded pins are behind most cases of [trailer lights not working](/blog/trailer-lights-not-working/).'] },
      { h: 'Before you read WABCO ABS blink codes at all', p: ['Power the trailer up and watch and listen. The ABS light should come on for three seconds and the valves should click while the system tests itself. If the light comes back on during that same ignition cycle, there is a fault. If the valves do not click, stop reading codes and do power and ground checks at the ECU power connector, and make sure every sensor cable is seated properly at the ECU.', 'A system with no power is not a system with a fault code. It is a system that cannot talk to you, and WABCO ABS blink codes are the part of it that talks.'] },
      { h: 'What we do about it', p: ['We diagnose trailer ABS at the shop in Thunder Bay and in the field across Northwestern Ontario, with TOOLBOX software for the stored faults the lamp will never show you. If a trailer is sitting with an ABS light and you need to know whether it rolls, call us. Our emergency line answers 24 hours a day, and the shop is open Monday to Friday, 7 a.m. to 6 p.m.', 'Sources: ZF/WABCO RSS 1M Trailer ABS with Roll Stability Support 2S/1M Maintenance Manual (MM10168) and RSSplus Trailer ABS with Roll Stability Support 2S/2M and 4S/2M Maintenance Manual (MM0888).'] },
    ],
    faqs: [
      { q: 'Can I read WABCO ABS blink codes without a diagnostic tool?', a: 'Yes. Ignition power activation uses nothing but the ignition switch, and the lamp on the left rear of the trailer does the reporting. A tool is only needed for stored faults, which the lamp cannot show.' },
      { q: 'Why does my trailer ABS light come on and then go out?', a: 'At power up the lamp is supposed to come on for about three seconds while the system tests itself and the valves click. If it comes on again later in that same ignition cycle, that is a fault rather than the self test.' },
      { q: 'The light is on but the blink code is 0. What does that mean?', a: 'Code 0 is no failure, so the fault is not active at the moment you are reading it. That points at a stored fault, and a stored fault needs TOOLBOX software to see. It does not mean the trailer is fine.' },
      { q: 'Is it legal to run with the trailer ABS light on?', a: 'An inoperative ABS on a trailer that is required to have it is a defect, and an inspector can put the unit out of service for it. Treat the lamp as something to resolve before the trip, not after it. Our [commercial vehicle safety inspection](/services/preventive-maintenance/) work covers the same ground.' },
      { q: 'Do you come out to the trailer, or does it have to come to you?', a: 'Both. We run [mobile field service](/services/mobile-field-service/) across Northwestern Ontario and [24/7 emergency roadside](/services/24-7-emergency-roadside/) for breakdowns, and the shop in Thunder Bay handles anything that needs a bay.' },
    ],
  },
  {
    slug: 'what-to-do-when-your-truck-breaks-down-on-highway-17',
    title: 'Broke Down on Highway 17? What to Do in the First 15 Minutes',
    description: 'A step-by-step checklist for truck drivers who break down on the Trans-Canada in Northern Ontario: safety, what to tell the mechanic, and how to get moving faster.',
    date: '2026-12-08', readMins: 6, category: 'Roadside', icon: 'Siren',
    related: ['24-7-emergency-roadside', 'mobile-field-service'],
    sections: [
      { p: ['Highway 17 between Marathon and Dryden has long stretches with no cell service, no shoulder worth the name and no town for an hour. Breaking down there is stressful. Doing the right things in the first fifteen minutes keeps you safe and gets a technician to you with the right parts the first time.'] },
      { h: '1. Get off the travelled lane', p: ['If the truck will still move, get it as far off the lane as you safely can. A wide shoulder, a pullout, a chain-up area or a side road is worth a few extra kilometres at reduced speed if the truck can handle it. Do not stop on a curve or just over a hill crest if you have a choice.'] },
      { h: '2. Make yourself visible', p: ['Four-ways on, then set out your warning triangles: the first close behind the truck, the others farther back to give approaching traffic time to react. At night and in snow, wear your high-visibility vest every time you step out. If the shoulder is narrow and traffic is heavy, stay in the cab with your seatbelt on.'] },
      { h: '3. Find your location precisely', p: ['The single most useful thing you can tell a roadside technician is exactly where you are. Note:'], list: ['Highway number and direction of travel', 'The nearest kilometre marker or green distance sign', 'The last town or landmark you passed', 'GPS coordinates from your phone or ELD, if you have them'] },
      { h: '4. Gather the details the mechanic needs', p: ['Before you call, take thirty seconds to collect what the technician will ask for. It lets them bring the right parts instead of making two trips.'], list: ['Truck make, model, year and engine', 'Any warning lights and fault codes on the dash', 'What happened: noise, smell, smoke, loss of power, air pressure dropping', 'Trailer type and whether the problem is the truck or the trailer', 'Photos of anything leaking, broken or burnt'] },
      { h: '5. Call dispatch, then your company', p: ['Call a 24/7 roadside service that actually covers your stretch of highway, and then let your dispatcher know. Ask for an honest arrival time. In Northern Ontario, distance and weather matter, and a realistic answer helps you plan.'] },
      { h: '6. Stay warm and stay with the truck', p: ['In winter, keep the cab warm if the engine can run safely, and keep an emergency kit with food, water, warm clothes and a blanket. Unless you are in danger, stay with the truck so the technician can find you.'] },
      { h: 'Our number for Northwestern Ontario', p: ['We answer our emergency line 24 hours a day for breakdowns on Highway 11 and 17 across Northwestern Ontario. Save the number in your phone before you need it.'] },
    ],
  },
  {
    slug: 'winterizing-your-diesel-truck-for-northern-ontario',
    title: 'Winterizing a Diesel Truck for a Northern Ontario Winter',
    description: 'Batteries, block heaters, fuel additives, DEF and air dryers: how to get a diesel truck ready for minus 40 in Thunder Bay and on the northern highways.',
    date: '2026-11-24', readMins: 7, category: 'Maintenance', icon: 'Snowflake',
    related: ['preventive-maintenance', 'diesel-engine-repair'],
    sections: [
      { p: ['Thunder Bay winters regularly hit minus 30 and colder, and the highways north and west see even colder nights. Diesels do not like the cold. A pre-winter service is the cheapest insurance against a no-start at 5 a.m. or a gelled truck on the side of Highway 11.'] },
      { h: 'Batteries and charging', p: ['Cold cuts battery capacity sharply at the same time a cold engine needs more cranking power. Load-test every battery, clean and protect the terminals and cables, and check the alternator output. Replace weak batteries as a set.'] },
      { h: 'Block heater and cold-start aids', p: ['Test the block heater element and cord before the first cold snap. A failed heater is one of the most common causes of winter no-starts. Check grid heaters or glow plugs, and any fuel-fired coolant heater, too.'] },
      { h: 'Fuel: gelling and water', p: ['Diesel fuel gels as wax crystals form in the cold and plug the filters. Use properly blended winter fuel, carry an anti-gel additive suitable for your engine, and change fuel filters before winter. Drain water separators often: water freezes and causes as much trouble as wax.'] },
      { h: 'DEF and aftertreatment', p: ['DEF freezes around minus 11. The tank and lines have heaters for that reason. When a heater fails, you get warnings and eventually a derate. A pre-winter check of the DEF heaters and a look at your aftertreatment data can save a roadside call.'] },
      { h: 'Air system and air dryer', p: ['Moisture in the air system freezes in valves and lines and causes brakes to stick or not release. Service the air dryer, replace the cartridge if it is due and drain the tanks daily.'] },
      { h: 'Coolant, belts and hoses', p: ['Test the coolant for freeze protection and additive levels. Cold makes rubber brittle, so replace cracked belts and hoses now instead of at the side of the road.'] },
      { h: 'The driver kit', p: ['Every truck heading out on northern highways in winter should carry:'], list: ['Warm clothing, boots, gloves and a blanket or sleeping bag', 'Water and food for at least a day', 'A shovel, traction aid and ice scraper', 'Spare fuel filters and anti-gel additive', 'A charged power bank and a flashlight', 'Warning triangles and a high-visibility vest'] },
      { h: 'Book a winter PM', p: ['A full pre-winter preventive maintenance visit covers all of this in one stop. Book it in October or early November, before the first deep cold.'] },
    ],
  },
  {
    slug: 'why-is-my-truck-in-derate',
    title: 'Why Is My Truck in Derate? The Most Common Causes and Fixes',
    description: 'Engine derate explained: DPF, DEF, SCR, NOx sensors, EGR and coolant faults that limit power on modern diesel trucks, and what a technician checks first.',
    date: '2026-11-12', readMins: 6, category: 'Diagnostics', icon: 'Gauge',
    related: ['emissions-aftertreatment', 'electrical-diagnostics'],
    sections: [
      { p: ['Derate is the engine computer protecting the engine or enforcing emissions rules by cutting power or road speed. It is frustrating, but it is a message. Understanding the common causes helps you describe the problem and helps your technician fix it faster.'] },
      { h: 'Aftertreatment is the usual suspect', p: ['On most modern diesels the majority of derates trace back to the aftertreatment system. Common causes include:'], list: ['A DPF with high soot load that has not been able to regenerate', 'DEF quality, level or dosing faults', 'Frozen or failed DEF heaters in winter', 'Failed NOx sensors giving bad readings', 'Low SCR efficiency from a damaged catalyst or a dosing problem'] },
      { h: 'EGR and air system faults', p: ['A sticking EGR valve, a cracked EGR cooler, a turbo problem or a charge air leak changes the way the engine breathes. That raises soot, affects emissions and can trigger a derate.'] },
      { h: 'Engine protection', p: ['High coolant temperature, low coolant level, low oil pressure and high intake temperature all trigger protective derates. These need attention right away: keep driving and you risk serious engine damage.'] },
      { h: 'Why clearing codes does not fix it', p: ['Clearing codes or running a regen without finding the cause usually buys you a few hours. A plugged DPF, for example, is usually a symptom of leaking injectors, EGR trouble or excessive idling. The fix is finding why it plugged.'] },
      { h: 'What we check first', p: ['We connect with OEM-level software, read active and historic codes, look at soot load and regen history, check sensor data against known-good values and run the tests the manufacturer specifies. Then we explain what failed and why.'] },
      { h: 'What we do not do', p: ['We repair emissions systems so they work as designed. We do not delete or tamper with emissions equipment.'] },
    ],
  },
  {
    slug: 'air-brake-inspection-checklist',
    title: 'Air Brake Checklist: What Drivers and Owners Should Check',
    description: 'A practical air brake checklist for truck drivers and owner-operators: pushrod stroke, leaks, air build-up, linings and the warning signs that need a mechanic.',
    date: '2026-10-28', readMins: 5, category: 'Safety', icon: 'Disc3',
    related: ['brakes-air-systems', 'preventive-maintenance'],
    sections: [
      { p: ['Brake problems are one of the leading reasons commercial vehicles are put out of service at roadside inspections. Most of those problems can be spotted early with a few regular checks. Here is what to look at, and when to call a technician.'] },
      { h: 'Air build-up time', p: ['From a low pressure, the system should build up air within the time your truck manufacturer specifies. A slow build-up points to a tired compressor, a leaking governor or leaks in the system.'] },
      { h: 'Leak-down', p: ['With the engine off and brakes released, and then with the brakes applied, watch the gauges for the time specified in your driver manual. Excessive leak-down means a leak that needs finding.'] },
      { h: 'Low-air warning and spring brakes', p: ['Pump the pressure down and confirm the low-air warning comes on at the right pressure and that the spring brakes apply as they should.'] },
      { h: 'Pushrod stroke', p: ['Brake stroke beyond the limit for the chamber size is a top out-of-service item. Automatic slack adjusters should keep it in range: a slack that keeps going out of adjustment means something else is wrong and needs a mechanic.'] },
      { h: 'What to look for during the circle check', p: [''], list: ['Air leaks you can hear at chambers, valves and lines', 'Chafed, kinked or damaged air lines', 'Cracked drums and thin or contaminated linings', 'Loose or missing brake components', 'Water or oil when draining the air tanks'] },
      { h: 'When to call us', p: ['If you find anything on this list, or the truck pulls, grabs or takes longer to stop, get it checked before your next trip. We do complete brake and air system work on trucks and trailers, in the shop or on the road.'] },
    ],
  },
  {
    slug: 'mobile-mechanic-vs-shop-repair',
    title: 'Mobile Mechanic or Shop Repair? How to Decide for Trucks and Trailers',
    seoTitle: 'Mobile Mechanic or Shop Repair? How to Decide',
    description: 'When does it make sense to have a mobile heavy-duty mechanic come to you, and when is the shop better? A guide for fleets and owner-operators.',
    date: '2026-10-14', readMins: 5, category: 'Fleet Tips', icon: 'MapPinned',
    related: ['mobile-field-service', 'diesel-engine-repair'],
    sections: [
      { p: ['In Northwestern Ontario, the closest shop might be hundreds of kilometres from where your truck breaks down. Mobile service changes the math. Here is how we help customers decide between a field repair and a shop visit.'] },
      { h: 'When mobile service makes sense', p: [''], list: ['The truck cannot be moved easily or cheaply, like a loaded logging truck on a bush road or a truck on a winter road', 'The repair is mostly hoses, air lines, electrical, brakes, filters or sensors', 'You have several units in one yard that need service at once', 'The work needs to happen after hours so trucks are ready for the next shift', 'It is a breakdown on the highway and the truck needs to get moving'] },
      { h: 'When the shop is better', p: [''], list: ['Major engine, transmission or differential work that needs lifting equipment', 'Jobs that need a clean, controlled space', 'Extended diagnostic work on intermittent problems', 'Large welding and fabrication projects'] },
      { h: 'The hidden cost of hauling', p: ['Towing a truck to a shop means a tow bill, a load sitting still, and the truck off the road for both trips. For many repairs, the travel time of a mobile technician is far cheaper than moving the truck.'] },
      { h: 'Combine the two', p: ['Many of our customers use both: mobile service for day-to-day repairs and preventive maintenance, and the shop for the big jobs. Call us with the truck, the problem and the location, and we will tell you honestly which makes more sense.'] },
    ],
  },
  {
    slug: 'preventive-maintenance-schedule-for-fleets',
    title: 'Building a Preventive Maintenance Schedule That Actually Prevents Breakdowns',
    seoTitle: 'Fleet Preventive Maintenance Schedule Guide',
    description: 'How trucking fleets and owner-operators in Northern Ontario can build a PM schedule around mileage, engine hours and harsh conditions, and keep records that pay off.',
    date: '2026-09-30', readMins: 6, category: 'Fleet Tips', icon: 'ClipboardCheck',
    related: ['preventive-maintenance', 'heavy-truck-repair'],
    sections: [
      { p: ['Every fleet manager knows preventive maintenance saves money. The hard part is a schedule that fits real-world use and actually gets followed. Here is the approach we use with local fleets and owner-operators.'] },
      { h: 'Start with the manufacturer, then adjust', p: ['The engine and truck manufacturer schedules are the baseline. Northern Ontario conditions often call for shorter intervals: severe cold, long idle times, gravel and logging roads, and salt all count as severe service.'] },
      { h: 'Use the right measure', p: ['Highway tractors are usually scheduled by kilometres. Vocational trucks that idle a lot or work off-road are better scheduled by engine hours. Many fleets track both and service at whichever comes first.'] },
      { h: 'What every PM should include', p: [''], list: ['Oil and filter service, plus fuel and air filters on schedule', 'Chassis lube and greasing', 'Brake and air system inspection with stroke measurement', 'Tires, wheel ends and suspension', 'Lights, batteries, charging and wiring', 'Belts, hoses and cooling system', 'Fluid levels and leaks', 'A written report of everything found'] },
      { h: 'Seasonal add-ons', p: ['Add a winter-prep check in the fall (batteries, block heaters, fuel, DEF heaters, air dryer) and a spring check after the salt season (wiring, brakes, undercarriage corrosion).'] },
      { h: 'Records pay for themselves', p: ['A clear service history for every unit helps you spot repeat problems, plan bigger repairs before they become breakdowns, prepare for inspections and get a better price when you sell.'] },
      { h: 'Let us run it for you', p: ['Our fleet customers get scheduled PM in our shop or their yard, priority booking and organized records for every unit. Call us to set up a schedule.'] },
    ],
  },
  {
    slug: 'trailer-lights-not-working',
    title: 'Trailer Lights Not Working? The Usual Causes and How We Fix Them for Good',
    seoTitle: 'Trailer Lights Not Working? Causes and Fixes',
    description: 'Corrosion, seven-way plugs, grounds and chafed harnesses: why semi trailer lights fail in Northern Ontario and how to fix the circuit instead of just the bulb.',
    date: '2026-09-02', readMins: 4, category: 'Trailers', icon: 'Lightbulb',
    related: ['trailer-repair', 'electrical-diagnostics'],
    sections: [
      { p: ['Lighting defects are one of the most common reasons trailers get written up at inspections. In the north, road salt and moisture make it worse. Replacing a bulb or a lamp often fixes the symptom for a week. Here is what is usually going on.'] },
      { h: 'The seven-way plug and pigtail', p: ['The connection between truck and trailer takes constant abuse. Corroded pins, a worn pigtail and a loose plug cause flickering and dead circuits. Clean, protect or replace them, and use dielectric grease.'] },
      { h: 'Grounds', p: ['A bad ground causes strange behaviour: dim lights, lights that change when brakes are applied, or lights that work only some of the time. A good ground path is the first thing we test.'] },
      { h: 'Chafed and corroded harnesses', p: ['Harnesses that rub against the frame wear through. Moisture then wicks into the wire and corrodes it from the inside, sometimes far from the visible damage. Proper repair means replacing damaged sections with sealed connectors and routing them so they do not chafe again.'] },
      { h: 'Switching to LED', p: ['LED lamps last longer and draw less power, but they still need a healthy circuit. Upgrading without fixing the wiring just moves the problem.'] },
      { h: 'Get it fixed properly', p: ['We trace trailer lighting faults to the cause and repair them with sealed, protected wiring. Bring the trailer in or book a yard visit for several trailers at once.'] },
    ],
  },
  {
    slug: 'diesel-fuel-gelling-prevention',
    title: 'Diesel Fuel Gelling: How to Prevent It and What to Do If It Happens',
    seoTitle: 'Diesel Fuel Gelling: Prevention and What to Do',
    description: 'What causes diesel to gel in Northern Ontario winters, how to prevent it with the right fuel and additives, and what to do if your truck gels on the road.',
    date: '2026-08-19', readMins: 4, category: 'Winter Driving', icon: 'Snowflake',
    related: ['24-7-emergency-roadside', 'diesel-engine-repair'],
    sections: [
      { p: ['Diesel fuel contains paraffin wax. When it gets cold enough, the wax forms crystals that plug fuel filters and starve the engine. In Thunder Bay and on the northern highways, that temperature arrives every winter.'] },
      { h: 'How to prevent it', p: [''], list: ['Fuel up with winter-blend diesel from busy stations as the season changes', 'Use an anti-gel additive suited to your engine, added before the cold, not after', 'Change fuel filters before winter and carry spares', 'Drain the water separator regularly', 'Plug in the block heater and keep fuel tanks topped up to reduce condensation'] },
      { h: 'Signs your fuel is gelling', p: ['Hard starting, loss of power, stalling after start-up and a cloudy look to the fuel in the filter bowl are all signs that wax is forming.'] },
      { h: 'If your truck gels on the road', p: ['Get the truck safely off the road, keep warm, and call for help. Fixing a gelled truck usually means warming the fuel system, treating the fuel with an emergency additive made for gelled fuel, and replacing the plugged filters. Do not keep cranking: you will drain the batteries.'] },
      { h: 'We handle cold-weather no-starts', p: ['Our 24/7 roadside service deals with gelled fuel, dead batteries and cold-weather no-starts all winter long. Call us any time.'] },
    ],
  },
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
