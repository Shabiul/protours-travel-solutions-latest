import { Link } from 'react-router-dom'
import { Plane } from 'lucide-react'

import { ROUTES_FROM_BLR, ROUTE_GROUPS, routePath } from '../data/routes.js'

/** Links to every flight-route page, grouped (used on the flight pages, so each route page is reachable from the pages people already visit). */
export default function RouteLinks({ title = 'Popular flight routes from Bengaluru', className = '', routes = ROUTES_FROM_BLR }) {
  const groups = ROUTE_GROUPS.map((g) => [g, routes.filter((r) => r.group === g)]).filter(([, list]) => list.length)
  return (
    <section aria-labelledby="route-links-title" className={className}>
      <h2 id="route-links-title" className="font-display text-[1.45rem] text-ink md:text-[1.7rem]">{title}</h2>
      <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(([g, list]) => (
          <div key={g}>
            <h3 className="font-display text-[0.8rem] font-bold tracking-[0.16em] text-brand-500 uppercase">{g}</h3>
            <ul className="mt-2 grid gap-1.5">
              {list.map((r) => (
                <li key={r.slug}>
                  <Link to={routePath(r)} title={`Book Bengaluru to ${r.city} flights`} className="inline-flex items-center gap-2 text-[0.98rem] font-semibold text-ink hover:text-brand-600 hover:underline">
                    <Plane size={14} className="shrink-0 rotate-45 text-slate-400" aria-hidden="true" />Bengaluru to {r.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
