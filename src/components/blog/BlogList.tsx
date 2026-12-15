'use client'

/* eslint-disable @next/next/no-img-element */
// Place at: src/components/blog/BlogList.tsx
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Icon } from './Icon'

export type BlogItem = {
  slug: string
  title: string
  excerpt: string
  category: string
  tags: string[]
  cover: string | null
  date: string
  ts: number
  mins: number
  search: string
}

const PAGE = 9
const SAVED_KEY = 'vedoxa_blog_saved_v1'
const READ_KEY = 'vedoxa_blog_read_v1'
const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
const SHADOW = 'shadow-[0_20px_50px_-32px_rgba(2,132,199,0.45)]'

type Sort = 'new' | 'old' | 'short' | 'long'

/* ---------- Inline Helper Icons (No extra dependency) ---------- */

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

function BookmarkIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function CheckSmallIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

/* ---------- Utility Helpers ---------- */

function normCat(c?: string): string {
  const clean = (c || '').trim()
  return clean || 'General'
}

function toIsoDate(ts: number): string | undefined {
  if (!Number.isFinite(ts) || ts <= 0) return undefined
  try {
    return new Date(ts).toISOString()
  } catch {
    return undefined
  }
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function HighlightText({ text, tokens }: { text: string; tokens: string[] }) {
  if (!text || tokens.length === 0) return <>{text}</>
  const pattern = tokens.map(escapeRegExp).filter(Boolean).join('|')
  if (!pattern) return <>{text}</>

  const re = new RegExp(`(${pattern})`, 'gi')
  const parts = text.split(re)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-amber-100 px-0.5 text-slate-950">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  )
}

/* ---------- Subcomponents ---------- */

function Cover({ item, priority = false }: { item: BlogItem; priority?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setImgFailed(false)
  }, [item.cover])

  if (item.cover && !imgFailed) {
    return (
      <img
        src={item.cover}
        alt={item.title || 'Vedoxa Blog Cover'}
        width={1280}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onError={() => setImgFailed(true)}
        className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className="grid aspect-[16/9] w-full place-items-center bg-gradient-to-br from-sky-100 via-sky-50 to-sky-200 text-sky-500"
    >
      <Icon name="book" size={40} />
    </div>
  )
}

function Meta({ item, isRead }: { item: BlogItem; isRead: boolean }) {
  const iso = toIsoDate(item.ts)
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
      {item.date && (
        <time dateTime={iso} className="inline-flex items-center gap-1">
          <Icon name="calendar" size={12} />
          {item.date}
        </time>
      )}
      <span className="inline-flex items-center gap-1">
        <Icon name="clock" size={12} />
        {Math.max(1, Number(item.mins) || 1)} min
      </span>
      {isRead && (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
          <CheckSmallIcon />
          Padha hua
        </span>
      )}
    </div>
  )
}

/* ---------- Main Component ---------- */

