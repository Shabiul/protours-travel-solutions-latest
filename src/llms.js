/* ============================================================
   /llms.txt and /llms-full.txt — plain-text versions of the site for AI
   assistants and answer engines. Generated at build time (scripts/prerender.mjs)
   from the same data the pages use, so prices, itineraries and FAQs can never
   drift from what visitors see. llms.txt is the short index; llms-full.txt
   carries the whole catalogue in one fetch.
   ============================================================ */
import { BIZ, FAQS, TIERS } from './data/site.js'
import { UMRAH_FAQS } from './data/umrah.js'
import { VISAS, VISA_TYPES } from './data/visas.js'
import { PACKAGE_LIST, SITE, fromPrice } from './seo.js'
import { GUIDES, GUIDE_IDS, guidePath } from './data/guides.js'
import { ORIGIN, ROUTES_FROM_BLR, ROUTE_GROUPS, distanceKm, flightMinutes, routePath, timeText } from './data/routes.js'

const inr = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN')
const VISA_LIST = (typeof globalThis !== 'undefined' && globalThis.__SSR_CONTENT__?.visas) || VISAS
const u = (p) => `${SITE}${p}`

const SUMMARY = `Travel agency in Shivaji Nagar, Bengaluru, India, trading since ${BIZ.since} and an IATA-accredited travel agent. We book domestic and international flights and hotels, tour packages (Economy, Deluxe and Premium tiers), and Hajj & Umrah. For visas, passports and travel insurance we act as consultants only: embassies decide visas and insurers issue policies. We do not operate or sell cruises. Prices are quoted individually; where a starting price is published it is per guest on twin sharing. Enquiries by WhatsApp, phone, email or walk-in.`

const CONTACT = `- Address: ${BIZ.addressOneLine}, India
- Phone / WhatsApp: ${BIZ.phoneDisplay}
- Email: ${BIZ.email2}
- Hours: Monday to Saturday, 10:00 AM to 8:00 PM IST
- Instagram: ${BIZ.instagram}`

const POLICIES = `- [Terms & Conditions](${u('/terms')})
- [Privacy Policy](${u('/privacy')})
- [Cancellation & Refund Policy](${u('/refund-policy')})
- [Disclaimer](${u('/disclaimer')})`

const priceLine = (p) => {
  const from = fromPrice(p)
  return from ? `from ${inr(from)} ${p.priceNote || 'per guest'}` : 'price on request'
}

/** Short index: who we are, where to find things. */
export function llmsTxt() {
  return `# ${BIZ.name}

> ${SUMMARY}

Full catalogue (every itinerary, tier, price, FAQ and visa rule) in one file: ${u('/llms-full.txt')}

## Contact
${CONTACT}

## Pages
- [Home](${u('/')}): overview of all services
- [Services](${u('/services')}): flights, hotels, tailor-made and group tours, visa and passport consultancy, Umrah
- [Tour packages](${u('/packages')}): every package with inclusions and exclusions
- [Flights & hotels](${u('/flights-hotels')}): send your route and dates; we reply with fare options
- [Flights from Bengaluru](${u('/flights')}): route pages with flight time, visa and document checks
- [Destination guides](${u('/destinations')}): best time, how to get there, visa or ID, sample itinerary and FAQs for each holiday
- [Book flights](${u('/book-flights')}): search domestic and international flights and get an e-ticket
- [Hajj & Umrah](${u('/umrah')}): Umrah visa, flights and hotels near the Haram, from Bengaluru
- [Visa & passport](${u('/visa')}): visa rules for Indian passport holders by country; passport fresh, renewal and tatkal assistance
- [About](${u('/about')})
- [Contact](${u('/contact')})

## Tour packages
${PACKAGE_LIST.map((p) => `- [${p.name}](${u(`/packages/${p.id}`)}): ${p.nights}, ${p.region}, ${priceLine(p)}`).join('\n')}

## Destination guides
${GUIDE_IDS.map((id) => `- [${GUIDES[id].h1}](${u(guidePath(id))}): best time ${GUIDES[id].best}`).join('\n')}

## Flight routes from Bengaluru
${ROUTE_GROUPS.map((g) => `${g}: ${ROUTES_FROM_BLR.filter((r) => r.group === g).map((r) => `[${r.city}](${u(routePath(r))})`).join(', ')}`).join('\n')}

## Policies
${POLICIES}
`
}

