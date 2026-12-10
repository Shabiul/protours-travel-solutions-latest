import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, MessageCircle, Phone, CalendarDays, MapPin } from 'lucide-react'

import { BIZ, TIERS, waLink } from '../data/site.js'
import { usePackages } from '../lib/content.js'
import { PackageSections, cardImg } from './Packages.jsx'

/* One tour package on its own page (/packages/<id>): photo header, tier switch, the full itinerary and inclusions, and a quote
   panel that stays in view. Packages come from the CRM; the site's built-in list is used until the CRM's version arrives, so a
   package added only in the CRM shows a short loading state first. */

export default function PackageDetail() {
  const { id } = useParams()
  const all = usePackages()
  const p = all.find((x) => x.id === id)
  const [tier, setTier] = useState('Deluxe')
  const [waited, setWaited] = useState(false)

  useEffect(() => { const t = setTimeout(() => setWaited(true), 4000); return () => clearTimeout(t) }, [id])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [id])
  // packages added only in the CRM have no pre-built title: name the tab once the package is known
  useEffect(() => { if (p) document.title = `${p.name} (${p.nights}) | Pro Tours` }, [p])

  if (!p) {
    return (
      <section className="wrap min-h-[60vh] pt-36 pb-20 text-center">
        {waited ? (
          <>
            <h1 className="text-[1.8rem]">This package isn't available</h1>
            <p className="mt-3 text-slate-600">It may have been taken off sale. Have a look at our other holidays, or tell us where you'd like to go.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/packages" className="btn btn-gold">See all packages</Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle size={17} aria-hidden="true" /> Ask us on WhatsApp</a>
            </div>
          </>
        ) : <p className="text-slate-500">Loading the package…</p>}
      </section>
    )
  }

  const img = cardImg(p)
  const t = p.tiers[tier]
  const msg = `Hello Pro Tours & Travel Solutions, please share today's quote for ${p.name} — ${tier} tier (${p.nights}).\nTravel dates: \nNumber of travellers: `
  const where = p.stops?.length ? p.stops.map((s) => s.name).join(' · ') : p.region
  const others = all.filter((x) => x.id !== p.id).slice(0, 3)

  return (
    <article>
      {/* Photo header */}
      <header className="relative isolate min-h-[62vh] overflow-hidden bg-navy-950 pt-32 pb-12 text-white md:min-h-[70vh]">
        <img {...img} sizes="100vw" width={1080} height={675} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/25" />
        <div className="wrap flex min-h-[calc(62vh-11rem)] flex-col justify-end md:min-h-[calc(70vh-11rem)]">
          <Link to="/packages" className="mb-6 inline-flex w-fit items-center gap-1.5 text-[0.95rem] font-semibold text-white/85 hover:text-white"><ArrowLeft size={17} aria-hidden="true" /> All packages</Link>
          <p className="flex flex-wrap items-center gap-2 text-[0.9rem] font-semibold">
            <span className="rounded-md bg-white/15 px-2.5 py-1 backdrop-blur">{p.nights}</span>
            {p.badge && <span className="rounded-md bg-gold-500 px-2.5 py-1 text-navy-950">{p.badge}</span>}
            <span className="inline-flex items-center gap-1 text-white/85"><MapPin size={15} aria-hidden="true" />{where}</span>
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] text-balance text-white">{p.name}</h1>
          <p className="mt-4 max-w-3xl text-[1.08rem] text-white/85 text-pretty">{p.desc}</p>
        </div>
      </header>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div>
          {/* Tier switch */}
          <div role="group" aria-label="Choose a tier" className="mb-9 grid grid-cols-3 gap-2 rounded-2xl bg-sand p-1.5">
            {TIERS.map((x) => (
              <button key={x} type="button" aria-pressed={tier === x} onClick={() => setTier(x)}
                className={`rounded-xl px-3 py-2.5 font-display text-[0.98rem] font-bold transition ${tier === x ? 'bg-navy-950 text-white shadow' : 'text-navy-900 hover:bg-white/70'}`}>{x}</button>
            ))}
          </div>
          <PackageSections p={p} tier={tier} />
        </div>

        {/* Quote panel: stays in view on wide screens */}
        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
          <p className="font-display text-[0.72rem] font-bold tracking-[0.18em] text-slate-500 uppercase">{tier} tier · {p.nights}</p>
          <p className="mt-2 font-display text-[1.2rem] font-bold text-ink">{t.hotel}</p>
          <ul className="mt-3 grid gap-1.5 text-[0.93rem]">{t.inc.map((x) => <li key={x} className="flex gap-2"><Check size={15} strokeWidth={3} className="mt-1 shrink-0 text-brand-500" aria-hidden="true" /><span>{x}</span></li>)}</ul>
          {p.days?.length > 0 && <p className="mt-4 flex items-center gap-1.5 text-[0.88rem] text-slate-600"><CalendarDays size={15} aria-hidden="true" />{p.days.length}-day itinerary below</p>}
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-5 w-full justify-center"><MessageCircle size={17} aria-hidden="true" /> Get today’s quote</a>
          <a href={`tel:${BIZ.phone}`} className="btn btn-ghost mt-2.5 w-full justify-center"><Phone size={17} aria-hidden="true" /> {BIZ.phoneDisplay}</a>
          <p className="mt-3 text-center text-[0.8rem] text-slate-500">Prices are per guest on twin sharing and confirmed in writing before you book.</p>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="border-t border-slate-200 bg-sand/40 py-12">
          <div className="wrap">
            <h2 className="text-[1.5rem]">More holidays</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((o) => {
                const oi = cardImg(o)
                return (
                  <li key={o.id}>
                    <Link to={`/packages/${o.id}`} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white">
                      <span className="block aspect-[16/10] overflow-hidden"><img {...oi} width={1080} height={675} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></span>
                      <span className="block p-4">
                        <span className="block text-[0.82rem] font-semibold text-slate-500">{o.nights} · {o.region}</span>
                        <span className="mt-1 block font-display text-[1.08rem] font-bold text-ink group-hover:text-brand-600">{o.name}</span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}