export default function BlogList({
  items,
  failed = false,
  siteUrl = 'https://vedoxa.shop',
}: {
  items: BlogItem[]
  failed?: boolean
  siteUrl?: string
}) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const hydratedRef = useRef(false)

  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [activeTag, setActiveTag] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [sort, setSort] = useState<Sort>('new')
  const [visible, setVisible] = useState(PAGE)

  const [savedSlugs, setSavedSlugs] = useState<string[]>([])
  const [readSlugs, setReadSlugs] = useState<string[]>([])

  // Load saved/read state & URL query filters safely on client mount
  useEffect(() => {
    try {
      const rawSaved = localStorage.getItem(SAVED_KEY)
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved)
        if (Array.isArray(parsed)) setSavedSlugs(parsed.filter((s) => typeof s === 'string'))
      }
      const rawRead = localStorage.getItem(READ_KEY)
      if (rawRead) {
        const parsed = JSON.parse(rawRead)
        if (Array.isArray(parsed)) setReadSlugs(parsed.filter((s) => typeof s === 'string'))
      }
    } catch {
      // Ignore storage errors in private mode
    }

    try {
      const params = new URLSearchParams(window.location.search)
      const qParam = params.get('q')
      const cParam = params.get('cat')
      const tParam = params.get('tag')
      const sParam = params.get('sort') as Sort | null
      const savedParam = params.get('saved')

      if (qParam) setQuery(qParam)
      if (cParam) setCat(cParam)
      if (tParam) setActiveTag(tParam)
      if (sParam && ['new', 'old', 'short', 'long'].includes(sParam)) setSort(sParam)
      if (savedParam === '1') setOnlySaved(true)
    } catch {
      // Ignore URL parsing issues
    }

    hydratedRef.current = true
  }, [])

  // Sync active filters to URL without page reload (preserves Back-button state)
  useEffect(() => {
    if (!hydratedRef.current) return
    try {
      const params = new URLSearchParams()
      if (query.trim()) params.set('q', query.trim())
      if (cat !== 'all') params.set('cat', cat)
      if (activeTag) params.set('tag', activeTag)
      if (sort !== 'new') params.set('sort', sort)
      if (onlySaved) params.set('saved', '1')

      const qs = params.toString()
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`
      window.history.replaceState(null, '', nextUrl)
    } catch {
      // Ignore history API errors
    }
  }, [query, cat, activeTag, sort, onlySaved])

  // Press "/" anywhere to jump to search
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target as HTMLElement | null
      const tag = el?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el?.isContentEditable) return
      e.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const savedSet = useMemo(() => new Set(savedSlugs), [savedSlugs])
  const readSet = useMemo(() => new Set(readSlugs), [readSlugs])

  function toggleSave(slug: string) {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev]
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  function markRead(slug: string) {
    setReadSlugs((prev) => {
      if (prev.includes(slug)) return prev
      const next = [slug, ...prev].slice(0, 150)
      try {
        localStorage.setItem(READ_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  // Normalized categories with counts
  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of items) {
      const c = normCat(p.category)
      counts.set(c, (counts.get(c) || 0) + 1)
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])
  }, [items])

  // Top popular tags from items
  const popularTags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of items) {
      if (!Array.isArray(p.tags)) continue
      for (const raw of p.tags) {
        const clean = raw.trim()
        if (!clean || clean.length > 28) continue
        counts.set(clean, (counts.get(clean) || 0) + 1)
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
  }, [items])

  const savedCount = useMemo(
    () => items.reduce((acc, p) => acc + (savedSet.has(p.slug) ? 1 : 0), 0),
    [items, savedSet]
  )

  const searchTokens = useMemo(
    () =>
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [query]
  )

  const filtered = useMemo(() => {
    const activeTagLower = activeTag.toLowerCase()
    const list = items.filter((p) => {
      if (onlySaved && !savedSet.has(p.slug)) return false
      if (cat !== 'all' && normCat(p.category) !== cat) return false
      if (activeTag) {
        const hasTag = Array.isArray(p.tags) && p.tags.some((t) => t.trim().toLowerCase() === activeTagLower)
        if (!hasTag) return false
      }
      if (searchTokens.length > 0) {
        const haystack = (
          p.search ||
          `${p.title} ${p.excerpt} ${p.category} ${(p.tags || []).join(' ')}`
        ).toLowerCase()
        if (!searchTokens.every((tok) => haystack.includes(tok))) return false
      }
      return true
    })

    return list.sort((a, b) => {
      const tsA = Number(a.ts) || 0
      const tsB = Number(b.ts) || 0
      const mA = Number(a.mins) || 0
      const mB = Number(b.mins) || 0
      if (sort === 'old') return tsA - tsB
      if (sort === 'short') return mA - mB || tsB - tsA
      if (sort === 'long') return mB - mA || tsB - tsA
      return tsB - tsA
    })
  }, [items, cat, activeTag, onlySaved, savedSet, searchTokens, sort])

  // SEO JSON-LD Structured Data (ItemList for Google Rich Discovery)
  const jsonLd = useMemo(() => {
    if (items.length === 0) return null
    const base = siteUrl.replace(/\/+$/, '')
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Vedoxa Blog Articles',
      numberOfItems: items.length,
      itemListElement: items.slice(0, 50).map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${base}/blog/${encodeURIComponent(item.slug)}`,
        name: item.title,
        ...(item.cover ? { image: item.cover } : {}),
      })),
    }
  }, [items, siteUrl])

  const filtersActive = Boolean(query.trim()) || cat !== 'all' || Boolean(activeTag) || onlySaved || sort !== 'new'
  const showFeatured = !filtersActive && filtered.length > 1
  const featured = showFeatured ? filtered[0] : null
  const rest = showFeatured ? filtered.slice(1) : filtered
  const shown = rest.slice(0, visible)
  const hiddenForCrawlers = rest.slice(visible)
  const remaining = rest.length - shown.length

  function pickCat(c: string) {
    setCat(c)
    setOnlySaved(false)
    setVisible(PAGE)
  }

  function pickTag(t: string) {
    setActiveTag((prev) => (prev === t ? '' : t))
    setVisible(PAGE)
  }

  function onQuery(v: string) {
    setQuery(v)
    setVisible(PAGE)
  }

  function reset() {
    setQuery('')
    setCat('all')
    setActiveTag('')
    setOnlySaved(false)
    setSort('new')
    setVisible(PAGE)
  }

  function surprise() {
    const pool = filtered.length > 0 ? filtered : items
    if (!pool.length) return
    const unreadPool = pool.filter((p) => !readSet.has(p.slug))
    const finalPool = unreadPool.length > 0 ? unreadPool : pool
    const p = finalPool[Math.floor(Math.random() * finalPool.length)]
    markRead(p.slug)
    router.push(`/blog/${encodeURIComponent(p.slug)}`)
  }

  if (items.length === 0) {
    return (
      <div className={`rounded-3xl border border-sky-100 bg-white p-8 text-center ${SHADOW}`}>
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sky-100 text-sky-600">
          <Icon name="book" size={28} />
        </div>
        <p className="mt-4 text-lg font-bold text-slate-900">
          {failed ? 'Lekh abhi load nahi ho paye' : 'Pehla lekh jald aayega'}
        </p>
        <p className="mt-1 text-slate-600">
          {failed ? 'Thodi der baad page dobara kholein.' : 'Tab tak library dekhein.'}
        </p>
        <Link
          href="/"
          className={`mt-5 inline-flex items-center gap-2 rounded-full bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 ${FOCUS}`}
        >
          Library dekhein
          <Icon name="arrowRight" size={15} />
        </Link>
      </div>
    )
  }

  const CardHeading = featured ? 'h3' : 'h2'

  return (
    <div>
      {/* SEO: Structured Data for Blog Collection */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Search */}
      <div role="search" className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sky-600">
          <SearchIcon />
        </span>
        <input
          ref={inputRef}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onQuery('')
          }}
          aria-label="Lekh khojein"
          placeholder="Lekh khojein: mindset, paisa, dhyan…"
          className="w-full rounded-2xl border border-sky-200 bg-white py-3.5 pl-12 pr-14 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              onQuery('')
              inputRef.current?.focus()
            }}
            aria-label="Khoj saaf karein"
            className={`absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-sky-100 text-sky-700 hover:bg-sky-200 ${FOCUS}`}
          >
            <CloseIcon />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-700 sm:block">
            /
          </kbd>
        )}
      </div>

      {/* Category chips */}
      {(categories.length > 1 || savedCount > 0) && (
        <div
          role="group"
          aria-label="Category chunein"
          className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {[['all', items.length] as [string, number], ...categories].map(([name, count]) => {
            const active = !onlySaved && cat === name
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => pickCat(name)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${FOCUS} ${
                  active
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-700'
                }`}
              >
                {name === 'all' ? 'Sabhi' : name}
                <span className={`text-xs ${active ? 'text-sky-100' : 'text-slate-400'}`}>{count}</span>
              </button>
            )
          })}

          {savedCount > 0 && (
            <button
              type="button"
              aria-pressed={onlySaved}
              onClick={() => {
                setOnlySaved((v) => !v)
                setVisible(PAGE)
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${FOCUS} ${
                onlySaved
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-amber-200 bg-amber-50/70 text-amber-800 hover:border-amber-400'
              }`}
            >
              <BookmarkIcon filled={onlySaved} />
              Saved
              <span className={`text-xs ${onlySaved ? 'text-amber-100' : 'text-amber-600'}`}>{savedCount}</span>
            </button>
          )}
        </div>
      )}

      {/* Popular Tags quick strip */}
      {popularTags.length > 0 && (
        <div
          role="group"
          aria-label="Popular topics"
          className="-mx-4 mt-2.5 flex items-center gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          <span className="shrink-0 text-xs font-semibold text-slate-400">Topics:</span>
          {popularTags.map(([tagName]) => {
            const active = activeTag === tagName
            return (
              <button
                key={tagName}
                type="button"
                aria-pressed={active}
                onClick={() => pickTag(tagName)}
                className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${FOCUS} ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                }`}
              >
                #{tagName}
              </button>
            )
          })}
        </div>
      )}

      {/* Toolbar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-medium text-slate-600">
          {filtered.length} lekh
          {activeTag && (
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
              #{activeTag}
              <button
                type="button"
                onClick={() => setActiveTag('')}
                aria-label="Tag filter hatayein"
                className="ml-0.5 hover:text-sky-300"
              >
                ×
              </button>
            </span>
          )}
          {filtersActive && (
            <button
              type="button"
              onClick={reset}
              className={`ml-3 rounded-full text-sky-700 underline underline-offset-2 hover:text-sky-900 ${FOCUS}`}
            >
              Filter hatayein
            </button>
          )}
        </p>
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as Sort)
              setVisible(PAGE)
            }}
            aria-label="Lekh ka kram"
            className={`rounded-full border border-sky-200 bg-white py-2 pl-4 pr-8 text-sm font-semibold text-slate-700 ${FOCUS}`}
          >
            <option value="new">Naye pehle</option>
            <option value="old">Purane pehle</option>
            <option value="short">Jaldi padhein (Chhote)</option>
            <option value="long">Gehre lekh (Lambe)</option>
          </select>
          <button
            type="button"
            onClick={surprise}
            className={`inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-400 hover:text-sky-700 ${FOCUS}`}
          >
            <Icon name="sparkles" size={15} className="text-sky-600" />
            Koi ek lekh
          </button>
        </div>
      </div>

      {/* Featured */}
      {featured && (
        <article className={`vx-card group relative mt-5 overflow-hidden rounded-3xl border border-sky-100 bg-white ${SHADOW}`}>
          <button
            type="button"
            onClick={() => toggleSave(featured.slug)}
            aria-label={savedSet.has(featured.slug) ? 'Bookmark hatayein' : 'Baad mein padhne ke liye save karein'}
            aria-pressed={savedSet.has(featured.slug)}
            title={savedSet.has(featured.slug) ? 'Saved' : 'Save karein'}
            className={`absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full shadow-sm backdrop-blur transition-colors ${FOCUS} ${
              savedSet.has(featured.slug)
                ? 'bg-amber-500 text-white'
                : 'bg-white/90 text-slate-700 hover:bg-white hover:text-sky-700'
            }`}
          >
            <BookmarkIcon filled={savedSet.has(featured.slug)} />
          </button>

          <Link
            href={`/blog/${encodeURIComponent(featured.slug)}`}
            onClick={() => markRead(featured.slug)}
            className={`block ${FOCUS}`}
          >
            <div className="relative overflow-hidden">
              <Cover item={featured} priority />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-sky-800 shadow-sm">
                <Icon name="sparkles" size={13} />
                Naya lekh
              </span>
            </div>
            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                  <Icon name="tag" size={12} />
                  {normCat(featured.category)}
                </span>
                {Array.isArray(featured.tags) &&
                  featured.tags.slice(0, 3).map((tg) => (
                    <span key={tg} className="text-xs font-medium text-slate-400">
                      #{tg}
                    </span>
                  ))}
              </div>
              <h2 className="vx-display mt-3 text-xl font-extrabold leading-snug text-slate-900 [text-wrap:balance] group-hover:text-sky-800 sm:text-3xl">
                {featured.title}
              </h2>
              {featured.excerpt && (
                <p className="mt-2 line-clamp-3 text-base leading-7 text-slate-600">{featured.excerpt}</p>
              )}
              <div className="mt-4 flex items-center justify-between gap-3">
                <Meta item={featured} isRead={readSet.has(featured.slug)} />
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700">
                  Padhein
                  <Icon name="arrowRight" size={15} />
                </span>
              </div>
            </div>
          </Link>
        </article>
      )}

      {/* Grid */}
      {shown.length > 0 ? (
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => {
            const isSaved = savedSet.has(p.slug)
            const isRead = readSet.has(p.slug)
            return (
              <li key={p.slug} className="flex">
                <article className="vx-card group relative flex w-full flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white transition-colors hover:border-sky-300">
                  <button
                    type="button"
                    onClick={() => toggleSave(p.slug)}
                    aria-label={isSaved ? 'Bookmark hatayein' : 'Baad mein padhne ke liye save karein'}
                    aria-pressed={isSaved}
                    title={isSaved ? 'Saved' : 'Save karein'}
                    className={`absolute right-2.5 top-2.5 z-10 grid h-8 w-8 place-items-center rounded-full shadow-sm backdrop-blur transition-colors ${FOCUS} ${
                      isSaved
                        ? 'bg-amber-500 text-white'
                        : 'bg-white/90 text-slate-600 hover:bg-white hover:text-sky-700'
                    }`}
                  >
                    <BookmarkIcon filled={isSaved} />
                  </button>

                  <Link
                    href={`/blog/${encodeURIComponent(p.slug)}`}
                    onClick={() => markRead(p.slug)}
                    className={`flex h-full flex-col ${FOCUS}`}
                  >
                    <div className="overflow-hidden">
                      <Cover item={p} />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <span className="inline-flex w-fit items-center rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                        {normCat(p.category)}
                      </span>
                      <CardHeading className="vx-display mt-2 line-clamp-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-800">
                        <HighlightText text={p.title} tokens={searchTokens} />
                      </CardHeading>
                      {p.excerpt && (
                        <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-slate-600">
                          <HighlightText text={p.excerpt} tokens={searchTokens} />
                        </p>
                      )}
                      {Array.isArray(p.tags) && p.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {p.tags.slice(0, 2).map((tg) => (
                            <span
                              key={tg}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                            >
                              #{tg}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                        <Meta item={p} isRead={isRead} />
                        <Icon name="arrowRight" size={15} className="shrink-0 text-sky-600 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </Link>
                </article>
              </li>
            )
          })}
        </ul>
      ) : (
        !featured && (
          <div className={`mt-5 rounded-3xl border border-sky-100 bg-white p-8 text-center ${SHADOW}`}>
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-sky-600">
              <SearchIcon />
            </div>
            <p className="mt-3 text-lg font-bold text-slate-900">
              {onlySaved ? 'Abhi koi lekh saved nahi hai' : 'Is khoj se koi lekh nahi mila'}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {onlySaved
                ? 'Kisi bhi lekh ke bookmark icon par click karke use save karein.'
                : 'Doosra shabd try karein ya filter hata dein.'}
            </p>
            <button
              type="button"
              onClick={reset}
              className={`mt-4 inline-flex items-center rounded-full bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 ${FOCUS}`}
            >
              Sabhi lekh dekhein
            </button>
          </div>
        )
      )}

      {remaining > 0 && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-xs font-medium text-slate-500">
            {shown.length + (featured ? 1 : 0)} / {filtered.length} lekh dikh rahe hain
          </p>
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className={`inline-flex items-center gap-2 rounded-full border border-sky-300 bg-white px-6 py-3 text-sm font-bold text-sky-800 transition-colors hover:bg-sky-50 ${FOCUS}`}
          >
            Aur lekh dikhayein ({remaining})
          </button>
        </div>
      )}

      {/* SEO: Googlebot aur search crawlers ke liye bache hue sabhi blogs ke direct links */}
      {hiddenForCrawlers.length > 0 && (
        <nav aria-label="More blog articles" className="sr-only">
          <ul>
            {hiddenForCrawlers.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${encodeURIComponent(p.slug)}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}
