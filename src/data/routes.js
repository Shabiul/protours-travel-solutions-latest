/* ============================================================
   FLIGHT ROUTES from Bengaluru — one page each at /flights/<slug>.
   Distances and flight times are worked out from the airports' coordinates, so
   they are consistent and never invented. Airlines are listed only where the
   route is well established, and every page says schedules change by season.
   To add a route: add a line below; the page, sitemap, llms files and links appear on the next build.
   ============================================================ */

export const ORIGIN = { code: 'BLR', city: 'Bengaluru', airport: 'Kempegowda International Airport', geo: [13.1979, 77.7063] }
const IST = 5.5

/* group, code, city, country, [lat, lon], UTC offset, currency, nonstop ('yes' = a nonstop service is well established, 'varies' = depends on the day or season),
   airlines (commonly), visa (name in src/data/visas.js, for international), package id on this website, a line that is specific to the place */
const R = (group, code, city, country, geo, tz, currency, nonstop, airlines, visa, pkg, blurb, airport) => ({
  slug: `bengaluru-to-${city.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`,
  group, code, city, country, geo, tz, currency, nonstop, airlines, visa, pkg, blurb, airport,
  domestic: country === 'India',
})

export const ROUTE_GROUPS = ['Within India', 'Gulf & Middle East', 'Umrah & Hajj', 'South & Southeast Asia', 'Europe']

