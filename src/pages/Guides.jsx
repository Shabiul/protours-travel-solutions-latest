import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { GUIDES, GUIDE_IDS, MONTH_NAMES, guideLabel, guidePath, monthRating } from '../data/guides.js'
import { usePackages } from '../lib/content.js'
import { fromPrice } from '../seo.js'
import { cardImg } from './Packages.jsx'

/* /destinations: one card per destination guide. */
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const TYPES = [['all', 'All'], ['india', 'In India'], ['international', 'International'], ['umrah', 'Umrah']]
const BADGE = { 2: ['Best month', 'bg-emerald-100 text-emerald-900'], 1: ['Fine in this month', 'bg-amber-100 text-amber-900'], 0: ['Not ideal this month', 'bg-slate-100 text-slate-600'] }
const chip = (on) => `rounded-full border px-3.5 py-1.5 text-[0.85rem] font-semibold transition ${on ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'}`

export default function Guides() {
  const packages = usePackages()
  const [month, setMonth] = useState(-1) // -1 = any month
  const [type, setType] = useState('all')
  const list = useMemo(() => {
    const kept = GUIDE_IDS.filter((id) => type === 'all' || packages.find((x) => x.id === id)?.cats?.includes(type))
    return month < 0 ? kept : [...kept].sort((a, b) => monthRating(b, month) - monthRating(a, month))
  }, [month, type, packages])
  return (
    <article>
      <header className="bg-navy-950 text-white">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-[0.9rem] font-semibold text-white/70">
            <Link to="/" className="hover:text-white hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-white">Destination guides</span>
          </nav>
          <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.06] text-balance text-white">Destination guides from Bengaluru</h1>
          <p className="mt-3 max-w-2xl text-[1.08rem] text-white/80 text-pretty">
            Best time to go, how to get there, visa or ID, a sample itinerary and the questions travellers ask, for every holiday we sell. Written by a Bengaluru travel desk that has booked these trips since 2009.
          </p>
        </div>
      </header>
      <div className="wrap py-12">
        <div className="mb-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <p className="font-display font-bold text-ink">Where to go in…</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Travel month">
              <button type="button" aria-pressed={month < 0} onClick={() => setMonth(-1)} className={chip(month < 0)}>Any month</button>
              {MONTH_NAMES.map((n, i) => <button key={n} type="button" aria-pressed={month === i} onClick={() => setMonth(i)} className={chip(month === i)}>{n.slice(0, 3)}</button>)}
            </div>
          </div>
          <div>
            <p className="font-display font-bold text-ink">Trip type</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Trip type">
              {TYPES.map(([k, t]) => <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(k)} className={chip(type === k)}>{t}</button>)}
            </div>
          </div>
          <p className="text-[0.9rem] text-slate-500" aria-live="polite">{month < 0 ? `${list.length} guides` : `${list.length} guides, best months for ${MONTH_NAMES[month]} first`}</p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((id) => {
            const g = GUIDES[id]
            const p = packages.find((x) => x.id === id)
            const from = p && fromPrice(p)
            return (
              <li key={id}>
                <Link to={guidePath(id)} title={g.h1} className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-brand-500">
                  {p && <img {...cardImg(p)} title={cardImg(p).alt} width={1080} height={675} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />}
                  <span className="block p-5">
                    {month >= 0 && <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[0.75rem] font-bold ${BADGE[monthRating(id, month)][1]}`}>{BADGE[monthRating(id, month)][0]}</span>}
                    <span className="block font-display text-[1.15rem] font-bold text-ink">{g.h1}</span>
                    <span className="mt-1 block text-[0.88rem] text-slate-500">Best time: {g.best}{from ? ` · From ${inr(from)}` : ''}</span>
                    <span className="mt-3 inline-block font-bold text-brand-500 group-hover:underline">Read the {guideLabel(g)} guide →</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </article>
  )
}
