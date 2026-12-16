import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check, X, MessageCircle, Phone, CalendarDays, MapPin, Images, ChevronLeft, ChevronRight, ChevronDown,
  Share2, Minus, Plus, Moon, Sun, Hotel, Loader2, CheckCircle2, Crown, Star, Sparkles,
  PlaneLanding, PlaneTakeoff, Plane, BedDouble, CableCar, Sailboat, Flower2, Landmark, MountainSnow, Mountain, Car, Snowflake,
  TreePine, ShoppingBag, Camera, Utensils, Ticket, Waves, Coffee, ShieldCheck, Users,
} from 'lucide-react'

import { BIZ, TIERS, waLink } from '../data/site.js'
import { usePackages } from '../lib/content.js'
import { routeForPackage, routePath } from '../data/routes.js'
import { GUIDES, guideLabel, guidePath } from '../data/guides.js'
import { photo } from '../lib/img.js'
import { canonicalFor, jsonLdForPackage, metaForPackage, ogImage } from '../seo.js'
import { iconFor as pickIcon } from '../lib/icons.js'
import { cardImg } from './Packages.jsx'

/* One tour package on its own page (/packages/<id>). Everything shown here is edited in the CRM (Packages): photos and gallery,
   description, destinations, day-by-day plan, highlights, tier hotels / inclusions / prices, price note, FAQs, best time and notes.
   Packages come from the CRM; the site's built-in list is used until the CRM's version arrives. */

const inr = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN')
const TIER_ICON = { Economy: Star, Deluxe: Sparkles, Premium: Crown }
const H2 = 'font-display text-[1.45rem] md:text-[1.7rem] text-ink'
const EYEBROW = 'font-display text-[0.72rem] font-bold tracking-[0.18em] text-brand-500 uppercase'

/** Generic answers used only when the package has no questions of its own in the CRM. */
const DEFAULT_FAQS = [
  { q: 'Can this package be changed to suit me?', a: 'Yes. Dates, hotels, the number of nights and the activities can all be adjusted. Tell us what you have in mind and we send a revised plan and price.' },
  { q: 'Is the price per person?', a: 'Prices are per guest on twin sharing unless stated otherwise. Single rooms, children and peak dates are priced separately; we confirm the final amount in writing before you book.' },
  { q: 'How do I book?', a: 'Send the form on this page or message us on WhatsApp. We check availability, send the confirmed itinerary and price, and book once you approve it.' },
]



const big = (url) => photo(url, { sizes: '100vw', widths: [1080, 1600, 2400] })

/* ---------------- full-screen photo viewer ---------------- */

function Lightbox({ photos, start, name, onClose }) {
  const [i, setI] = useState(start)
  const touch = useRef(null)
  const go = useCallback((d) => setI((x) => (x + d + photos.length) % photos.length), [photos.length])
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [go, onClose])
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${name}: photos`} className="fixed inset-0 z-[95] flex flex-col bg-black/95 text-white"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (touch.current ?? 0); if (Math.abs(d) > 50) go(d < 0 ? 1 : -1) }}>
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-[0.9rem] text-white/75">{i + 1} / {photos.length}</p>
        <button type="button" onClick={onClose} aria-label="Close photos" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><X size={22} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-16">
        <AnimatePresence mode="wait">
          <motion.img key={i} {...big(photos[i])} width={1600} height={1000} alt={`${name}, photo ${i + 1}`} title={`${name}, photo ${i + 1}`} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="max-h-full max-w-full rounded-lg object-contain" />
        </AnimatePresence>
        {photos.length > 1 && <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:left-4"><ChevronLeft size={26} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:right-4"><ChevronRight size={26} /></button>
        </>}
      </div>
      {photos.length > 1 && (
        <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4">
          {photos.map((u, k) => (
            <button key={k} type="button" onClick={() => setI(k)} aria-label={`Photo ${k + 1}`} aria-current={k === i}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-md ring-2 transition ${k === i ? 'ring-gold-500' : 'opacity-55 ring-transparent hover:opacity-100'}`}>
              <img {...photo(u, { sizes: '80px', widths: [160] })} width={160} height={112} alt={`${name}, thumbnail ${k + 1}`} title={`${name}, thumbnail ${k + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body
  )
}

/* ---------------- small pieces ---------------- */

function Stepper({ label, value, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[0.95rem] font-semibold text-ink">{label}</span>
      <span className="flex items-center gap-2">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 disabled:opacity-35"><Minus size={15} /></button>
        <span className="w-6 text-center font-display text-[1.1rem] font-bold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 disabled:opacity-35"><Plus size={15} /></button>
      </span>
    </div>
  )
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-slate-200">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-[1.02rem] font-bold text-ink">
        {q}<ChevronDown size={19} className={`shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
          <p className="pb-4 text-slate-700 text-pretty whitespace-pre-line">{a}</p>
        </motion.div>}
      </AnimatePresence>
    </div>
  )
}