function packageBlock(p) {
  const out = [`### ${p.name}`, '']
  out.push(`- URL: ${u(`/packages/${p.id}`)}`)
  out.push(`- Duration: ${p.nights}`)
  out.push(`- Region: ${p.region}`)
  out.push(`- Price: ${priceLine(p)}`)
  if (p.bestTime) out.push(`- Best time to go: ${p.bestTime}`)
  out.push('', p.desc)
  if (p.highlights?.length) out.push('', 'Highlights:', ...p.highlights.map((h) => `- ${h}`))
  if (p.stops?.length) out.push('', 'Destinations, in order:', ...p.stops.map((s) => `- ${s.name}${s.nights ? ` (${s.nights})` : ''}${s.desc ? `: ${s.desc}` : ''}${s.activities?.length ? ` Activities: ${s.activities.join('; ')}.` : ''}`))
  if (p.days?.length) out.push('', 'Day by day:', ...p.days.map((d, i) => `- Day ${i + 1}: ${d.title.replace(/^day\s*\d+\s*[:\-–]?\s*/i, '')}${d.details ? `. ${d.details}` : ''}`))
  out.push('', 'Tiers:')
  for (const t of TIERS) {
    const x = p.tiers?.[t]
    if (!x) continue
    out.push(`- ${t}: ${x.hotel}. ${Number(x.price) > 0 ? `${inr(x.price)} ${p.priceNote || 'per guest'}.` : 'Price on request.'} Includes: ${(x.inc || []).join('; ')}.`)
  }
  if (p.exc?.length) out.push('', 'Not included:', ...p.exc.map((x) => `- ${x}`))
  if (p.notes) out.push('', `Notes: ${p.notes}`)
  if (p.faqs?.length) out.push('', 'Questions and answers:', ...p.faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]))
  return out.join('\n')
}

const faqBlock = (items) => items.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')

/** The whole catalogue in one fetch. */
export function llmsFullTxt() {
  const visaLines = VISA_LIST.map((v) => `- ${v.c} (${v.r}): ${VISA_TYPES[v.t]?.label || v.t}. Processing: ${v.time}. Stay: ${v.stay}. ${v.note || ''}`.trim())
  return `# ${BIZ.name}: full content

> ${SUMMARY}

Short index: ${u('/llms.txt')}

## About
${BIZ.name} is a travel desk at A.M. Plaza, Hospital Road, Shivaji Nagar, Bengaluru, serving customers across Karnataka and India since ${BIZ.since}. Services: flight booking, hotel booking, tour packages, Hajj and Umrah, and consultancy for visas, passports and travel insurance.

## Contact
${CONTACT}
- Website: ${u('/')}

## Tour packages
Each package has three tiers (Economy, Deluxe, Premium). Prices shown are published starting prices; other tiers and dates are quoted on request. Dates, hotels and nights can be changed.

${PACKAGE_LIST.map(packageBlock).join('\n\n')}

## Flight routes from Bengaluru
Flight time is a typical nonstop time worked out from the airports' positions; the live search shows real timings.

${ROUTES_FROM_BLR.map((r) => `- Bengaluru (${ORIGIN.code}) to ${r.city} (${r.code}): ${distanceKm(r).toLocaleString('en-IN')} km, about ${timeText(flightMinutes(r))}${r.nonstop === 'yes' ? ' nonstop' : ' if nonstop (nonstop service varies)'}. ${u(routePath(r))}`).join('\n')}

## Frequently asked questions
${faqBlock(FAQS)}

## Hajj & Umrah: frequently asked questions
${faqBlock(UMRAH_FAQS)}

## Visa reference for Indian passport holders
Indicative only: rules, fees and processing times change often, and we confirm current requirements for every case. Entry decisions are made by the destination country.

${visaLines.join('\n')}

## Policies
${POLICIES}
`
}