export const ROUTES_FROM_BLR = [
  /* ---- within India ---- */
  R('Within India', 'DEL', 'Delhi', 'India', [28.5562, 77.1], 5.5, 'INR', 'yes', ['IndiGo', 'Air India', 'Akasa Air'], null, 'goldentriangle', 'Delhi is the national capital and a major connecting point for the north: onward flights to Amritsar, Varanasi and Leh leave from here, and the Golden Triangle (Agra and Jaipur) starts here.', 'Indira Gandhi International Airport'),
  R('Within India', 'BOM', 'Mumbai', 'India', [19.0896, 72.8656], 5.5, 'INR', 'yes', ['IndiGo', 'Air India', 'Akasa Air'], null, null, 'Mumbai is India’s financial capital and a common connecting point for flights to the Gulf, Africa and Europe.', 'Chhatrapati Shivaji Maharaj International Airport'),
  R('Within India', 'HYD', 'Hyderabad', 'India', [17.2403, 78.4294], 5.5, 'INR', 'yes', ['IndiGo', 'Air India', 'Akasa Air'], null, null, 'Hyderabad, the Telangana capital and a major technology hub, is linked to Bengaluru by frequent short flights.', 'Rajiv Gandhi International Airport'),
  R('Within India', 'MAA', 'Chennai', 'India', [12.9941, 80.1709], 5.5, 'INR', 'yes', ['IndiGo', 'Air India'], null, null, 'Chennai is a short hop east, popular for business trips and for connections to Southeast Asia.', 'Chennai International Airport'),
  R('Within India', 'CCU', 'Kolkata', 'India', [22.6547, 88.4467], 5.5, 'INR', 'yes', ['IndiGo', 'Air India'], null, null, 'Kolkata is the gateway to eastern India and, by onward flight or train, to Darjeeling and the north-east.', 'Netaji Subhas Chandra Bose International Airport'),
  R('Within India', 'COK', 'Kochi', 'India', [10.152, 76.4019], 5.5, 'INR', 'yes', ['IndiGo', 'Air India Express'], null, 'kerala', 'Kochi is the usual entry point for Kerala holidays: Munnar, Thekkady and the Alleppey backwaters are all within a few hours’ drive.', 'Cochin International Airport'),
  R('Within India', 'GOI', 'Goa', 'India', [15.3808, 73.8314], 5.5, 'INR', 'yes', ['IndiGo', 'Air India'], null, 'goa', 'Goa has two airports: Dabolim (GOI) in the south and Manohar International at Mopa (GOX) in the north. Pick the one nearer your hotel; ask us if you are unsure.', 'Dabolim Airport'),
  R('Within India', 'PNQ', 'Pune', 'India', [18.5821, 73.9197], 5.5, 'INR', 'yes', ['IndiGo', 'Akasa Air'], null, null, 'Pune is a major education, technology and manufacturing city, and the gateway to Maharashtra’s hill stations.', 'Pune International Airport'),
  R('Within India', 'AMD', 'Ahmedabad', 'India', [23.0772, 72.6347], 5.5, 'INR', 'yes', ['IndiGo', 'Air India', 'Akasa Air'], null, null, 'Ahmedabad is the gateway to Gujarat: the Rann of Kutch, Gir National Park and the state capital Gandhinagar.', 'Sardar Vallabhbhai Patel International Airport'),
  R('Within India', 'JAI', 'Jaipur', 'India', [26.8242, 75.8122], 5.5, 'INR', 'yes', ['IndiGo'], null, 'goldentriangle', 'Jaipur, the Pink City, starts or ends many Rajasthan and Golden Triangle trips: Amber Fort, City Palace and Hawa Mahal.', 'Jaipur International Airport'),
  R('Within India', 'SXR', 'Srinagar', 'India', [33.9871, 74.7742], 5.5, 'INR', 'varies', ['IndiGo', 'Air India'], null, 'kashmir', 'Srinagar is the arrival point for every Kashmir holiday: Dal Lake, Gulmarg, Sonmarg and Pahalgam all start from here.', 'Sheikh ul-Alam International Airport'),

  /* ---- Gulf & Middle East ---- */
  R('Gulf & Middle East', 'DXB', 'Dubai', 'United Arab Emirates', [25.2532, 55.3657], 4, 'AED', 'yes', ['Emirates', 'IndiGo', 'Air India Express'], 'United Arab Emirates', 'dubai', 'Dubai is a Gulf hop of around four hours, popular for holidays, shopping, business trips and onward connections. Dubai International (DXB) is the main airport.', 'Dubai International Airport'),
  R('Gulf & Middle East', 'SHJ', 'Sharjah', 'United Arab Emirates', [25.3286, 55.5172], 4, 'AED', 'yes', ['Air Arabia', 'IndiGo', 'Air India Express'], 'United Arab Emirates', 'dubai', 'Sharjah is the emirate next to Dubai; the drive between the two usually takes under an hour, depending on traffic.', 'Sharjah International Airport'),
  R('Gulf & Middle East', 'AUH', 'Abu Dhabi', 'United Arab Emirates', [24.433, 54.6511], 4, 'AED', 'yes', ['Etihad Airways', 'IndiGo', 'Air India Express'], 'United Arab Emirates', 'dubai', 'Abu Dhabi, the UAE capital, is about an hour and a half by road from Dubai, with the Sheikh Zayed Grand Mosque and Yas Island.', 'Zayed International Airport'),
  R('Gulf & Middle East', 'DOH', 'Doha', 'Qatar', [25.2731, 51.6081], 3, 'QAR', 'yes', ['Qatar Airways', 'IndiGo'], 'Qatar', null, 'Doha, Qatar’s capital, is a major hub for onward flights to Europe, Africa and the Americas.', 'Hamad International Airport'),
  R('Gulf & Middle East', 'MCT', 'Muscat', 'Oman', [23.5933, 58.2844], 4, 'OMR', 'varies', null, 'Oman', null, 'Muscat, the capital of Oman, is a quieter Gulf destination known for mountains, forts and beaches.', 'Muscat International Airport'),

  /* ---- Umrah & Hajj ---- */
  R('Umrah & Hajj', 'JED', 'Jeddah', 'Saudi Arabia', [21.6796, 39.1565], 3, 'SAR', 'varies', null, 'Saudi Arabia', 'umrah-pkg', 'Jeddah is the gateway for Umrah: most pilgrims fly in here and travel on to Makkah, roughly one to one and a half hours by road.', 'King Abdulaziz International Airport'),
  R('Umrah & Hajj', 'MED', 'Madinah', 'Saudi Arabia', [24.5534, 39.7051], 3, 'SAR', 'varies', null, 'Saudi Arabia', 'umrah-pkg', 'Madinah has its own airport, close to the city of the Prophet’s Mosque. Many Umrah itineraries fly into Jeddah and home from Madinah, or the reverse.', 'Prince Mohammad Bin Abdulaziz International Airport'),

  /* ---- South & Southeast Asia ---- */
  R('South & Southeast Asia', 'SIN', 'Singapore', 'Singapore', [1.3644, 103.9915], 8, 'SGD', 'yes', ['Singapore Airlines', 'Scoot', 'IndiGo', 'Air India'], 'Singapore', 'singapore', 'Singapore is a compact city-state: Marina Bay, Gardens by the Bay, Sentosa and Universal Studios.', 'Changi Airport'),
  R('South & Southeast Asia', 'BKK', 'Bangkok', 'Thailand', [13.69, 100.7501], 7, 'THB', 'yes', null, 'Thailand', 'thailand', 'Bangkok is the main gateway to Thailand; Suvarnabhumi (BKK) handles most international flights.', 'Suvarnabhumi Airport'),
  R('South & Southeast Asia', 'HKT', 'Phuket', 'Thailand', [8.1132, 98.3169], 7, 'THB', 'varies', null, 'Thailand', 'thailand', 'Phuket is Thailand’s largest island; Phi Phi, Krabi and Phang Nga Bay are within a day’s boat or road trip.', 'Phuket International Airport'),
  R('South & Southeast Asia', 'KUL', 'Kuala Lumpur', 'Malaysia', [2.7456, 101.7099], 8, 'MYR', 'yes', ['Malaysia Airlines', 'AirAsia'], 'Malaysia', null, 'Kuala Lumpur is Malaysia’s capital, with the Petronas Towers and Batu Caves, and an easy base for Langkawi and Penang.', 'Kuala Lumpur International Airport'),
  R('South & Southeast Asia', 'DPS', 'Bali', 'Indonesia', [-8.7482, 115.1675], 8, 'IDR', 'varies', null, 'Indonesia (Bali)', 'bali', 'Bali’s airport is Ngurah Rai in Denpasar (DPS). Ubud, Kuta, Seminyak and the Nusa Penida ferries are all a drive or short boat ride away.', 'Ngurah Rai International Airport'),
  R('South & Southeast Asia', 'MLE', 'Malé', 'Maldives', [4.1918, 73.5291], 5, 'MVR', 'varies', null, 'Maldives', 'maldives', 'Malé is the entry point for every Maldives resort; most resorts are reached from there by speedboat or seaplane.', 'Velana International Airport'),
  R('South & Southeast Asia', 'CMB', 'Colombo', 'Sri Lanka', [7.1808, 79.8841], 5.5, 'LKR', 'yes', ['SriLankan Airlines', 'IndiGo'], 'Sri Lanka', null, 'Colombo, Sri Lanka’s commercial capital, is close enough to Bengaluru for a long weekend.', 'Bandaranaike International Airport'),

  /* ---- Europe ---- */
  R('Europe', 'LHR', 'London', 'United Kingdom', [51.47, -0.4543], 0, 'GBP', 'yes', ['Air India', 'British Airways'], 'United Kingdom', null, 'London Heathrow is the UK’s main international airport and a common connecting point onward to North America.', 'Heathrow Airport'),
]