/* ---------------- quote request: goes into the CRM's Enquiries ---------------- */

function QuoteForm({ p, tier, adults, children, month, estimate }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', consent: false, website: '' })
  const [state, setState] = useState({ busy: false, ok: false, err: '' })
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const summary = `${p.name} (${p.nights}), ${tier} tier. Travellers: ${adults} adult${adults > 1 ? 's' : ''}${children ? ` + ${children} child${children > 1 ? 'ren' : ''}` : ''}. Travel: ${month || 'dates flexible'}.${estimate ? ` Estimate shown: ${inr(estimate)}.` : ''}`
  const send = async (e) => {
    e.preventDefault()
    setState({ busy: true, ok: false, err: '' })
    try {
      const r = await fetch('/api/enquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: f.name, phone: f.phone, email: f.email, consent: f.consent, website: f.website, topic: `Tour package: ${p.name}`.slice(0, 80), message: summary, page: `/packages/${p.id}` }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(j.error || 'Could not send. Please WhatsApp or call us.')
      setState({ busy: false, ok: true, err: '' })
    } catch (x) { setState({ busy: false, ok: false, err: x.message }) }
  }
  if (state.ok) {
    return (
      <div className="rounded-2xl bg-emerald-50 p-5 text-emerald-900">
        <p className="flex items-center gap-2 font-display text-[1.1rem] font-bold"><CheckCircle2 size={20} /> Request received</p>
        <p className="mt-1 text-[0.95rem]">Our Bengaluru desk will call you on {f.phone} with today's price and availability, usually within a few working hours.</p>
        <a href={waLink(`Hello Pro Tours, I just sent a quote request on your website. ${summary}`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4 w-full justify-center"><MessageCircle size={17} aria-hidden="true" /> Continue on WhatsApp</a>
      </div>
    )
  }
  const input = 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[1rem] text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
  return (
    <form onSubmit={send} className="grid gap-3">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} className="hidden" aria-hidden="true" />
      <label className="sr-only" htmlFor="q-name">Your name</label>
      <input id="q-name" className={input} required maxLength={80} placeholder="Your name" autoComplete="name" value={f.name} onChange={set('name')} />
      <label className="sr-only" htmlFor="q-phone">Mobile number</label>
      <input id="q-phone" className={input} required type="tel" inputMode="tel" maxLength={20} placeholder="Mobile / WhatsApp number" autoComplete="tel" value={f.phone} onChange={set('phone')} />
      <label className="sr-only" htmlFor="q-email">E-mail (optional)</label>
      <input id="q-email" className={input} type="email" maxLength={120} placeholder="E-mail (optional)" autoComplete="email" value={f.email} onChange={set('email')} />
      <label className="flex items-start gap-2 text-[0.82rem] text-slate-600"><input type="checkbox" className="mt-0.5 h-4 w-4" required checked={f.consent} onChange={set('consent')} /><span>Save my details so the team can contact me about this trip. <Link to="/privacy" className="underline">Privacy Policy</Link></span></label>
      {state.err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[0.88rem] font-semibold text-red-700">{state.err}</p>}
      <button className="btn btn-gold w-full justify-center" disabled={state.busy}>{state.busy ? <Loader2 size={18} className="animate-spin" /> : 'Request a free quote'}</button>
    </form>
  )
}

/* ---------------- the page ---------------- */

export default function PackageDetail() {
  const { id } = useParams()
  const all = usePackages()
  const p = all.find((x) => x.id === id)
  const [waited, setWaited] = useState(false)
  useEffect(() => { const t = setTimeout(() => setWaited(true), 4000); return () => clearTimeout(t) }, [id])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [id])
  // Title, description, canonical, social image and JSON-LD for this package, from its CRM data (App.jsx leaves package pages to this).
  useEffect(() => {
    const set = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val)
    if (!p) {
      if (waited) { document.title = 'Package not available | Pro Tours'; set('meta[name="robots"]', 'content', 'noindex, follow') }
      return undefined
    }
    const [title, desc] = metaForPackage(p)
    const url = canonicalFor(`/packages/${p.id}`)
    const img = ogImage(p.img)
    document.title = title
    set('meta[name="description"]', 'content', desc)
    set('link[rel="canonical"]', 'href', url)
    set('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1')
    for (const [sel, v] of [['meta[property="og:title"]', title], ['meta[property="og:description"]', desc], ['meta[property="og:url"]', url], ['meta[property="og:image"]', img],
      ['meta[name="twitter:title"]', title], ['meta[name="twitter:description"]', desc], ['meta[name="twitter:image"]', img]]) set(sel, 'content', v)
    const own = document.querySelector('script[type="application/ld+json"]')
    const el = own || Object.assign(document.createElement('script'), { type: 'application/ld+json' })
    const before = own?.textContent
    el.textContent = JSON.stringify(jsonLdForPackage(p))
    if (!own) document.head.appendChild(el)
    return () => { if (own) own.textContent = before; else el.remove() }
  }, [p, waited])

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
  return <PackageView key={p.id} p={p} others={all.filter((x) => x.id !== p.id).slice(0, 3)} />
}

function PackageView({ p, others }) {
  const iconFor = (text) => pickIcon(text, p.icons)
  const photos = useMemo(() => [...new Set([p.img, ...(p.gallery || [])])], [p])
  const priced = TIERS.filter((t) => p.tiers[t]?.price)
  const [tier, setTier] = useState(priced.includes('Deluxe') ? 'Deluxe' : priced[0] || 'Deluxe')
  const [viewer, setViewer] = useState(null)
  const [stop, setStop] = useState(0)
  const [openDays, setOpenDays] = useState(() => new Set([0]))
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [month, setMonth] = useState('')
  const [shared, setShared] = useState('')
  const [active, setActive] = useState('overview')
  const t = p.tiers[tier]
  const from = priced.length ? Math.min(...priced.map((x) => p.tiers[x].price)) : null
  const estimate = t.price ? t.price * (adults + children) : null
  const faqs = p.faqs?.length ? p.faqs : DEFAULT_FAQS
  const where = p.stops?.length ? p.stops.map((s) => s.name).join(' · ') : p.region
  const msg = `Hello Pro Tours and Travel Solutions, please share today's quote for ${p.name} — ${tier} tier (${p.nights}). Travellers: ${adults} adult${adults > 1 ? 's' : ''}${children ? ` + ${children} child${children > 1 ? 'ren' : ''}` : ''}. Travel: ${month || 'dates flexible'}.`

  const sections = [
    ['overview', 'Overview'],
    p.stops?.length ? ['route', 'Route'] : null,
    p.days?.length ? ['itinerary', 'Itinerary'] : null,
    ['tiers', 'Tiers & prices'],
    ['faqs', 'FAQs'],
    ['enquire', 'Enquire'],
  ].filter(Boolean)

  // highlight the section being read
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (seen) setActive(seen.target.id)
    }, { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach(([sid]) => { const el = document.getElementById(sid); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [p.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const jump = (sid) => { const el = document.getElementById(sid); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' }) }
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) { await navigator.share({ title: p.name, text: `${p.name} (${p.nights}) with Pro Tours`, url }); return }
      await navigator.clipboard.writeText(url); setShared('Link copied'); setTimeout(() => setShared(''), 2000)
    } catch { /* cancelled */ }
  }
  const months = useMemo(() => {
    const out = [], d = new Date()
    for (let k = 0; k < 12; k++) { const m = new Date(d.getFullYear(), d.getMonth() + k, 1); out.push(m.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })) }
    return out
  }, [])
  const toggleDay = (i) => setOpenDays((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })
  const allOpen = p.days?.length && openDays.size === p.days.length

  return (
    <article className="pb-24 lg:pb-0">
      {/* ---- photos ---- */}
      <div className="wrap pt-6 md:pt-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-[0.92rem] font-semibold text-slate-600">
          <Link to="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/packages" className="hover:underline">Tour packages</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">{p.name.split(' — ')[0]}</span>
        </nav>
        <div className={`relative mt-4 grid gap-2 overflow-hidden rounded-3xl ${photos.length >= 5 ? 'md:grid-cols-4 md:grid-rows-2' : ''} h-[52vh] max-h-[560px] min-h-[300px]`}>
          <button type="button" onClick={() => setViewer(0)} className={`group relative overflow-hidden ${photos.length >= 5 ? 'md:col-span-2 md:row-span-2' : ''}`} aria-label="Open photo gallery">
            <img {...big(photos[0])} width={1600} height={1000} alt={`${p.name}, ${p.region}`} title={`${p.name}, ${p.region}`} fetchPriority="high" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          </button>
          {photos.length >= 5 && photos.slice(1, 5).map((u, k) => (
            <button key={u} type="button" onClick={() => setViewer(k + 1)} className="group relative hidden overflow-hidden md:block" aria-label={`Open photo ${k + 2}`}>
              <img {...photo(u, { sizes: '25vw', widths: [480, 768] })} width={768} height={600} alt={`${p.name}, photo ${k + 2}`} title={`${p.name}, photo ${k + 2}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
            </button>
          ))}
          {photos.length > 1 && (
            <button type="button" onClick={() => setViewer(0)} className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[0.9rem] font-bold text-navy-950 shadow-lg hover:bg-white">
              <Images size={17} aria-hidden="true" /> View all {photos.length} photos
            </button>
          )}
        </div>
      </div>

      {/* ---- title ---- */}
      <header className="wrap mt-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 max-w-4xl">
            <p className="flex flex-wrap items-center gap-2 text-[0.88rem] font-semibold">
              <span className="rounded-md bg-navy-950 px-2.5 py-1 text-white">{p.nights}</span>
              {p.badge && <span className="rounded-md bg-gold-500 px-2.5 py-1 text-navy-950">{p.badge}</span>}
              <span className="inline-flex items-center gap-1 text-slate-600"><MapPin size={15} aria-hidden="true" />{where}</span>
            </p>
            <h1 className="mt-3 text-[clamp(1.9rem,4.2vw,3.1rem)] leading-[1.08] text-balance">{p.name}</h1>
          </div>
          <button type="button" onClick={share} className="btn btn-ghost !px-4 !py-2.5"><Share2 size={17} aria-hidden="true" /> {shared || 'Share'}</button>
        </div>
        {/* quick facts */}
        <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            [Moon, 'Duration', p.nights],
            [MapPin, 'Destinations', p.stops?.length ? `${p.stops.length} (${p.stops.map((s) => s.name).join(', ')})` : p.region],
            [Sun, 'Best time', p.bestTime || 'All year, ask us'],
            [Hotel, 'Starting from', from ? `${inr(from)} ${p.priceNote ? '' : 'per guest'}`.trim() : 'Price on request'],
          ].map(([Icon, k, v]) => (
            <div key={k} className="rounded-2xl border border-slate-200 bg-white p-4">
              <dt className="flex items-center gap-1.5 text-[0.75rem] font-bold tracking-wide text-slate-500 uppercase"><Icon size={14} aria-hidden="true" />{k}</dt>
              <dd className="mt-1 font-display text-[1.02rem] font-bold text-ink">{v}{k === 'Starting from' && from && p.priceNote && <span className="block text-[0.78rem] font-semibold text-slate-500">{p.priceNote}</span>}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ---- section tabs ---- */}
      <nav aria-label="Sections" className="sticky top-[74px] z-30 mt-8 border-y border-slate-200 bg-paper/95 backdrop-blur">
        <div className="wrap flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {sections.map(([sid, label]) => (
            <button key={sid} type="button" onClick={() => jump(sid)} aria-current={active === sid ? 'true' : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-[0.92rem] font-bold transition ${active === sid ? 'bg-navy-950 text-white' : 'text-slate-700 hover:bg-sand'}`}>{label}</button>
          ))}
        </div>
      </nav>

      <div className="wrap grid gap-12 py-10 lg:grid-cols-[1fr_23rem] lg:items-start">
        <div className="grid min-w-0 gap-14">
          {/* overview */}
          <section id="overview" className="scroll-mt-40">
            <p className={EYEBROW}>Overview</p>
            <p className="mt-3 text-[1.08rem] leading-relaxed text-slate-700 text-pretty">{p.desc}</p>
            {p.highlights?.length > 0 && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.highlights.map((h) => <li key={h} className="flex gap-3 rounded-2xl bg-sand/60 p-4">{(() => { const I = iconFor(h); return <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500 text-white"><I size={17} aria-hidden="true" /></span> })()}<span className="self-center font-semibold text-ink">{h}</span></li>)}
              </ul>
            )}
          </section>

          {/* route explorer */}
          {p.stops?.length > 0 && (
            <section id="route" className="scroll-mt-40">
              <p className={EYEBROW}>Route</p>
              <h2 className={H2}>Where you go</h2>
              <div className="mt-5 overflow-hidden rounded-3xl bg-navy-950 text-white">
                <ol className="flex items-center gap-2 overflow-x-auto px-5 py-6 [scrollbar-width:none]" aria-label="Destinations in order">
                  <li className="flex shrink-0 flex-col items-center gap-1 text-white/70"><span className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><PlaneLanding size={18} aria-hidden="true" /></span><span className="text-[0.75rem] font-semibold">Arrive</span></li>
                  {p.stops.map((s, i) => (
                    <li key={i} className="flex shrink-0 items-center gap-2">
                      <span aria-hidden="true" className="w-8 border-t-2 border-dashed border-white/30 md:w-12" />
                      <button type="button" onClick={() => setStop(i)} aria-pressed={stop === i}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${stop === i ? 'bg-gold-500 text-navy-950 shadow-lg' : 'bg-white/8 text-white ring-1 ring-white/15 hover:bg-white/15'}`}>
                        <span className={`grid h-9 w-9 place-items-center rounded-full font-display font-bold ${stop === i ? 'bg-navy-950 text-gold-400' : 'bg-white/15'}`}>{i + 1}</span>
                        <span><span className="block font-display text-[1.02rem] leading-tight font-bold">{s.name}</span>{s.nights && <span className={`flex items-center gap-1 text-[0.78rem] font-semibold ${stop === i ? 'text-navy-900/75' : 'text-white/65'}`}><BedDouble size={13} aria-hidden="true" />{s.nights}</span>}</span>
                      </button>
                    </li>
                  ))}
                  <li className="flex shrink-0 items-center gap-2"><span aria-hidden="true" className="w-8 border-t-2 border-dashed border-white/30 md:w-12" /><span className="flex flex-col items-center gap-1 text-white/70"><span className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><PlaneTakeoff size={18} aria-hidden="true" /></span><span className="text-[0.75rem] font-semibold">Depart</span></span></li>
                </ol>
                <AnimatePresence mode="wait">
                  <motion.div key={stop} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="m-2 mt-0 rounded-[1.25rem] bg-white p-5 text-ink md:p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <p className="flex items-center gap-2 font-display text-[1.3rem] font-bold"><MapPin size={20} className="text-brand-500" aria-hidden="true" />{p.stops[stop].name}</p>
                      {p.stops[stop].nights && <span className="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-[0.82rem] font-bold text-navy-900"><Moon size={13} aria-hidden="true" />{p.stops[stop].nights}</span>}
                      {p.stops[stop].hotel && <span className="inline-flex items-center gap-1 text-[0.88rem] text-slate-600"><Hotel size={14} aria-hidden="true" />{p.stops[stop].hotel}</span>}
                    </div>
                    {p.stops[stop].desc && <p className="mt-2 text-slate-700 text-pretty">{p.stops[stop].desc}</p>}
                    {p.stops[stop].activities?.length > 0 && (
                      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {p.stops[stop].activities.map((a) => { const I = iconFor(a); return (
                          <li key={a} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600"><I size={19} aria-hidden="true" /></span><span className="text-[0.93rem] font-semibold">{a}</span></li>
                        ) })}
                      </ul>
                    )}
                    {p.stops.length > 1 && <div className="mt-4 flex justify-between text-[0.88rem] font-bold">
                      {stop > 0 ? <button type="button" onClick={() => setStop(stop - 1)} className="inline-flex items-center gap-1 text-brand-500"><ChevronLeft size={16} aria-hidden="true" />{p.stops[stop - 1].name}</button> : <span />}
                      {stop < p.stops.length - 1 ? <button type="button" onClick={() => setStop(stop + 1)} className="inline-flex items-center gap-1 text-brand-500">Next: {p.stops[stop + 1].name}<ChevronRight size={16} aria-hidden="true" /></button> : <span />}
                    </div>}
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>
          )}

          {/* itinerary */}
          {p.days?.length > 0 && (
            <section id="itinerary" className="scroll-mt-40">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><p className={EYEBROW}>Itinerary</p><h2 className={H2}>Day by day</h2></div>
                <button type="button" onClick={() => setOpenDays(allOpen ? new Set() : new Set(p.days.map((_, i) => i)))} className="text-[0.92rem] font-bold text-brand-500 hover:underline">{allOpen ? 'Collapse all' : 'Expand all'}</button>
              </div>
              <ol className="relative mt-5 grid gap-3 before:absolute before:top-4 before:bottom-4 before:left-[1.05rem] before:w-0.5 before:bg-slate-200">
                {p.days.map((d, i) => {
                  const open = openDays.has(i)
                  const title = /^day\s*\d+\s*[:\-–]?\s*/i.test(d.title) ? d.title.replace(/^day\s*\d+\s*[:\-–]?\s*/i, '') : d.title
                  return (
                    <li key={i} className="relative pl-12">
                      <span className={`absolute top-3 left-0 grid h-[2.2rem] w-[2.2rem] place-items-center rounded-full font-display text-[0.85rem] font-bold ${open ? 'bg-brand-500 text-white' : 'bg-white text-brand-600 ring-2 ring-slate-200'}`}>{(() => { const I = iconFor(d.title + ' ' + (d.details || '')); return <I size={16} aria-hidden="true" /> })()}</span>
                      <div className="rounded-2xl border border-slate-200 bg-white">
                        <button type="button" aria-expanded={open} onClick={() => toggleDay(i)} className="flex w-full items-center justify-between gap-3 p-4 text-left">
                          <span><span className="block text-[0.75rem] font-bold tracking-wide text-slate-500 uppercase">Day {i + 1}</span><span className="font-display text-[1.04rem] font-bold text-ink">{title}</span></span>
                          <ChevronDown size={19} className={`shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {open && d.details && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                            <p className="px-4 pb-4 text-slate-700 text-pretty">{d.details}</p>
                          </motion.div>}
                        </AnimatePresence>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </section>
          )}

          {/* tiers */}
          <section id="tiers" className="scroll-mt-40">
            <p className={EYEBROW}>Tiers & prices</p>
            <h2 className={H2}>Choose your comfort level</h2>
            <div role="radiogroup" aria-label="Tier" className="mt-5 grid gap-3 md:grid-cols-3">
              {TIERS.map((x) => {
                const tt = p.tiers[x], Icon = TIER_ICON[x], on = tier === x
                return (
                  <button key={x} type="button" role="radio" aria-checked={on} onClick={() => setTier(x)}
                    className={`flex flex-col rounded-2xl border-2 p-5 text-left transition ${on ? 'border-brand-500 bg-white shadow-lg ring-4 ring-brand-500/10' : 'border-slate-200 bg-white hover:border-slate-400'}`}>
                    <span className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display text-[1.05rem] font-bold text-ink"><Icon size={17} className="text-gold-600" aria-hidden="true" />{x}</span>
                      <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${on ? 'border-brand-500 bg-brand-500' : 'border-slate-300'}`}>{on && <Check size={12} strokeWidth={4} className="text-white" />}</span>
                    </span>
                    <span className="mt-3 font-display text-[1.5rem] font-bold text-navy-950">{tt.price ? inr(tt.price) : 'On request'}</span>
                    <span className="text-[0.8rem] text-slate-500">{tt.price ? p.priceNote || 'per guest' : 'we quote for your dates'}</span>
                    <span className="mt-3 text-[0.9rem] font-semibold text-ink">{tt.hotel}</span>
                    <ul className="mt-2 grid gap-1.5 text-[0.88rem] text-slate-700">{tt.inc.map((i) => { const I = iconFor(i); return <li key={i} className="flex gap-2"><I size={15} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />{i}</li> })}</ul>
                  </button>
                )
              })}
            </div>
            {p.exc?.length > 0 && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-display font-bold text-ink">Not included</p>
                <ul className="mt-2 grid gap-1.5 text-[0.93rem] text-slate-600 sm:grid-cols-2">{p.exc.map((x) => <li key={x} className="flex gap-2"><X size={15} className="mt-1 shrink-0 text-slate-400" aria-hidden="true" />{x}</li>)}</ul>
              </div>
            )}
            {p.notes && <p className="mt-4 rounded-2xl bg-sand/70 p-5 text-[0.95rem] whitespace-pre-line text-pretty"><strong>Good to know:</strong> {p.notes}</p>}
          </section>

          {/* faqs */}
          <section id="faqs" className="scroll-mt-40">
            <p className={EYEBROW}>FAQs</p>
            <h2 className={H2}>Questions travellers ask</h2>
            <div className="mt-3 border-t border-slate-200">{faqs.map((f) => <Faq key={f.q} q={f.q} a={f.a} />)}</div>
          </section>
        </div>

        {/* ---- planner + quote (sidebar) ---- */}
        <aside id="enquire" className="scroll-mt-40 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-[9.5rem]">
          <p className="text-[0.78rem] font-bold tracking-wide text-slate-500 uppercase">Plan your trip</p>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-sand p-1">
            {TIERS.map((x) => <button key={x} type="button" aria-pressed={tier === x} onClick={() => setTier(x)} className={`rounded-lg py-2 text-[0.85rem] font-bold ${tier === x ? 'bg-navy-950 text-white' : 'text-navy-900'}`}>{x}</button>)}
          </div>
          <p className="mt-4 font-display text-[1.7rem] leading-none font-bold text-navy-950">{t.price ? inr(t.price) : 'On request'}</p>
          <p className="mt-1 text-[0.82rem] text-slate-500">{t.price ? p.priceNote || 'per guest' : 'Tell us your dates for a price'}</p>
          <div className="mt-5 grid gap-3 border-t border-slate-200 pt-4">
            <Stepper label="Adults" value={adults} min={1} max={20} onChange={setAdults} />
            <Stepper label="Children" value={children} min={0} max={10} onChange={setChildren} />
            <label className="grid gap-1 text-[0.95rem] font-semibold text-ink"><span className="flex items-center gap-1.5"><CalendarDays size={16} aria-hidden="true" />Travel month</span>
              <select value={month} onChange={(e) => setMonth(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-[1rem] font-normal">
                <option value="">Flexible</option>{months.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
          </div>
          {estimate && (
            <div className="mt-4 rounded-2xl bg-navy-950 p-4 text-white">
              <p className="text-[0.8rem] text-white/70">Estimated total for {adults + children} guest{adults + children > 1 ? 's' : ''}</p>
              <p className="font-display text-[1.5rem] font-bold">{inr(estimate)}</p>
              <p className="text-[0.75rem] text-white/60">Indicative only. Children, single rooms and dates change the final price.</p>
            </div>
          )}
          <div className="mt-5"><QuoteForm p={p} tier={tier} adults={adults} children={children} month={month} estimate={estimate} /></div>
          {GUIDES[p.id] && <p className="mt-4 text-[0.9rem]"><Link to={guidePath(p.id)} className="font-bold text-brand-500 hover:underline">{guideLabel(GUIDES[p.id])} travel guide: best time, tips, FAQs →</Link></p>}
          {routeForPackage(p.id) && <p className="mt-2 text-[0.9rem]"><Link to={routePath(routeForPackage(p.id))} className="font-bold text-brand-500 hover:underline">Flights from Bengaluru to {routeForPackage(p.id).city} →</Link></p>}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa !px-3 justify-center"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            <a href={`tel:${BIZ.phone}`} className="btn btn-ghost !px-3 justify-center"><Phone size={16} aria-hidden="true" /> Call</a>
          </div>
        </aside>
      </div>

      {/* ---- more holidays ---- */}
      {others.length > 0 && (
        <section className="border-t border-slate-200 bg-sand/40 py-12">
          <div className="wrap">
            <h2 className={H2}>More holidays</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((o) => {
                const oi = cardImg(o), op = TIERS.map((x) => o.tiers[x]?.price).filter(Boolean)
                return (
                  <li key={o.id}>
                    <Link to={`/packages/${o.id}`} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white">
                      <span className="block aspect-[16/10] overflow-hidden"><img {...oi} title={oi.alt} width={1080} height={675} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></span>
                      <span className="block p-4">
                        <span className="block text-[0.82rem] font-semibold text-slate-500">{o.nights} · {o.region}</span>
                        <span className="mt-1 block font-display text-[1.08rem] font-bold text-ink group-hover:text-brand-600">{o.name}</span>
                        {op.length > 0 && <span className="mt-1 block text-[0.88rem] font-semibold text-navy-900">From {inr(Math.min(...op))}</span>}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ---- phones: price + enquire always reachable ---- */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.25)] lg:hidden">
        <div className="min-w-0"><p className="text-[0.72rem] text-slate-500">{tier}{t.price ? ` · ${p.priceNote || 'per guest'}` : ''}</p><p className="font-display text-[1.2rem] leading-tight font-bold text-navy-950">{t.price ? inr(t.price) : 'Price on request'}</p></div>
        <button type="button" onClick={() => jump('enquire')} className="btn btn-gold !px-5 !py-2.5">Get a quote</button>
      </div>

      {viewer !== null && <Lightbox photos={photos} start={viewer} name={p.name} onClose={() => setViewer(null)} />}
    </article>
  )
}
