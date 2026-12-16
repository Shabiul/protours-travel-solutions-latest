import { Link, useParams } from 'react-router-dom'
import { Banknote, Clock, FileCheck2, Globe, MapPin, MessageCircle, Phone, Plane, Ruler, Search, ShieldCheck, Ticket } from 'lucide-react'

import { BIZ, waLink } from '../data/site.js'
import { ORIGIN, ROUTES_FROM_BLR, andList, countryLabel, distanceKm, flightMinutes, routeBySlug, routeFaqs, routePath, timeDifference, timeText, visaFor } from '../data/routes.js'
import { usePackages, useVisas } from '../lib/content.js'
import RouteLinks from '../components/RouteLinks.jsx'
import { GUIDES, guidePath } from '../data/guides.js'
import { cardImg } from './Packages.jsx'

/* One flight route from Bengaluru (/flights/bengaluru-to-<city>): the facts a traveller wants before booking, the visa or ID they need,
   the holiday package for the place if we sell one, and a button that opens the flight search already filled in. */

const H2 = 'font-display text-[1.45rem] md:text-[1.7rem] text-ink'
const EYEBROW = 'font-display text-[0.72rem] font-bold tracking-[0.18em] text-brand-500 uppercase'

export default function FlightRoute() {
  const { slug } = useParams()
  const r = routeBySlug(slug)
  if (!r) {
    return (
      <section className="wrap min-h-[50vh] py-24 text-center">
        <h1 className="text-[1.8rem]">We don’t have a page for that route yet</h1>
        <p className="mt-3 text-slate-600">We still book it. Search it live, or ask our desk for a fare.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/book-flights" className="btn btn-gold">Search flights</Link>
          <Link to="/flights" className="btn btn-ghost">All routes from Bengaluru</Link>
        </div>
      </section>
    )
  }
  return <RouteView r={r} />
}

