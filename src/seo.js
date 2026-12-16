/* ============================================================
   SEO — single source of truth for every route's metadata and
   structured data. Used by the running app (App.jsx sets the tags
   on navigation) AND by the build-time pre-renderer
   (scripts/prerender.mjs), which bakes the same tags into each
   route's static HTML for crawlers that don't run JavaScript
   (most AI/answer engines and link-preview bots).

   At build time the pre-renderer fetches the packages the owner has
   edited in the CRM and exposes them as globalThis.__SSR_CONTENT__,
   so the static HTML, sitemap and JSON-LD match the live catalogue.
   In the browser that global does not exist and the packages that
   ship with the site are used until the CRM's copy arrives.
   ============================================================ */
import { BIZ, FAQS, PACKAGES, TIERS } from './data/site.js'
import { UMRAH_FAQS } from './data/umrah.js'
import { VISAS } from './data/visas.js'
import { GUIDES, GUIDE_IDS, GUIDE_UPDATED, guideIdFor, guideLabel, guidePath } from './data/guides.js'
import { ORIGIN, ROUTES_FROM_BLR, distanceKm, flightMinutes, routeBySlug, routeFaqs, routePath, timeText } from './data/routes.js'

/** FAQs that are visible on a page get matching FAQPage structured data. */
const PAGE_FAQS = { '/': FAQS, '/umrah': UMRAH_FAQS }

export const SITE = 'https://www.protoursandtravelsolutions.com'
export const OG_IMAGE = `${SITE}/og-image.jpg`

/** The packages to publish: the CRM's copy at build time, otherwise the ones that ship with the site. */
const SOURCE = (typeof globalThis !== 'undefined' && globalThis.__SSR_CONTENT__?.packages) || PACKAGES
export const PACKAGE_LIST = SOURCE.filter((p) => p && !p.hidden)

/** Route → [title, description, breadcrumb label]. Keep titles ≲ 60 chars
    and descriptions ≲ 160 chars so search results don't truncate them. */
export const ROUTES = {
  '/': ['Pro Tours and Travel Solutions | Travel Agency in Bengaluru', 'Bengaluru travel agency since 2009, IATA-accredited: flights, hotels, tour packages, Hajj & Umrah, visa and passport help. Hospital Road, Shivaji Nagar.', 'Home'],
  '/services': ['Travel Services in Bengaluru: Flights, Hotels, Visas | Pro Tours', 'Flight and hotel booking, tailor-made and group tours, visa and passport consultancy, and Umrah, handled by one desk in Shivaji Nagar, Bengaluru.', 'Services'],
  '/packages': ['Tour Packages from Bengaluru: Dubai, Bali, Maldives | Pro Tours', 'Economy, Deluxe and Premium holiday packages from Bengaluru with inclusions and exclusions listed. Dubai, Maldives, Bali, Europe, Kerala, Kashmir and more.', 'Tour packages'],
  '/flights-hotels': ['Flight & Hotel Booking in Bengaluru | Pro Tours', 'Domestic and international air tickets and hotel bookings from Bengaluru, with fare rules explained and confirmed vouchers before you travel.', 'Flights & hotels'],
  '/book-flights': ['Book Flights Online from Bengaluru | Pro Tours', 'Search domestic and international flights, see fare rules, add baggage and meals, and get your e-ticket from an IATA-accredited Bengaluru travel agent.', 'Book flights'],
  '/umrah': ['Umrah Packages from Bengaluru | Pro Tours Hajj & Umrah', 'Umrah visa, flights and hotels near the Haram from Bengaluru, with walking distances quoted in metres, group co-ordinators and Ziyarat tours.', 'Hajj & Umrah'],
  '/visa': ['Visa Assistance in Bengaluru for Indian Passports | Pro Tours', 'Search visa rules for Indian passport holders and get your file checked before it goes in. Passport fresh, renewal and tatkal help in Bengaluru.', 'Visa & passport'],
  '/contact': ['Contact Pro Tours and Travel Solutions, Shivaji Nagar, Bengaluru', 'Visit us at A.M. Plaza, Hospital Road, Shivaji Nagar, Bengaluru 560001. Call +91 99005 17604, WhatsApp or walk in, Monday to Saturday 10 AM to 8 PM.', 'Contact'],
  '/about': ['About Pro Tours and Travel Solutions | Bengaluru since 2009', 'A travel desk on Hospital Road, Bengaluru, booking flights, holidays, visas and Umrah since 2009. IATA-accredited travel agent.', 'About'],
  '/terms': ['Terms & Conditions | Pro Tours and Travel Solutions', 'Terms and conditions for bookings made with Pro Tours and Travel Solutions, Bengaluru.', 'Terms & conditions'],
  '/privacy': ['Privacy Policy | Pro Tours and Travel Solutions', 'How Pro Tours and Travel Solutions collects, uses and protects your personal data, and how to exercise your rights under India\'s DPDP Act.', 'Privacy policy'],
  '/refund-policy': ['Cancellation & Refund Policy | Pro Tours and Travel Solutions', 'Cancellation charges and refund timelines for flights, hotels, tour packages, visas and Umrah booked with Pro Tours and Travel Solutions.', 'Cancellation & refunds'],
  '/disclaimer': ['Disclaimer | Pro Tours and Travel Solutions', 'Important information about visas, Hajj & Umrah, supplier terms and the accuracy of information on this website.', 'Disclaimer'],
}