export const routeBySlug = (slug) => ROUTES_FROM_BLR.find((r) => r.slug === slug)
export const routeForPackage = (id) => ROUTES_FROM_BLR.find((r) => r.pkg === id)
export const routePath = (r) => `/flights/${r.slug}`

/* ---------- facts worked out from the coordinates ---------- */

const rad = (d) => (d * Math.PI) / 180
/** Great-circle distance in km, rounded to the nearest 10. */
export function distanceKm(r) {
  const [a, b] = [ORIGIN.geo, r.geo]
  const h = Math.sin(rad(b[0] - a[0]) / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(rad(b[1] - a[1]) / 2) ** 2
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(h))) / 10) * 10
}
/** Typical nonstop gate-to-gate time: cruise at about 780 km/h plus 30 minutes for climb, descent and taxiing. Rounded to 5 minutes. */
export function flightMinutes(r) {
  return Math.round(((distanceKm(r) / 780 + 0.5) * 60) / 5) * 5
}
export const timeText = (m) => (m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`)

/** "A, B and C" */
export const andList = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items[0] || '')

/** The country as it reads in a sentence: "the United Arab Emirates", "Bali". */
export const countryLabel = (r) => (r.country === 'Indonesia' ? 'Bali' : ['United Arab Emirates', 'United Kingdom', 'Maldives'].includes(r.country) ? `the ${r.country}` : r.country)

export function timeDifference(r) {
  const d = r.tz - IST
  if (d === 0) return 'Same time as India'
  const m = Math.abs(d) * 60
  const hrs = Math.floor(m / 60)
  const t = [hrs ? `${hrs} hour${hrs === 1 ? '' : 's'}` : '', m % 60 ? `${m % 60} minutes` : ''].filter(Boolean).join(' ')
  if (r.code === 'LHR') return '5 hours 30 minutes behind India in winter (4 hours 30 minutes in summer)'
  return `${t} ${d > 0 ? 'ahead of' : 'behind'} India`
}

/* ---------- visa line (from the visa reference the owner keeps in the CRM) ---------- */

const VISA_LABEL = { free: 'Visa free', arrival: 'Visa on arrival', evisa: 'e-Visa', embassy: 'Embassy / VFS visa' }
export function visaFor(r, visas = []) {
  if (r.domestic || !r.visa) return null
  const v = visas.find((x) => x.c === r.visa)
  return v ? { label: VISA_LABEL[v.t] || v.t, time: v.time, stay: v.stay, note: v.note } : null
}

/* ---------- questions and answers (shown on the page and published as FAQPage data) ---------- */

export function routeFaqs(r, { visas = [], packageName } = {}) {
  const mins = flightMinutes(r), km = distanceKm(r)
  const faqs = [{
    q: `How long is the flight from Bengaluru to ${r.city}?`,
    a: `About ${timeText(mins)} for a nonstop flight, covering roughly ${km.toLocaleString('en-IN')} km.${r.nonstop === 'varies' ? ' Nonstop service does not run every day or season; one-stop itineraries are common and take longer.' : ''} Your exact timings are shown in the live search for your date.`,
  }]
  if (r.airlines?.length) {
    faqs.push({ q: `Which airlines fly from Bengaluru to ${r.city}?`, a: `Airlines that commonly operate this route include ${andList(r.airlines)}. Schedules change with the season, so the live search shows what is flying on your date.` })
  }
  if (r.domestic) {
    faqs.push({ q: `What ID do I need to fly from Bengaluru to ${r.city}?`, a: 'A valid government photo ID for every adult (Aadhaar, passport, driving licence or voter ID). Infants need a document that shows their date of birth. The name on the ticket must match the ID.' })
  } else {
    const v = visaFor(r, visas)
    faqs.push({
      q: `Do Indian passport holders need a visa for ${countryLabel(r)}?`,
      a: v
        ? `${v.label}. Processing: ${v.time}. Permitted stay: ${v.stay}. ${v.note} Rules change often, so we confirm the current requirement for your passport before you book.`
        : `Entry rules for Indian passport holders change often. Our visa desk confirms the current requirement before you book.`,
    })
    faqs.push({ q: `What should I check before booking a flight to ${r.city}?`, a: 'Your passport should be valid for at least six months from the travel date, with blank pages. Check the visa requirement, the baggage allowance on your fare, and any return-ticket requirement for entry. The review page shows baggage and cancellation rules before you pay.' })
  }
  faqs.push({ q: `Can I book Bengaluru to ${r.city} flights at your office?`, a: 'Yes. Visit us at A.M. Plaza, Hospital Road, Shivaji Nagar, Bengaluru (Monday to Saturday, 10 AM to 8 PM), or call or WhatsApp +91 99005 17604. You can also search and pay online on this website.' })
  if (packageName) faqs.push({ q: `Do you offer a holiday package that includes ${r.city}?`, a: `Yes: ${packageName}. See the package page for the itinerary and what each tier includes, or ask us to build a trip around your dates.` })
  return faqs
}