function RouteView({ r }) {
  const visas = useVisas()
  const packages = usePackages()
  const pkg = r.pkg ? packages.find((p) => p.id === r.pkg) : null
  const visa = visaFor(r, visas)
  const faqs = routeFaqs(r, { visas, packageName: pkg?.name })
  const km = distanceKm(r), mins = flightMinutes(r)
  const search = `/book-flights?from=${ORIGIN.code}&to=${r.code}`
  const msg = `Hello Pro Tours and Travel Solutions, please share fares for Bengaluru to ${r.city} (${ORIGIN.code} to ${r.code}).\nTravel dates: \nNumber of travellers: `
  const related = [...ROUTES_FROM_BLR.filter((x) => x.slug !== r.slug && x.group === r.group), ...ROUTES_FROM_BLR.filter((x) => x.slug !== r.slug && x.group !== r.group)].slice(0, 6)

  const facts = [
    [Ruler, 'Distance', `${km.toLocaleString('en-IN')} km`],
    [Clock, r.nonstop === 'yes' ? 'Nonstop flight time' : 'Flight time, if nonstop', `About ${timeText(mins)}`],
    [Globe, 'Time difference', timeDifference(r)],
    [Banknote, 'Currency', r.currency === 'INR' ? 'Indian rupee' : r.currency],
    [FileCheck2, r.domestic ? 'ID to carry' : 'Visa (Indian passport)', r.domestic ? 'Photo ID' : (visa ? visa.label : 'We confirm for you')],
    [Plane, 'Airport', r.airport],
  ]

  return (
    <article>
      {/* ---- hero ---- */}
      <header className="bg-navy-950 text-white">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-[0.9rem] font-semibold text-white/70">
            <Link to="/" className="hover:text-white hover:underline">Home</Link><span aria-hidden="true">/</span>
            <Link to="/flights" className="hover:text-white hover:underline">Flights from Bengaluru</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{r.city}</span>
          </nav>
          <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.06] text-balance text-white">Bengaluru to {r.city} flights</h1>
          <p className="mt-3 max-w-2xl text-[1.08rem] text-white/80 text-pretty">
            Book {ORIGIN.city} ({ORIGIN.code}) to {r.city} ({r.code}) with an IATA-accredited Bengaluru travel agent: live fares online, or at our desk on Hospital Road.
          </p>
          <div aria-hidden="true" className="mt-8 flex max-w-xl items-center gap-4">
            <div><p className="font-display text-[2.2rem] leading-none font-bold">{ORIGIN.code}</p><p className="text-[0.85rem] text-white/65">{ORIGIN.city}</p></div>
            <div className="relative h-px flex-1 border-t-2 border-dashed border-white/35"><Plane size={22} className="absolute -top-[0.7rem] left-1/2 -translate-x-1/2 rotate-45 bg-navy-950 px-0.5 text-gold-400" /></div>
            <div className="text-right"><p className="font-display text-[2.2rem] leading-none font-bold">{r.code}</p><p className="text-[0.85rem] text-white/65">{r.city}</p></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={search} className="btn btn-gold"><Search size={17} aria-hidden="true" /> Search {ORIGIN.code} to {r.code} flights</Link>
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle size={17} aria-hidden="true" /> Ask for a fare on WhatsApp</a>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-14 py-12 lg:grid-cols-[1fr_21rem] lg:items-start">
        <div className="grid min-w-0 gap-14">
          {/* quick facts */}
          <section aria-label={`Bengaluru to ${r.city} at a glance`}>
            <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {facts.map(([Icon, k, v]) => (
                <div key={k} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <dt className="flex items-center gap-1.5 text-[0.74rem] font-bold tracking-wide text-slate-500 uppercase"><Icon size={14} aria-hidden="true" />{k}</dt>
                  <dd className="mt-1 font-display text-[1.02rem] font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.85rem] text-slate-500">Distance is the straight-line distance between the airports. Flight time is a typical nonstop time; the live search shows the actual timings for your date.</p>
          </section>

          {/* about the route */}
          <section>
            <p className={EYEBROW}>About this route</p>
            <h2 className={H2}>Flying from Bengaluru to {r.city}</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-slate-700 text-pretty">{r.blurb}</p>
            <p className="mt-3 text-slate-700 text-pretty">
              {r.nonstop === 'yes'
                ? `A nonstop flight takes about ${timeText(mins)}.`
                : `Nonstop flights are not available every day or season, so the search shows both nonstop and one-stop itineraries. A nonstop flight, where one runs, takes about ${timeText(mins)}.`}
              {r.airlines?.length ? ` Airlines that commonly fly this route include ${andList(r.airlines)}.` : ''} Schedules and fares change with the season and the day of the week, so check the date you want to travel.
            </p>
            <p className="mt-3 text-slate-700 text-pretty">You land at <strong>{r.airport}</strong> ({r.code}). Fares are shown for each day of the month in the search, so you can move your dates to a cheaper day.</p>
          </section>

          {/* before you fly */}
          <section>
            <p className={EYEBROW}>Before you fly</p>
            <h2 className={H2}>{r.domestic ? 'What to carry' : `Visa and documents for ${countryLabel(r)}`}</h2>
            {r.domestic ? (
              <ul className="mt-4 grid gap-2.5 text-slate-700">
                {['A valid government photo ID for every adult: Aadhaar, passport, driving licence or voter ID.', 'For infants, a document that shows their date of birth.', 'The name on the ticket must match the ID you carry.', 'The baggage allowance for your fare is shown on the review page, before you pay.'].map((t) => (
                  <li key={t} className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 grid gap-4">
                {visa && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="font-display text-[1.08rem] font-bold text-ink">Indian passport holders: {visa.label}</p>
                    <p className="mt-1 text-[0.95rem] text-slate-600">Processing: {visa.time}. Permitted stay: {visa.stay}.</p>
                    <p className="mt-2 text-slate-700">{visa.note}</p>
                    <p className="mt-3 text-[0.85rem] text-slate-500">Indicative only: rules change often, and we confirm the current requirement for your passport before you book.</p>
                  </div>
                )}
                <ul className="grid gap-2.5 text-slate-700">
                  {['A passport valid for at least six months from the date you travel, with blank pages.', 'The visa or entry approval for the country, where one is needed.', 'A confirmed return or onward ticket and hotel booking, which some countries check at entry.', 'The baggage allowance for your fare, shown on the review page before you pay.'].map((t) => (
                    <li key={t} className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
                <p><Link to="/visa" className="font-bold text-brand-500 hover:underline">See visa rules for every country →</Link></p>
              </div>
            )}
          </section>

          {/* package tie-in */}
          {pkg && (
            <section aria-label={`${pkg.name} holiday package`}>
              <p className={EYEBROW}>Going for a holiday?</p>
              <h2 className={H2}>{pkg.name}</h2>
              <Link to={r.pkg === 'umrah-pkg' ? '/umrah' : `/packages/${pkg.id}`} className="group mt-4 grid overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-[14rem_1fr]">
                <img {...cardImg(pkg)} title={cardImg(pkg).alt} width={1080} height={675} loading="lazy" decoding="async" className="h-full min-h-40 w-full object-cover" />
                <span className="block p-5">
                  <span className="block text-[0.85rem] font-semibold text-slate-500">{pkg.nights} · {pkg.region}</span>
                  <span className="mt-1 block text-slate-700 text-pretty">{pkg.desc}</span>
                  <span className="mt-3 inline-block font-bold text-brand-500 group-hover:underline">{r.pkg === 'umrah-pkg' ? 'See Umrah packages' : 'See the itinerary and tiers'} →</span>
                </span>
              </Link>
              {GUIDES[r.pkg] && <p className="mt-3"><Link to={guidePath(r.pkg)} className="font-bold text-brand-500 hover:underline">Read the {r.city} travel guide →</Link></p>}
            </section>
          )}

          {/* how booking works */}
          <section>
            <p className={EYEBROW}>Booking</p>
            <h2 className={H2}>How to book Bengaluru to {r.city}</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-3">
              {[[Search, 'Search your dates', 'Live airline fares for each day of the month. Compare nonstop and one-stop options.'],
                [ShieldCheck, 'Check the rules', 'Baggage, cancellation and date-change rules are shown before you pay.'],
                [Ticket, 'Pay and get your e-ticket', 'Pay by UPI, card or net banking, then download, print, email or share the e-ticket on WhatsApp.']].map(([Icon, t, d], i) => (
                <li key={t} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="flex items-center gap-2 font-display font-bold text-ink"><span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500 text-white"><Icon size={16} aria-hidden="true" /></span>{i + 1}. {t}</span>
                  <span className="mt-2 block text-[0.95rem] text-slate-700">{d}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-slate-700">Prefer to talk to someone? Our desk is at A.M. Plaza, Hospital Road, Shivaji Nagar, open Monday to Saturday, 10 AM to 8 PM.</p>
          </section>

          {/* FAQs */}
          <section>
            <p className={EYEBROW}>FAQs</p>
            <h2 className={H2}>Bengaluru to {r.city}: questions travellers ask</h2>
            <div className="mt-3 border-t border-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-slate-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[1.02rem] font-bold text-ink">{f.q}<span aria-hidden="true" className="text-slate-400 transition-transform group-open:rotate-45">+</span></summary>
                  <p className="pb-4 text-slate-700 text-pretty">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* ---- side panel ---- */}
        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
          <p className="text-[0.78rem] font-bold tracking-wide text-slate-500 uppercase">Book this route</p>
          <p className="mt-1 font-display text-[1.4rem] font-bold text-navy-950">{ORIGIN.code} → {r.code}</p>
          <p className="mt-1 text-[0.9rem] text-slate-600">Live fares, taxes included, rules shown before you pay.</p>
          <Link to={search} className="btn btn-gold mt-4 w-full justify-center"><Search size={17} aria-hidden="true" /> Search flights</Link>
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-2 w-full justify-center"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
          <a href={`tel:${BIZ.phone}`} className="btn btn-ghost mt-2 w-full justify-center"><Phone size={16} aria-hidden="true" /> {BIZ.phoneDisplay}</a>
          <p className="mt-4 flex gap-2 text-[0.85rem] text-slate-600"><MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />A.M. Plaza, Hospital Road, Shivaji Nagar, Bengaluru 560001</p>
        </aside>
      </div>

      {/* ---- other routes ---- */}
      <section className="border-t border-slate-200 bg-sand/40 py-12">
        <div className="wrap">
          <h2 className={H2}>Other flights from Bengaluru</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <li key={x.slug}>
                <Link to={routePath(x)} title={`Book Bengaluru to ${x.city} flights`} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-brand-500">
                  <span><span className="block font-display font-bold text-ink">Bengaluru to {x.city}</span><span className="text-[0.85rem] text-slate-500">About {timeText(flightMinutes(x))} · {x.group}</span></span>
                  <Plane size={18} className="shrink-0 rotate-45 text-brand-500" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <RouteLinks className="mt-12" title="All routes from Bengaluru" />
        </div>
      </section>
    </article>
  )
}
