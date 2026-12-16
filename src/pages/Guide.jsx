import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CalendarDays, Check, Clock, FileCheck2, IndianRupee, MapPin, MessageCircle, Moon, Phone, Plane, RotateCcw, ShieldCheck, Sun, Users } from 'lucide-react'

import { BIZ, waLink } from '../data/site.js'
import { GUIDES, GUIDE_UPDATED, guideIdFor, MONTH_NAMES, PACK_EXTRAS, RATING_TEXT, guideLabel, guidePath, monthRating } from '../data/guides.js'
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

const RATING_STYLE = {
  2: 'border-emerald-500 bg-emerald-50 text-emerald-900',
  1: 'border-amber-400 bg-amber-50 text-amber-900',
  0: 'border-slate-300 bg-slate-100 text-slate-500',
}
const RATING_DOT = { 2: 'bg-emerald-500', 1: 'bg-amber-400', 0: 'bg-slate-300' }

/* Twelve month buttons coloured by how good the month is; tap one to read the verdict. */
function MonthPlanner({ id, place }) {
  const [m, setM] = useState(() => new Date().getMonth())
  const r = monthRating(id, m)
  return (
    <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
      <p className="font-display font-bold text-ink">Pick your month</p>
      <div role="group" aria-label={`Travel month for ${place}`} className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
        {MONTH_NAMES.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === m} onClick={() => setM(i)}
            className={`rounded-xl border px-1 py-2 text-[0.82rem] font-bold transition ${RATING_STYLE[monthRating(id, i)]} ${i === m ? 'ring-2 ring-navy-950 ring-offset-1' : 'opacity-80 hover:opacity-100'}`}>
            {name.slice(0, 3)}
          </button>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[0.98rem] text-slate-700" aria-live="polite">
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${RATING_DOT[r]}`} aria-hidden="true" />
        <span><strong>{MONTH_NAMES[m]}:</strong> {RATING_TEXT[r]}.</span>
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.78rem] text-slate-500">
        {[[2, 'Best'], [1, 'Fine'], [0, 'Not ideal']].map(([k, t]) => <span key={t} className="inline-flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${RATING_DOT[k]}`} aria-hidden="true" />{t}</span>)}
      </p>
    </div>
  )
}

/* A packing and documents checklist; ticks are remembered in this browser, and what is left can be sent to WhatsApp. */
function Checklist({ id, g }) {
  const items = [
    ...(g.domestic
      ? ['Government photo ID for every adult']
      : ['Passport valid for at least six months, with blank pages', 'Visa or entry approval printed or saved offline', 'Travel insurance certificate', 'Hotel and return-ticket copies']),
    'Tickets and booking confirmations saved offline',
    'Phone charger and a power bank',
    'Regular medicines with prescriptions',
    'Some cash and a backup card',
    ...(PACK_EXTRAS[id] || []),
  ]
  const key = `pt-pack-${id}`
  const [done, setDone] = useState([])
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(key)) || []) } catch { /* private mode: start empty */ } }, [key])
  const save = (next) => { setDone(next); try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* ignore */ } }
  const toggle = (t) => save(done.includes(t) ? done.filter((x) => x !== t) : [...done, t])
  const left = items.filter((t) => !done.includes(t))
  const pct = Math.round(((items.length - left.length) / items.length) * 100)
  const msg = `Hello Pro Tours and Travel Solutions, I am planning ${g.place}. Still to arrange:\n${left.map((t) => `- ${t}`).join('\n') || '- Nothing, all ready!'}\nCan you help?`
  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display font-bold text-ink">{items.length - left.length} of {items.length} ready</p>
        <button type="button" onClick={() => save([])} className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-slate-500 hover:text-ink"><RotateCcw size={14} aria-hidden="true" />Reset</button>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Checklist progress"><div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${pct}%` }} /></div>
      <ul className="mt-4 grid gap-1 sm:grid-cols-2">
        {items.map((t) => {
          const on = done.includes(t)
          return (
            <li key={t}>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-[0.95rem] text-slate-700 hover:bg-slate-50">
                <input type="checkbox" checked={on} onChange={() => toggle(t)} className="peer sr-only" />
                <span aria-hidden="true" className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 ${on ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300 bg-white'}`}>{on && <Check size={13} />}</span>
                <span className={on ? 'text-slate-400 line-through' : ''}>{t}</span>
              </label>
            </li>
          )
        })}
      </ul>
      <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4"><MessageCircle size={16} aria-hidden="true" /> Ask our desk about what is left</a>
    </div>
  )
}

