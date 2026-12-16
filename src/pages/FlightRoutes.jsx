import { Link } from 'react-router-dom'
import { MessageCircle, Plane, Search } from 'lucide-react'

import { waLink } from '../data/site.js'
import { ROUTES_FROM_BLR, ROUTE_GROUPS, distanceKm, flightMinutes, routePath, timeText } from '../data/routes.js'

/* /flights: every route we have a page for, grouped. The links go to /flights/<slug>. */
export default function FlightRoutes() {
  return (
    <article>
      <header className="bg-navy-950 text-white">
        <div className="wrap py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-[0.9rem] font-semibold text-white/70">
            <Link to="/" className="hover:text-white hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-white">Flights from Bengaluru</span>
          </nav>
          <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.06] text-balance text-white">Flights from Bengaluru</h1>
          <p className="mt-3 max-w-2xl text-[1.08rem] text-white/80 text-pretty">
            Domestic, Gulf, Umrah and international routes from Bengaluru, booked by an IATA-accredited travel agent in Shivaji Nagar. Pick your destination for flight time, visa and document checks, and a search that opens already filled in.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/book-flights" className="btn btn-gold"><Search size={17} aria-hidden="true" /> Search any route</Link>
            <a href={waLink('Hello Pro Tours and Travel Solutions, please share fares for a flight from Bengaluru.\nTo: \nTravel dates: ')} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle size={17} aria-hidden="true" /> Ask on WhatsApp</a>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-12 py-12">
        {ROUTE_GROUPS.map((g) => {
          const list = ROUTES_FROM_BLR.filter((r) => r.group === g)
          if (!list.length) return null
          return (
            <section key={g} aria-labelledby={`g-${g}`}>
              <h2 id={`g-${g}`} className="font-display text-[1.45rem] text-ink md:text-[1.7rem]">{g}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((r) => (
                  <li key={r.slug}>
                    <Link to={routePath(r)} title={`Book Bengaluru to ${r.city} flights`} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-500 hover:shadow-md">
                      <span>
                        <span className="block font-display text-[1.12rem] font-bold text-ink group-hover:text-brand-600">Bengaluru to {r.city}</span>
                        <span className="mt-0.5 block text-[0.88rem] text-slate-500">BLR → {r.code} · about {timeText(flightMinutes(r))} · {distanceKm(r).toLocaleString('en-IN')} km</span>
                      </span>
                      <Plane size={20} className="shrink-0 rotate-45 text-brand-500" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
        <p className="text-slate-600">Not on the list? We book flights to almost every airport in the world. <Link to="/book-flights" className="font-bold text-brand-500 hover:underline">Search any route</Link> or message us.</p>
      </div>
    </article>
  )
}
