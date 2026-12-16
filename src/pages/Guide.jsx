import { Link, useParams } from 'react-router-dom'
import { CalendarDays, Clock, FileCheck2, IndianRupee, MapPin, MessageCircle, Moon, Phone, Plane, ShieldCheck, Sun, Users } from 'lucide-react'

import { BIZ, waLink } from '../data/site.js'
import { GUIDES, guideLabel, guidePath } from '../data/guides.js'
import { flightMinutes, routeBySlug, routePath, timeDifference, timeText, visaFor } from '../data/routes.js'
import { usePackages, useVisas } from '../lib/content.js'
import { fromPrice } from '../seo.js'
import { iconFor } from '../lib/icons.js'
import { cardImg } from './Packages.jsx'

/* One destination guide (/destinations/<package id>): what a traveller wants to know before choosing the trip.
   Hand-written text comes from data/guides.js; itinerary, highlights and price come from the package, so the CRM stays in control. */

const H2 = 'font-display text-[1.45rem] md:text-[1.7rem] text-ink'
const EYEBROW = 'font-display text-[0.72rem] font-bold tracking-[0.18em] text-brand-500 uppercase'
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`
const SEASON_ICON = [Sun, CalendarDays, Moon, CalendarDays]

export default function Guide() {
  const { id } = useParams()
  const g = GUIDES[id]
  if (!g) {
    return (
      <section className="wrap min-h-[50vh] py-24 text-center">
        <h1 className="text-[1.8rem]">We don’t have a guide for that place yet</h1>
        <p className="mt-3 text-slate-600">Ask our desk and we will plan it for you.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/destinations" className="btn btn-gold">All destination guides</Link>
          <Link to="/packages" className="btn btn-ghost">Tour packages</Link>
        </div>
      </section>
    )
  }
  return <GuideView id={id} g={g} />
}

function GuideView({ id, g }) {
  const packages = usePackages()
  const visas = useVisas()
  const pkg = packages.find((p) => p.id === id)
  const routes = g.routes.map(routeBySlug).filter(Boolean)
  const main = routes[0]
  const visa = g.visa ? visaFor({ visa: g.visa }, visas) : null
  const from = pkg && fromPrice(pkg)
  const pkgPath = id === 'umrah-pkg' ? '/umrah' : `/packages/${id}`
  const msg = `Hello Pro Tours and Travel Solutions, I read your ${g.place} guide and would like a quote.\nTravel dates: \nNumber of travellers: `
  const related = g.related.map((x) => [x, GUIDES[x]]).filter(([, v]) => v)

  const facts = [
    [Sun, 'Best time', g.best],
    pkg && [Clock, 'Trip length', pkg.nights],
    main && [Plane, 'Flight from Bengaluru', `About ${timeText(flightMinutes(main))}`],
    main && [Clock, 'Time difference', timeDifference(main)],
    [FileCheck2, g.domestic ? 'ID to carry' : 'Visa (Indian passport)', g.domestic ? 'Photo ID' : (visa ? visa.label : 'Schengen visa')],
    [IndianRupee, 'Package price', from ? `From ${inr(from)} ${pkg.priceNote || 'per guest'}` : 'On request'],
  ].filter(Boolean)

  return (
    <article>
      <header className="bg-navy-950 text-white">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-[0.9rem] font-semibold text-white/70">
            <Link to="/" className="hover:text-white hover:underline">Home</Link><span aria-hidden="true">/</span>
            <Link to="/destinations" className="hover:text-white hover:underline">Destination guides</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{guideLabel(g)}</span>
          </nav>
          <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.06] text-balance text-white">{g.h1}</h1>
          <p className="mt-3 max-w-2xl text-[1.08rem] text-white/80 text-pretty">
            When to go, how to get there, what it costs, what to carry and a sample itinerary, from a Bengaluru travel agent that has booked these trips since 2009.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={pkgPath} className="btn btn-gold">See the {g.place} package</Link>
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle size={17} aria-hidden="true" /> Get a quote on WhatsApp</a>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-14 py-12 lg:grid-cols-[1fr_21rem] lg:items-start">
        <div className="grid min-w-0 gap-14">
          <section aria-label={`${guideLabel(g)} at a glance`}>
            <p className="text-[1.08rem] leading-relaxed text-slate-700 text-pretty">{g.intro}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              {facts.map(([Icon, k, v]) => (
                <div key={k} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <dt className="flex items-center gap-1.5 text-[0.74rem] font-bold tracking-wide text-slate-500 uppercase"><Icon size={14} aria-hidden="true" />{k}</dt>
                  <dd className="mt-1 font-display text-[1.02rem] font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {from && <p className="mt-3 text-[0.85rem] text-slate-500">The price is the lowest published tier and changes with dates, hotels and group size. We confirm the final price in writing before you book.</p>}
          </section>

          <section>
            <p className={EYEBROW}>When to go</p>
            <h2 className={H2}>Best time to visit {g.place}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {g.seasons.map(([label, months, note], i) => {
                const Icon = SEASON_ICON[i % SEASON_ICON.length]
                return (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="flex items-center gap-2 font-display font-bold text-ink"><span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500/10 text-brand-500"><Icon size={16} aria-hidden="true" /></span>{label}</p>
                    <p className="mt-2 text-[0.82rem] font-bold tracking-wide text-brand-500 uppercase">{months}</p>
                    <p className="mt-1 text-[0.95rem] text-slate-700">{note}</p>
                  </div>
                )
              })}
            </div>
          </section>

          <section>
            <p className={EYEBROW}>Getting there</p>
            <h2 className={H2}>How to reach {g.place} from Bengaluru</h2>
            <p className="mt-3 text-slate-700 text-pretty">{g.getting}</p>
            {routes.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {routes.map((r) => (
                  <li key={r.slug}><Link to={routePath(r)} title={`Bengaluru to ${r.city} flights`} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[0.9rem] font-semibold text-brand-500 hover:border-brand-500"><Plane size={14} className="rotate-45" aria-hidden="true" />Bengaluru to {r.city} flights</Link></li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <p className={EYEBROW}>Before you go</p>
            <h2 className={H2}>{g.domestic ? 'What to carry' : `Visa and documents for ${g.place}`}</h2>
            {g.domestic ? (
              <p className="mt-3 text-slate-700 text-pretty">No passport or visa is needed. Every adult carries a valid government photo ID: Aadhaar, passport, driving licence or voter ID, and the name on the ticket must match it.</p>
            ) : (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-display text-[1.08rem] font-bold text-ink">Indian passport holders: {visa ? visa.label : 'Schengen visa (Type C)'}</p>
                {visa
                  ? <><p className="mt-1 text-[0.95rem] text-slate-600">Processing: {visa.time}. Permitted stay: {visa.stay}.</p><p className="mt-2 text-slate-700">{visa.note}</p></>
                  : <p className="mt-2 text-slate-700">{g.visaText}</p>}
                <p className="mt-3 text-[0.85rem] text-slate-500">Indicative only: rules change often, and we confirm the current requirement for your passport before you book. <Link to="/visa" className="font-bold text-brand-500 hover:underline">See visa rules for every country →</Link></p>
              </div>
            )}
          </section>

          {pkg && (
            <section>
              <p className={EYEBROW}>What you will see</p>
              <h2 className={H2}>Highlights of our {g.place} package</h2>
              {pkg.highlights?.length > 0 && (
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {pkg.highlights.map((h) => {
                    const Icon = iconFor(h, pkg.icons)
                    return <li key={h} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[0.95rem] text-slate-700"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500/10 text-brand-500"><Icon size={16} aria-hidden="true" /></span>{h}</li>
                  })}
                </ul>
              )}
              {pkg.days?.length > 0 && (
                <>
                  <h3 className="mt-8 font-display text-[1.15rem] font-bold text-ink">Sample itinerary: {pkg.nights}</h3>
                  <ol className="mt-3 grid gap-2">
                    {pkg.days.map((d) => (
                      <li key={d.title} className="rounded-xl border border-slate-200 bg-white p-4">
                        <p className="font-display font-bold text-ink">{d.title}</p>
                        {d.details && <p className="mt-1 text-[0.93rem] text-slate-700 text-pretty">{d.details}</p>}
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </section>
          )}

          <section>
            <p className={EYEBROW}>Is it for you</p>
            <h2 className={H2}>Who {g.place} suits</h2>
            <ul className="mt-4 grid gap-2.5 text-slate-700">
              {g.who.map((t) => <li key={t} className="flex gap-3"><Users size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{t}</li>)}
            </ul>
          </section>

          <section>
            <p className={EYEBROW}>Good to know</p>
            <h2 className={H2}>Practical tips for {g.place}</h2>
            <ul className="mt-4 grid gap-2.5 text-slate-700">
              {g.tips.map((t) => <li key={t} className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{t}</li>)}
            </ul>
          </section>

          {pkg && (
            <section aria-label={`${pkg.name} package`}>
              <p className={EYEBROW}>Ready to go</p>
              <h2 className={H2}>{pkg.name}</h2>
              <Link to={pkgPath} className="group mt-4 grid overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-[14rem_1fr]">
                <img {...cardImg(pkg)} title={cardImg(pkg).alt} width={1080} height={675} loading="lazy" decoding="async" className="h-full min-h-40 w-full object-cover" />
                <span className="block p-5">
                  <span className="block text-[0.85rem] font-semibold text-slate-500">{pkg.nights} · {pkg.region}</span>
                  <span className="mt-1 block text-slate-700 text-pretty">{pkg.desc}</span>
                  <span className="mt-3 inline-block font-bold text-brand-500 group-hover:underline">{id === 'umrah-pkg' ? 'See Umrah packages' : 'See the full itinerary and tiers'} →</span>
                </span>
              </Link>
            </section>
          )}

          <section>
            <p className={EYEBROW}>FAQs</p>
            <h2 className={H2}>{guideLabel(g)}: questions travellers ask</h2>
            <div className="mt-3 border-t border-slate-200">
              {g.faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-slate-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[1.02rem] font-bold text-ink">{q}<span aria-hidden="true" className="text-slate-400 transition-transform group-open:rotate-45">+</span></summary>
                  <p className="pb-4 text-slate-700 text-pretty">{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
          <p className="text-[0.78rem] font-bold tracking-wide text-slate-500 uppercase">Plan this trip</p>
          <p className="mt-1 font-display text-[1.3rem] font-bold text-navy-950">{guideLabel(g)}</p>
          <p className="mt-1 text-[0.9rem] text-slate-600">{from ? `From ${inr(from)} ${pkg.priceNote || 'per guest'}.` : 'Tell us your dates and group size for a quote.'}</p>
          <Link to={pkgPath} className="btn btn-gold mt-4 w-full justify-center">See the package</Link>
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-2 w-full justify-center"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
          <a href={`tel:${BIZ.phone}`} className="btn btn-ghost mt-2 w-full justify-center"><Phone size={16} aria-hidden="true" /> {BIZ.phoneDisplay}</a>
          <p className="mt-4 flex gap-2 text-[0.85rem] text-slate-600"><MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />A.M. Plaza, Hospital Road, Shivaji Nagar, Bengaluru 560001</p>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-sand/40 py-12">
          <div className="wrap">
            <h2 className={H2}>More destination guides</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {related.map(([x, v]) => (
                <li key={x}><Link to={guidePath(x)} title={v.h1} className="block rounded-2xl border border-slate-200 bg-white p-4 hover:border-brand-500"><span className="block font-display font-bold text-ink">{guideLabel(v)}</span><span className="text-[0.85rem] text-slate-500">Best time: {v.best}</span></Link></li>
              ))}
            </ul>
            <p className="mt-6"><Link to="/destinations" className="font-bold text-brand-500 hover:underline">All destination guides →</Link></p>
          </div>
        </section>
      )}
    </article>
  )
}