/* ---------- Packages: one page each, /packages/<id> ---------- */

const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : s)
const inr = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN')

/** Lowest published tier price for a package, or null while it is "on request". */
export const fromPrice = (p) => {
  const prices = TIERS.map((t) => Number(p.tiers?.[t]?.price)).filter((n) => n > 0)
  return prices.length ? Math.min(...prices) : null
}

/** [title, description, label] for one package. */
export const metaForPackage = (p) => {
  const from = fromPrice(p)
  return [
    clip(`${p.name} (${p.nights}) | Pro Tours`, 70),
    clip(`${p.nights} ${p.region} holiday from Bengaluru${from ? `, from ${inr(from)} per guest` : ''}: ${p.desc}`, 160),
    p.name,
  ]
}

/** Social-preview picture: Unsplash photos are cropped to the 1200x630 card shape; other addresses are used as they are. */
export const ogImage = (url) => (/^https:\/\/images\.unsplash\.com\//.test(url || '')
  ? `${url.split('?')[0]}?auto=format&fit=crop&w=1200&h=630&q=80`
  : url || OG_IMAGE)

/* ---------- Flight routes: /flights and /flights/bengaluru-to-<city> ---------- */

const VISA_LIST = (typeof globalThis !== 'undefined' && globalThis.__SSR_CONTENT__?.visas) || VISAS
ROUTES['/flights'] = ['Flights from Bengaluru: Delhi, Dubai, Jeddah & More | Pro Tours', 'Flights from Bengaluru to Delhi, Mumbai, Dubai, Jeddah, Singapore, London and more, with flight time and visa checks. Book online or at our Shivaji Nagar desk.', 'Flights from Bengaluru']
for (const r of ROUTES_FROM_BLR) {
  const km = distanceKm(r).toLocaleString('en-IN')
  ROUTES[routePath(r)] = [
    clip(`Bengaluru to ${r.city} Flights (${ORIGIN.code} to ${r.code}) | Pro Tours`, 70),
    clip(`Book Bengaluru to ${r.city} flights: ${r.nonstop === 'yes' ? `about ${timeText(flightMinutes(r))} nonstop` : `about ${timeText(flightMinutes(r))} if nonstop`}, ${km} km. ${r.domestic ? 'ID and baggage rules' : 'Visa and document checks for Indian passports'} explained. IATA-accredited agent, Shivaji Nagar.`, 160),
    r.city,
  ]
}

/* ---------- Destination guides: /destinations and /destinations/<package id> ---------- */

ROUTES['/destinations'] = ['Destination Guides from Bengaluru | Pro Tours', 'Best time to go, how to get there, visa or ID, sample itinerary and FAQs for Dubai, Maldives, Bali, Kashmir, Kerala, Goa, Europe and more, from Bengaluru.', 'Destination guides']
for (const id of GUIDE_IDS) {
  const g = GUIDES[id]
  ROUTES[guidePath(id)] = [
    clip(`${guideLabel(g)} Tour Package from Bengaluru: Best Time | Pro Tours`, 70),
    clip(`${guideLabel(g)} travel guide for travellers from Bengaluru. Best time: ${g.best}. How to get there, ${g.domestic ? 'ID to carry' : 'visa'}, what to plan, tips and FAQs.`, 160),
    guideLabel(g),
  ]
}

const IMAGES = {}
for (const p of PACKAGE_LIST) {
  if (GUIDES[p.id]) IMAGES[guidePath(p.id)] = ogImage(p.img)
}
for (const p of PACKAGE_LIST) {
  ROUTES[`/packages/${p.id}`] = metaForPackage(p)
  IMAGES[`/packages/${p.id}`] = ogImage(p.img)
}

export const NOT_FOUND = ['Page not found | Pro Tours and Travel Solutions', 'This page does not exist. Find flights, holidays, visas and Umrah from our Bengaluru travel desk.']