/* "On this page" chips that follow the reader: the section in view is highlighted, a tap scrolls to it. */
function SectionNav({ items }) {
  const [active, setActive] = useState(items[0]?.[0])
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      let cur = items[0]?.[0]
      for (const [id] of items) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 170) cur = id }
      setActive(cur)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [items])
  const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  return (
    <nav aria-label="On this page" className="sticky top-[var(--nav-h,4.5rem)] z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <ul className="wrap flex gap-2 overflow-x-auto py-2.5 [scrollbar-width:none]">
        {items.map(([id, label]) => (
          <li key={id} className="shrink-0">
            <a href={`#${id}`} onClick={(e) => go(e, id)} aria-current={active === id ? 'true' : undefined}
              className={`block rounded-full px-3.5 py-1.5 text-[0.85rem] font-semibold transition ${active === id ? 'bg-navy-950 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Guide() {
  const { id: slug } = useParams()
  const id = guideIdFor(slug)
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
  const nav = [['when', 'When to go'], ['getting', 'Getting there'], ['docs', g.domestic ? 'What to carry' : 'Visa'], pkg && ['see', 'Highlights'], ['who', 'Who it suits'], ['tips', 'Tips'], ['pack', 'Checklist'], ['faq', 'FAQs']].filter(Boolean)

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
          <p className="mt-3 text-[0.85rem] text-white/60">Written by the Pro Tours and Travel Solutions desk, Bengaluru · Updated <time dateTime={GUIDE_UPDATED}>{new Date(GUIDE_UPDATED).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</time></p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={pkgPath} className="btn btn-gold">See the {g.place} package</Link>
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle size={17} aria-hidden="true" /> Get a quote on WhatsApp</a>
          </div>
        </div>
      </header>
      <SectionNav items={nav} />

      <div className="wrap grid gap-14 py-12 lg:grid-cols-[1fr_21rem] lg:items-start">
        <div className="grid min-w-0 gap-14">
          <section aria-label={`${guideLabel(g)} at a glance`}>
            <div className="rounded-2xl border-l-4 border-brand-500 bg-white p-5">
              <p className="font-display text-[0.78rem] font-bold tracking-wide text-brand-500 uppercase">Quick answer</p>
              <p className="mt-1 text-[1.05rem] text-ink text-pretty">The best time to visit {g.place} from Bengaluru is <strong>{g.best}</strong>. {pkg ? `Plan ${pkg.nights}` : 'Plan ten to fourteen nights'}{main ? `; the flight takes about ${timeText(flightMinutes(main))}` : ''}. {g.domestic ? 'You need only a photo ID, no visa.' : 'Indian passport holders need a visa or entry approval, which we handle.'}{from ? ` Packages start from ${inr(from)} ${pkg.priceNote || 'per guest'}.` : ''}</p>
            </div>
            <p className="mt-5 text-[1.08rem] leading-relaxed text-slate-700 text-pretty">{g.intro}</p>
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

          <section id="when" className="scroll-mt-36">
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
            <MonthPlanner id={id} place={guideLabel(g)} />
          </section>

          <section id="getting" className="scroll-mt-36">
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

          <section id="docs" className="scroll-mt-36">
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
            <section id="see" className="scroll-mt-36">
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

          <section id="who" className="scroll-mt-36">
            <p className={EYEBROW}>Is it for you</p>
            <h2 className={H2}>Who {g.place} suits</h2>
            <ul className="mt-4 grid gap-2.5 text-slate-700">
              {g.who.map((t) => <li key={t} className="flex gap-3"><Users size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{t}</li>)}
            </ul>
          </section>

          <section id="tips" className="scroll-mt-36">
            <p className={EYEBROW}>Good to know</p>
            <h2 className={H2}>Practical tips for {g.place}</h2>
            <ul className="mt-4 grid gap-2.5 text-slate-700">
              {g.tips.map((t) => <li key={t} className="flex gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{t}</li>)}
            </ul>
          </section>

          <section id="pack" className="scroll-mt-36">
            <p className={EYEBROW}>Get ready</p>
            <h2 className={H2}>{guideLabel(g)} packing and documents checklist</h2>
            <Checklist id={id} g={g} />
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

          <section id="faq" className="scroll-mt-36">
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
