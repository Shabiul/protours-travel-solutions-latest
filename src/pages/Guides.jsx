import { Link } from 'react-router-dom'

import { GUIDES, GUIDE_IDS, guideLabel, guidePath } from '../data/guides.js'
import { usePackages } from '../lib/content.js'
import { fromPrice } from '../seo.js'
import { cardImg } from './Packages.jsx'

/* /destinations: one card per destination guide. */
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

export default function Guides() {
  const packages = usePackages()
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
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_IDS.map((id) => {
            const g = GUIDES[id]
            const p = packages.find((x) => x.id === id)
            const from = p && fromPrice(p)
            return (
              <li key={id}>
                <Link to={guidePath(id)} title={g.h1} className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-brand-500">
                  {p && <img {...cardImg(p)} title={cardImg(p).alt} width={1080} height={675} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />}
                  <span className="block p-5">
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