export const metaFor = (path) => ROUTES[path] || NOT_FOUND
export const canonicalFor = (path) => `${SITE}${path === '/' ? '/' : path}`
export const imageFor = (path) => IMAGES[path] || OG_IMAGE

/* ---------- Structured data ---------- */

const AGENCY_ID = `${SITE}/#agency`

/* The business's Google Business Profile (found through its knowledge-graph id). Listed as an official profile of the business so Google ties the website to it.
   The profile spells the name "Protours & Travel solutions", so that spelling is published as an alternate name. */
const GOOGLE_PROFILE = 'https://www.google.com/search?kgmid=/g/1tdn2jm2&q=Protours+%26+Travel+solutions'
const ALTERNATE_NAMES = ['Pro Tours & Travel Solutions', 'Protours & Travel solutions', 'Pro Tours']

const SERVICES = [
  ['Flight booking', 'Domestic and international air tickets with fare rules explained'],
  ['Hotel booking', 'Hotels in India and abroad with confirmed vouchers'],
  ['Tour packages', 'Economy, Deluxe and Premium holiday packages with inclusions and exclusions listed'],
  ['Hajj & Umrah', 'Umrah visa, flights and hotels near the Haram, with Ziyarat tours'],
  ['Visa consultancy', 'Visa guidance and file checking for Indian passport holders'],
  ['Passport assistance', 'Fresh, renewal and tatkal passport help'],
  ['Travel insurance advice', 'Guidance on choosing a policy; policies are issued by insurers'],
]

const agency = {
  '@type': 'TravelAgency',
  '@id': AGENCY_ID,
  name: BIZ.name,
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  image: OG_IMAGE,
  alternateName: ALTERNATE_NAMES,
  description: ROUTES['/'][1],
  telephone: '+91-99005-17604',
  email: BIZ.email2,
  foundingDate: String(BIZ.since),
  priceRange: 'On request',
  currenciesAccepted: 'INR',
  hasMap: BIZ.mapsUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '21/1, G-2 Plain Street, A.M. Plaza, Ground Floor, Hospital Road, Near Infantry Road',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560001',
    addressCountry: 'IN',
  },
  contactPoint: [{
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+91-99005-17604',
    email: BIZ.email2,
    areaServed: 'IN',
    availableLanguage: ['English'],
  }],
  areaServed: [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'State', name: 'Karnataka' }, { '@type': 'Country', name: 'India' }],
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '20:00',
  }],
  knowsAbout: ['Flight booking', 'Hotel booking', 'Tour packages', 'Visa consultancy', 'Passport assistance', 'Travel insurance advice', 'Umrah', 'Hajj'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Travel services',
    itemListElement: SERVICES.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })),
  },
  sameAs: [BIZ.instagram, GOOGLE_PROFILE],
}

const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: BIZ.name,
  inLanguage: 'en-IN',
  publisher: { '@id': AGENCY_ID },
}

const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

const TOURIST_TYPE = { honeymoon: 'Honeymooners', family: 'Families' }

/** TouristTrip (plus Product when a price is published) for one package: itinerary, per-tier offers, photos. */
function tripFor(p) {
  const url = canonicalFor(`/packages/${p.id}`)
  const offers = TIERS.filter((t) => Number(p.tiers?.[t]?.price) > 0).map((t) => ({
    '@type': 'Offer',
    name: `${t} tier`,
    description: `${p.tiers[t].hotel}. Includes: ${(p.tiers[t].inc || []).join('; ')}. ${((p.priceNote || 'price per guest').replace(/^./, (c) => c.toUpperCase()))}.`,
    price: Number(p.tiers[t].price),
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url,
    seller: { '@id': AGENCY_ID },
  }))
  const touristType = (p.cats || []).map((c) => TOURIST_TYPE[c]).filter(Boolean)
  return {
    '@type': offers.length ? ['TouristTrip', 'Product'] : 'TouristTrip',
    '@id': `${url}#trip`,
    name: p.name,
    description: p.desc,
    url,
    image: [p.img, ...(p.gallery || [])].filter(Boolean).slice(0, 6),
    ...(touristType.length ? { touristType } : {}),
    provider: { '@id': AGENCY_ID },
    ...(offers.length ? { brand: { '@id': AGENCY_ID }, offers } : {}),
    ...(p.stops?.length ? {
      itinerary: {
        '@type': 'ItemList',
        itemListElement: p.stops.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'TouristDestination', name: s.name, ...(s.desc ? { description: s.desc } : {}) },
        })),
      },
    } : {}),
  }
}

const PAGE_TYPE = { '/about': 'AboutPage', '/contact': 'ContactPage', '/packages': 'CollectionPage', '/services': 'CollectionPage', '/flights': 'CollectionPage', '/destinations': 'CollectionPage' }

/** Every page gets the agency + site graph; inner pages add a breadcrumb;
    pages that show FAQs on screen add a matching FAQPage; package pages add the trip.
    `pkg` lets the browser describe a package that is only in the CRM. */
export function jsonLdFor(path, { faqs, pkg } = {}) {
  const match = /^\/packages\/([^/]+)$/.exec(path)
  const p = pkg || (match && PACKAGE_LIST.find((x) => x.id === match[1]))
  const gm = /^\/destinations\/([^/]+)$/.exec(path)
  const gid = gm && guideIdFor(gm[1])
  const gd = gid && GUIDES[gid]
  const rm = /^\/flights\/([^/]+)$/.exec(path)
  const rt = rm && routeBySlug(rm[1])
  const [title, desc, label] = p ? metaForPackage(p) : metaFor(path)
  const graph = [agency, website, {
    '@type': p ? 'ItemPage' : (PAGE_TYPE[path] || 'WebPage'),
    '@id': `${canonicalFor(path)}#webpage`,
    url: canonicalFor(path),
    name: title,
    description: desc,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': AGENCY_ID },
    inLanguage: 'en-IN',
    ...(p ? { mainEntity: { '@id': `${canonicalFor(path)}#trip` }, primaryImageOfPage: { '@type': 'ImageObject', url: ogImage(p.img) } } : {}),
  }]
  if (path !== '/' && (p || ROUTES[path])) {
    const crumbs = [{ name: 'Home', item: `${SITE}/` }]
    if (p) crumbs.push({ name: ROUTES['/packages'][2], item: canonicalFor('/packages') })
    if (rt) crumbs.push({ name: ROUTES['/flights'][2], item: canonicalFor('/flights') })
    if (gd) crumbs.push({ name: ROUTES['/destinations'][2], item: canonicalFor('/destinations') })
    crumbs.push({ name: label, item: canonicalFor(path) })
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    })
  }
  if (p) {
    graph.push(tripFor(p))
    if (p.faqs?.length) graph.push(faqPage(p.faqs))
  }
  if (rt) {
    const pkgName = rt.pkg ? PACKAGE_LIST.find((x) => x.id === rt.pkg)?.name : undefined
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalFor(path)}#service`,
      name: `Bengaluru to ${rt.city} flight booking`,
      serviceType: 'Flight booking',
      description: desc,
      url: canonicalFor(path),
      provider: { '@id': AGENCY_ID },
      areaServed: { '@type': 'City', name: 'Bengaluru' },
    })
    graph.push(faqPage(routeFaqs(rt, { visas: VISA_LIST, packageName: pkgName })))
  }
  if (gd) {
    const gp = PACKAGE_LIST.find((x) => x.id === gid)
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalFor(path)}#article`,
      headline: gd.h1,
      datePublished: GUIDE_UPDATED,
      dateModified: GUIDE_UPDATED,
      description: desc,
      mainEntityOfPage: { '@id': `${canonicalFor(path)}#webpage` },
      author: { '@id': AGENCY_ID },
      publisher: { '@id': AGENCY_ID },
      inLanguage: 'en-IN',
      ...(gp ? { image: ogImage(gp.img) } : {}),
      about: { '@type': 'TouristDestination', name: guideLabel(gd), ...(gp?.region ? { description: `${guideLabel(gd)}, ${gp.region}` } : {}) },
    })
    graph.push(faqPage(gd.faqs.map(([q, a]) => ({ q, a }))))
  }
  if (path === '/destinations') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalFor(path)}#list`,
      name: 'Destination guides from Bengaluru',
      itemListElement: GUIDE_IDS.map((id, i) => ({ '@type': 'ListItem', position: i + 1, url: canonicalFor(guidePath(id)), name: GUIDES[id].h1 })),
    })
  }
  if (path === '/flights') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalFor(path)}#list`,
      name: 'Flight routes from Bengaluru',
      itemListElement: ROUTES_FROM_BLR.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: canonicalFor(routePath(x)), name: `Bengaluru to ${x.city} flights` })),
    })
  }
  if (path === '/packages') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalFor(path)}#list`,
      name: 'Tour packages from Bengaluru',
      itemListElement: PACKAGE_LIST.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: canonicalFor(`/packages/${x.id}`), name: x.name })),
    })
  }
  const pageFaqs = faqs || PAGE_FAQS[path]
  if (pageFaqs?.length) graph.push(faqPage(pageFaqs))
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** For the browser: the JSON-LD for a package as it is right now in the CRM. */
export const jsonLdForPackage = (p) => jsonLdFor(`/packages/${p.id}`, { pkg: p })
