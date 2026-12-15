/* eslint-disable @next/next/no-img-element */
// Place at: src/app/blog/[slug]/page.tsx
import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import ArticleContent, { CopyLinkButton } from '../../../components/blog/ArticleContent'
import NativeShareButton from '../../../components/blog/NativeShareButton'
import { Icon, LogoMark, type IconName } from '../../../components/blog/Icon'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://vedoxa.shop')
  .replace('://www.vedoxa.shop', '://vedoxa.shop')
  .replace(/\/+$/, '')
const SITE_NAME = 'Vedoxa Premium Library'

export const revalidate = 600

type Props = { params: Promise<{ slug: string }> }

type Post = {
  id?: string | number
  slug: string
  title: string
  description?: string | null
  content?: string | null
  category?: string | null
  tags?: string[] | string | null
  cover_image?: string | null
  published_at?: string | null
  created_at?: string | null
  updated_at?: string | null
}

type Book = {
  id: string | number
  slug?: string | null
  title: string
  cover_path?: string | null
  base_price?: number | string | null
  discount?: number | string | null
  final_price?: number | string | null
  pages?: number | string | null
}

type PostLink = { slug: string; title: string }

const BOOK_COLS = 'id, slug, title, cover_path, base_price, discount, final_price, pages'
const RELATED_COLS = 'id, slug, title, description, cover_image, category, tags, published_at, created_at'

/* ───────────────────────────── Data & Slug helpers ───────────────────────────── */

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    console.error('[blog] Supabase env vars missing (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY)')
    return null
  }
  return createClient(url, key, { auth: { persistSession: false } })
}

type Supa = NonNullable<ReturnType<typeof getSupabase>>

function liveOr() {
  return `published_at.is.null,published_at.lte.${new Date().toISOString()}`
}

function slugifyText(input?: string | null): string {
  if (!input) return ''
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/['"“”‘’`~!@#$%^&*()+=[\]{};:\\|,.<>/?]+/g, ' ')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function isRandomId(value?: string | null): boolean {
  if (!value) return true
  const v = String(value).trim()
  return /^(book|post)-[a-f0-9]{6,}$/i.test(v) || /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(v)
}

function getPostSlug(p: Pick<Post, 'id' | 'slug' | 'title'>): string {
  const raw = p.slug ? String(p.slug).trim() : ''
  if (raw && !isRandomId(raw)) return raw
  const fromTitle = slugifyText(p.title)
  return fromTitle || raw || (p.id ? String(p.id) : '')
}

function getBookSlug(b: Book): string {
  const rawSlug = b.slug ? String(b.slug).trim() : ''
  if (rawSlug && !isRandomId(rawSlug)) return rawSlug
  const fromTitle = slugifyText(b.title)
  return fromTitle || rawSlug || String(b.id)
}

function bookCoverUrl(coverPath?: string | null) {
  if (!coverPath) return null
  const clean = String(coverPath).trim()
  if (/^https?:\/\//i.test(clean)) return clean
  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/+$/, '')
  if (!base) return null
  return `${base}/storage/v1/object/public/books-covers/${clean.replace(/^\/+/, '')}`
}

function mediaUrl(value?: string | null) {
  if (!value) return null
  const clean = String(value).trim()
  return /^https?:\/\//i.test(clean) || clean.startsWith('/') ? clean : null
}

function absoluteUrl(value: string) {
  return value.startsWith('/') ? `${SITE_URL}${value}` : value
}

function postUrl(slug: string) {
  return `${SITE_URL}/blog/${encodeURIComponent(slug)}`
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function toIsoDate(value?: string | null): string | undefined {
  if (!value) return undefined
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
}

function formatDate(value?: string | null) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  try {
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    })
  } catch {
    return ''
  }
}

function formatPrice(value: unknown) {
  if (value === null || value === undefined || value === '') return ''
  const n = Number(value)
  if (Number.isNaN(n)) return `₹${String(value)}`
  if (n <= 0) return 'Free'
  return `₹${n.toLocaleString('en-IN')}`
}

function getBookPricing(b: Book) {
  const finalNum = Number(b.final_price)
  const baseNum = Number(b.base_price)
  const hasDiscount =
    Number.isFinite(finalNum) &&
    Number.isFinite(baseNum) &&
    baseNum > finalNum &&
    finalNum > 0
  const pct = hasDiscount ? Math.round(((baseNum - finalNum) / baseNum) * 100) : 0
  return {
    finalLabel: formatPrice(b.final_price),
    baseLabel: hasDiscount ? formatPrice(b.base_price) : '',
    discountPct: pct >= 5 ? pct : 0,
    finalNum: Number.isFinite(finalNum) ? finalNum : undefined,
  }
}

function shorten(text: string, max: number) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  return clean.length > max ? clean.slice(0, max - 1).trimEnd() + '…' : clean
}

function plainText(md: string) {
  return String(md || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^(💬|👉)\s*/gm, '')
    .replace(/^([-•*]|\d+[.)])\s+/gm, '')
    .replace(/^---+$/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function countWords(text: string) {
  return String(text || '').trim().split(/\s+/).filter(Boolean).length
}

function parseTags(value: unknown): string[] {
  const list = Array.isArray(value) ? value : String(value || '').split(',')
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of list) {
    const clean = String(raw).trim()
    const key = clean.toLowerCase()
    if (clean && !seen.has(key)) {
      seen.add(key)
      out.push(clean)
    }
    if (out.length >= 12) break
  }
  return out
}

function extractBookKeys(content: string): string[] {
  const keys: string[] = []
  const re = /\/book\/([^\s)"']+)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(content || '')) !== null) {
    const cleanKey = safeDecode(m[1]).replace(/\/+$/, '')
    if (cleanKey && !keys.includes(cleanKey)) keys.push(cleanKey)
  }
  return keys
}

// Auto-extract FAQ Q&A pairs from markdown headings ending with "?" for FAQPage SEO Schema
function extractFaqs(content: string): { question: string; answer: string }[] {
  if (!content) return []
  const lines = content.split(/\r?\n/)
  const faqs: { question: string; answer: string }[] = []

  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].trim().match(/^#{2,3}\s+(.+\?)\s*$/)
    if (!match) continue
    const question = plainText(match[1])
    if (question.length < 10) continue

    const answerLines: string[] = []
    for (let j = i + 1; j < lines.length; j++) {
      const l = lines[j].trim()
      if (/^#{1,6}\s+/.test(l)) break
      if (!l) {
        if (answerLines.length > 0) break
        continue
      }
      answerLines.push(l)
      if (answerLines.join(' ').length > 360) break
    }

    const answer = shorten(plainText(answerLines.join(' ')), 320)
    if (answer.length >= 25) {
      faqs.push({ question, answer })
    }
    if (faqs.length >= 5) break
  }

  return faqs
}

// Real DB / network failure => throw (after one retry), so a temporary outage is never cached as a 404
const getPost = cache(async (param: string): Promise<Post | null> => {
  const supabase = getSupabase()
  if (!supabase) return null

  const slug = safeDecode(param).trim()
  if (!slug) return null
  let lastError = ''

  for (let attempt = 0; attempt < 2; attempt++) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('published', true)
      .or(liveOr())
      .eq('slug', slug)
      .limit(1)
      .maybeSingle()

    if (!error && data) return data as Post

    if (!error && !data) {
      // Lightweight fallback lookup (only id, slug, title — never pulls full content for all rows)
      const { data: candidates, error: fbError } = await supabase
        .from('posts')
        .select('id, slug, title')
        .eq('published', true)
        .or(liveOr())
        .limit(1000)

      if (fbError) {
        lastError = fbError.message
        continue
      }

      const targetNorm = slugifyText(slug)
      const matched = (candidates as Pick<Post, 'id' | 'slug' | 'title'>[] | null)?.find(
        (p) =>
          p.slug === slug ||
          getPostSlug(p) === slug ||
          (targetNorm && (slugifyText(p.title) === targetNorm || slugifyText(p.slug) === targetNorm))
      )

      if (!matched?.id) return null

      const { data: fullPost, error: fullErr } = await supabase
        .from('posts')
        .select('*')
        .eq('id', matched.id)
        .eq('published', true)
        .maybeSingle()

      if (!fullErr && fullPost) return fullPost as Post
      if (fullErr) lastError = fullErr.message
      return null
    }

    if (error) lastError = error.message
  }

  throw new Error(`[blog] failed to load post "${param}": ${lastError}`)
})

function pickBooks(all: Book[], post: Post): Book[] {
  const content = post.content || ''
  const linked: Book[] = []

  // 1. Explicitly linked books inside article content
  for (const key of extractBookKeys(content)) {
    const b = all.find(
      (x) =>
        String(x.slug) === key ||
        String(x.id) === key ||
        getBookSlug(x) === key ||
        slugifyText(x.title) === slugifyText(key)
    )
    if (b && !linked.includes(b)) linked.push(b)
  }

  // 2. Topic-relevant books matching post title/category/tags
  const topicWords = new Set(
    `${post.title} ${post.category || ''} ${parseTags(post.tags).join(' ')}`
      .toLowerCase()
      .split(/[\s,.-]+/)
      .filter((w) => w.length >= 3)
  )

  const remaining = all
    .filter((b) => !linked.includes(b))
    .map((b) => {
      const titleLower = (b.title || '').toLowerCase()
      let score = 0
      for (const w of topicWords) {
        if (titleLower.includes(w)) score += 1
      }
      return { book: b, score }
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.book)

  const picked = [...linked, ...remaining]
  return picked.slice(0, Math.min(picked.length, 6))
}

async function adjacentPost(supabase: Supa, post: Post, dir: 'prev' | 'next'): Promise<PostLink | null> {
  const anchorCol = post.published_at ? 'published_at' : 'created_at'
  const anchorVal = post.published_at || post.created_at
  if (!anchorVal) return null

  try {
    const base = supabase
      .from('posts')
      .select('id, slug, title')
      .eq('published', true)
      .or(liveOr())
      .neq('slug', post.slug)

    const { data } =
      dir === 'prev'
        ? await base.lt(anchorCol, anchorVal).order(anchorCol, { ascending: false }).limit(1)
        : await base.gt(anchorCol, anchorVal).order(anchorCol, { ascending: true }).limit(1)

    const row = data?.[0] as Pick<Post, 'id' | 'slug' | 'title'> | undefined
    return row ? { slug: getPostSlug(row), title: row.title } : null
  } catch {
    return null
  }
}

async function loadRelated(supabase: Supa, post: Post): Promise<Post[]> {
  try {
    const { data } = await supabase
      .from('posts')
      .select(RELATED_COLS)
      .eq('published', true)
      .or(liveOr())
      .neq('slug', post.slug)
      .order('published_at', { ascending: false, nullsFirst: false })
      .limit(40)
    return (data as Post[] | null) ?? []
  } catch {
    return []
  }
}

async function loadBooks(supabase: Supa, post: Post): Promise<Book[]> {
  try {
    const { data } = await supabase
      .from('books')
      .select(BOOK_COLS)
      .order('created_at', { ascending: false })
      .limit(100)
    return pickBooks((data as Book[] | null) ?? [], post)
  } catch {
    return []
  }
}

type Extras = { related: Post[]; books: Book[]; prev: PostLink | null; next: PostLink | null }

async function loadExtras(post: Post): Promise<Extras> {
  const empty: Extras = { related: [], books: [], prev: null, next: null }
  const supabase = getSupabase()
  if (!supabase) return empty

  try {
    const [relatedAll, books, prev, next] = await Promise.all([
      loadRelated(supabase, post),
      loadBooks(supabase, post),
      adjacentPost(supabase, post, 'prev'),
      adjacentPost(supabase, post, 'next'),
    ])

    const currentCanonical = getPostSlug(post)
    const skip = new Set<string>(
      [currentCanonical, prev?.slug, next?.slug].filter((s): s is string => Boolean(s))
    )

    const currentTags = new Set(parseTags(post.tags).map((t) => t.toLowerCase()))
    const currentCat = (post.category || '').trim().toLowerCase()

    // Rank related posts by shared tags + same category + freshness
    const scored = relatedAll
      .filter((r) => !skip.has(getPostSlug(r)))
      .map((r, index) => {
        const rTags = parseTags(r.tags).map((t) => t.toLowerCase())
        const sharedTagCount = rTags.reduce((acc, t) => acc + (currentTags.has(t) ? 1 : 0), 0)
        const sameCat = currentCat && (r.category || '').trim().toLowerCase() === currentCat ? 2 : 0
        const score = sharedTagCount * 3 + sameCat - index * 0.02
        return { post: r, score }
      })
      .sort((a, b) => b.score - a.score)
      .map((x) => x.post)

    return { related: scored.slice(0, 6), books, prev, next }
  } catch {
    return empty
  }
}

export async function generateStaticParams() {
  const supabase = getSupabase()
  if (!supabase) return []
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('id, slug, title')
      .eq('published', true)
      .or(liveOr())
      .order('published_at', { ascending: false, nullsFirst: false })
      .limit(1000)
    if (error || !data) return []

    const seen = new Set<string>()
    const params: { slug: string }[] = []
    for (const p of data as Pick<Post, 'id' | 'slug' | 'title'>[]) {
      const s = getPostSlug(p)
      if (s && !seen.has(s)) {
        seen.add(s)
        params.push({ slug: s })
      }
    }
    return params
  } catch {
    return []
  }
}

/* ───────────────────────────── UI pieces ───────────────────────────── */

const PILL =
  'inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-sky-400 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'

const CHIP =
  'inline-flex items-center gap-1.5 rounded-full border border-sky-100 bg-sky-50/70 px-3 py-1 text-xs font-semibold text-slate-600'

const SURFACE =
  'rounded-3xl border border-sky-100 bg-white shadow-[0_20px_50px_-32px_rgba(2,132,199,0.45)]'

const CRUMB =
  'inline-flex items-center gap-1.5 rounded-full border border-sky-100 bg-white px-3 py-1 font-medium transition-colors hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'

function ShareBar({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links: { name: string; icon: IconName; href: string }[] = [
    { name: 'WhatsApp', icon: 'whatsapp', href: `https://wa.me/?text=${t}%20${u}` },
    { name: 'Telegram', icon: 'telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    { name: 'X', icon: 'x', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: 'Facebook', icon: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ]

  return (
    <section aria-label="Share this article" className={`vx-noprint mt-10 p-5 sm:p-6 ${SURFACE}`}>
      <p className="flex items-center gap-2 text-base font-bold text-slate-900">
        <Icon name="sparkles" size={18} className="text-sky-600" />
        Lekh pasand aaya? Apne doston ke saath share karein
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <NativeShareButton url={url} title={title} className={PILL} />
        {links.map((l) => (
          <a
            key={l.name}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${l.name}`}
            className={PILL}
          >
            <Icon name={l.icon} size={16} />
            {l.name}
          </a>
        ))}
        <CopyLinkButton url={url} className={PILL} />
      </div>
    </section>
  )
}

const PAGE_CSS = `
.vx-display{font-family:var(--font-vx-display,var(--font-vx-body,ui-sans-serif)),'Noto Sans Devanagari',ui-sans-serif,system-ui,sans-serif}
@keyframes vx-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.vx-fade{animation:vx-fade .6s cubic-bezier(.22,1,.36,1) both}
.vx-card{transition:border-color .2s ease,box-shadow .25s ease,transform .25s ease}
.vx-card:hover{box-shadow:0 16px 36px -22px rgba(2,132,199,.5);transform:translateY(-2px)}
.vx-card:focus-visible{outline:2px solid #38bdf8;outline-offset:2px}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
@media (prefers-reduced-motion:reduce){.vx-fade{animation:none}.vx-card{transition:none}.vx-card:hover{transform:none}}
@media print{.vx-noprint{display:none!important}}
`

/* ───────────────────────────── Metadata ───────────────────────────── */

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return { title: 'Article not found', robots: { index: false, follow: false } }
  }

  const canonicalSlug = getPostSlug(post)
  const url = postUrl(canonicalSlug)
  const description = post.description
    ? shorten(post.description, 155)
    : shorten(plainText(post.content || ''), 155)
  const cover = mediaUrl(post.cover_image)
  const coverAbs = cover ? absoluteUrl(cover) : null
  const tags = parseTags(post.tags)
  const publishedIso = toIsoDate(post.published_at || post.created_at)
  const modifiedIso = toIsoDate(post.updated_at) || publishedIso
  const author = { name: 'Vedoxa Editorial', url: SITE_URL }

  return {
    title: post.title,
    description,
    keywords: tags.length ? tags : [post.title, post.category || 'Hindi Books', 'Vedoxa'],
    authors: [author],
    creator: 'Vedoxa',
    publisher: 'Vedoxa',
    category: post.category || undefined,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: post.title,
      description,
      url,
      siteName: SITE_NAME,
      type: 'article',
      locale: 'hi_IN',
      publishedTime: publishedIso,
      modifiedTime: modifiedIso,
      authors: ['Vedoxa Editorial'],
      section: post.category || undefined,
      tags: tags.length ? tags : undefined,
      images: coverAbs
        ? [{ url: coverAbs, width: 1280, height: 720, alt: post.title }]
        : undefined,
    },
    twitter: {
      card: coverAbs ? 'summary_large_image' : 'summary',
      title: post.title,
      description,
      images: coverAbs ? [coverAbs] : undefined,
    },
  }
}

/* ───────────────────────────── Page ───────────────────────────── */

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound()

  const canonicalSlug = getPostSlug(post)
  const requestedSlug = safeDecode(slug).trim()

  // Redirect alternate/random slugs permanently to the clean canonical URL
  if (canonicalSlug && requestedSlug !== canonicalSlug) {
    permanentRedirect(`/blog/${encodeURIComponent(canonicalSlug)}`)
  }

  const url = postUrl(canonicalSlug)
  const content = post.content || ''
  const { related, books, prev, next } = await loadExtras(post)

  const text = plainText(content)
  const words = countWords(text)
  const readMins = Math.max(1, Math.ceil(words / 200))
  const cover = mediaUrl(post.cover_image)
  const coverAbs = cover ? absoluteUrl(cover) : null
  const tags = parseTags(post.tags)
  const categoryName = (post.category || '').trim() || 'Vedoxa Special'
  const description = post.description || shorten(text, 155)
  const publishedAt = post.published_at || post.created_at || null
  const publishedIso = toIsoDate(publishedAt)
  const modifiedIso = toIsoDate(post.updated_at) || publishedIso
  const faqs = extractFaqs(content)

  const updated = Boolean(
    post.updated_at &&
      publishedAt &&
      new Date(post.updated_at).getTime() - new Date(publishedAt).getTime() > 24 * 60 * 60 * 1000
  )

  const breadcrumbItems: Record<string, unknown>[] = [
    { '@type': 'ListItem', position: 1, name: 'Vedoxa', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
  ]
  if (post.category) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: categoryName,
      item: `${SITE_URL}/blog?cat=${encodeURIComponent(categoryName)}`,
    })
    breadcrumbItems.push({ '@type': 'ListItem', position: 4, name: post.title, item: url })
  } else {
    breadcrumbItems.push({ '@type': 'ListItem', position: 3, name: post.title, item: url })
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Article', 'BlogPosting'],
      '@id': `${url}#article`,
      url,
      headline: post.title,
      description,
      inLanguage: 'hi-IN',
      datePublished: publishedIso,
      dateModified: modifiedIso,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      image: coverAbs
        ? [{ '@type': 'ImageObject', url: coverAbs, width: 1280, height: 720 }]
        : undefined,
      thumbnailUrl: coverAbs || undefined,
      wordCount: words,
      timeRequired: `PT${readMins}M`,
      articleSection: categoryName,
      keywords: tags.length ? tags.join(', ') : post.title,
      isAccessibleForFree: true,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.ac-lead', '.ac-h2'],
      },
      mentions: books.length
        ? books.map((b) => {
            const p = getBookPricing(b)
            return {
              '@type': 'Book',
              name: b.title,
              url: `${SITE_URL}/book/${encodeURIComponent(getBookSlug(b))}`,
              ...(p.finalNum !== undefined
                ? {
                    offers: {
                      '@type': 'Offer',
                      price: p.finalNum,
                      priceCurrency: 'INR',
                      availability: 'https://schema.org/InStock',
                    },
                  }
                : {}),
            }
          })
        : undefined,
      isPartOf: { '@type': 'Blog', name: `${SITE_NAME} Blog`, url: `${SITE_URL}/blog` },
      author: { '@type': 'Organization', name: 'Vedoxa Editorial', url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        name: 'Vedoxa',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.svg` },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ]

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    })
  }

  const jsonLd = { '@context': 'https://schema.org', '@graph': graph }

  return (
    <div
      id="top"
      className="relative min-h-screen text-slate-700 selection:bg-sky-200"
      style={{ background: 'linear-gradient(180deg,#ffffff 0%,#f4faff 38%,#e4f3fd 100%)' }}
    >
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <a
        href="#article"
        className="vx-noprint sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-sky-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to article
      </a>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem]"
        style={{ background: 'radial-gradient(60% 60% at 50% 0%, rgba(125,211,252,0.35), transparent)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-4 py-6 sm:px-6 md:py-10">
        <nav aria-label="Breadcrumb" className="vx-noprint mb-6">
          <ol className="flex min-w-0 items-center gap-2 text-xs text-slate-500 sm:text-sm">
            <li className="shrink-0">
              <Link href="/" className={CRUMB}>
                <Icon name="home" size={14} />
                Vedoxa
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-300">/</li>
            <li className="shrink-0">
              <Link href="/blog" className={CRUMB}>
                <Icon name="book" size={14} />
                Blog
              </Link>
            </li>
            {post.category && (
              <>
                <li aria-hidden="true" className="hidden text-slate-300 sm:inline">/</li>
                <li className="hidden shrink-0 sm:inline">
                  <Link href={`/blog?cat=${encodeURIComponent(categoryName)}`} className={CRUMB}>
                    {categoryName}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true" className="text-slate-300">/</li>
            <li className="min-w-0 flex-1 truncate text-slate-400" aria-current="page">
              {post.title}
            </li>
          </ol>
        </nav>

        <article id="article" className="scroll-mt-6">
          {/* Article header */}
          <header className={`vx-fade relative overflow-hidden p-5 sm:p-8 ${SURFACE}`}>
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-100/80 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Link
                  href={`/blog?cat=${encodeURIComponent(categoryName)}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 transition-colors hover:bg-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Icon name="tag" size={13} />
                  {categoryName}
                </Link>
                <span className={CHIP}>
                  <Icon name="clock" size={13} />
                  {readMins} min read
                </span>
                <span className={CHIP}>
                  <Icon name="file" size={13} />
                  {words.toLocaleString('en-IN')} words
                </span>
              </div>

              <h1 className="vx-display text-2xl font-extrabold leading-[1.3] text-slate-900 [text-wrap:balance] sm:text-4xl sm:leading-[1.25]">
                {post.title}
              </h1>

              {post.description && (
                <p className="mt-3 line-clamp-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {post.description}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sky-100 pt-4 text-xs text-slate-500 sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <LogoMark size={36} uid="head" />
                  <div>
                    <p className="font-bold leading-none text-slate-900">Vedoxa Editorial</p>
                    {publishedAt && formatDate(publishedAt) && (
                      <time dateTime={publishedIso} className="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
                        <Icon name="calendar" size={12} />
                        {formatDate(publishedAt)}
                      </time>
                    )}
                  </div>
                </div>
                {updated && post.updated_at && (
                  <time
                    dateTime={modifiedIso}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                  >
                    <Icon name="check" size={13} />
                    Updated {formatDate(post.updated_at)}
                  </time>
                )}
              </div>
            </div>
          </header>

          {cover && (
            <img
              src={cover}
              alt={post.title}
              width={1280}
              height={720}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="vx-fade mt-6 aspect-[16/9] w-full rounded-3xl border border-sky-100 object-cover shadow-[0_20px_50px_-30px_rgba(2,132,199,0.5)]"
            />
          )}

          <div className="mt-6">
            <ArticleContent content={content} articleId={canonicalSlug} />
          </div>
        </article>

        {/* Clickable Tags synced with BlogList ?tag= filter */}
        {tags.length > 0 && (
          <ul className="vx-noprint mt-8 flex flex-wrap gap-2" aria-label="Tags">
            {tags.map((t) => (
              <li key={t}>
                <Link
                  href={`/blog?tag=${encodeURIComponent(t)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-sky-100 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Icon name="tag" size={12} className="text-sky-600" />
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <ShareBar url={url} title={post.title} />

        {/* Author & Library CTA card */}
        <section
          aria-label="About the author"
          className={`vx-noprint mt-6 flex flex-wrap items-center gap-4 p-5 sm:flex-nowrap sm:p-6 ${SURFACE}`}
        >
          <LogoMark size={48} uid="author" className="shrink-0" />
          <div className="min-w-0 flex-1 basis-48">
            <p className="font-bold text-slate-900">Written by Vedoxa Editorial</p>
            <p className="mt-0.5 text-sm text-slate-500">
              Mindset, psychology, spirituality aur self-growth par practical Hindi guides aur digital books.
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sky-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
          >
            Explore Books
            <Icon name="arrowRight" size={15} />
          </Link>
        </section>

        {/* Recommended Books with Discount & Pages */}
        {books.length > 0 && (
          <section className="vx-noprint mt-14 border-t border-sky-100 pt-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="vx-display flex items-center gap-2 text-xl font-extrabold text-slate-900">
                <Icon name="book" size={22} className="text-sky-600" />
                Is vishay par recommended kitabein
              </h2>
              <Link href="/explore" className="text-xs font-bold text-sky-700 hover:text-sky-900">
                Sabhi dekhein →
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {books.map((b) => {
                const c = bookCoverUrl(b.cover_path)
                const pricing = getBookPricing(b)
                const bookSlug = getBookSlug(b)
                return (
                  <li key={b.id}>
                    <Link
                      href={`/book/${encodeURIComponent(bookSlug)}`}
                      className="vx-card relative flex h-full flex-col rounded-2xl border border-sky-100 bg-white p-3 hover:border-sky-300"
                    >
                      {pricing.discountPct > 0 && (
                        <span className="absolute right-4 top-4 z-10 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                          {pricing.discountPct}% OFF
                        </span>
                      )}
                      {c ? (
                        <img
                          src={c}
                          alt={`${b.title} – Hindi Digital Book Cover`}
                          width={300}
                          height={440}
                          className="h-44 w-full rounded-xl bg-sky-50 object-contain p-2"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="grid h-44 w-full place-items-center rounded-xl bg-sky-50 text-sky-600" aria-hidden="true">
                          <Icon name="book" size={36} />
                        </div>
                      )}
                      <p className="mt-3 line-clamp-2 text-sm font-bold leading-snug text-slate-900">{b.title}</p>
                      {b.pages ? (
                        <p className="mt-1 text-[11px] font-medium text-slate-400">{b.pages} Pages • Instant PDF</p>
                      ) : null}
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                        <div className="flex items-baseline gap-1.5">
                          {pricing.finalLabel && (
                            <span className="text-sm font-extrabold text-sky-700">{pricing.finalLabel}</span>
                          )}
                          {pricing.baseLabel && (
                            <span className="text-xs font-medium text-slate-400 line-through">
                              {pricing.baseLabel}
                            </span>
                          )}
                        </div>
                        <Icon name="arrowRight" size={15} className="shrink-0 text-sky-600" />
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="mt-6 text-center">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-white px-5 py-2.5 text-sm font-bold text-sky-800 transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Browse all books
                <Icon name="arrowRight" size={15} />
              </Link>
            </div>
          </section>
        )}

        {/* Smart Related Articles */}
        {related.length > 0 && (
          <section className="vx-noprint mt-12">
            <h2 className="vx-display mb-4 flex items-center gap-2 text-xl font-extrabold text-slate-900">
              <Icon name="sparkles" size={22} className="text-sky-600" />
              Ye lekh bhi aapko pasand aayenge
            </h2>
            <ul className="grid gap-3">
              {related.map((r) => {
                const rc = mediaUrl(r.cover_image)
                const rSlug = getPostSlug(r)
                const snippet = r.description ? shorten(r.description, 110) : ''
                const dateVal = r.published_at || r.created_at
                const date = formatDate(dateVal)
                return (
                  <li key={rSlug}>
                    <Link
                      href={`/blog/${encodeURIComponent(rSlug)}`}
                      className="vx-card flex gap-4 rounded-2xl border border-sky-100 bg-white p-4 hover:border-sky-300"
                    >
                      {rc && (
                        <img
                          src={rc}
                          alt={r.title}
                          width={112}
                          height={112}
                          loading="lazy"
                          decoding="async"
                          className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                        />
                      )}
                      <span className="min-w-0 flex-1">
                        {r.category && (
                          <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                            {r.category}
                          </span>
                        )}
                        <span className="vx-display mt-1.5 line-clamp-2 block text-base font-bold leading-snug text-slate-900">
                          {r.title}
                        </span>
                        {snippet && (
                          <span className="mt-1 line-clamp-2 block text-sm text-slate-600">{snippet}</span>
                        )}
                        {date && (
                          <time dateTime={toIsoDate(dateVal)} className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                            <Icon name="calendar" size={12} />
                            {date}
                          </time>
                        )}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        {/* Prev / Next Navigation */}
        {(prev || next) && (
          <nav aria-label="Previous and next articles" className="vx-noprint mt-12 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/blog/${encodeURIComponent(prev.slug)}`}
                className="vx-card rounded-2xl border border-sky-100 bg-white p-4 hover:border-sky-300"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Icon name="arrowLeft" size={13} />
                  Previous article
                </span>
                <span className="mt-1 line-clamp-2 block font-bold leading-snug text-slate-900">{prev.title}</span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && (
              <Link
                href={`/blog/${encodeURIComponent(next.slug)}`}
                className="vx-card rounded-2xl border border-sky-100 bg-white p-4 hover:border-sky-300 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  Next article
                  <Icon name="arrowRight" size={13} />
                </span>
                <span className="mt-1 line-clamp-2 block font-bold leading-snug text-slate-900">{next.title}</span>
              </Link>
            )}
          </nav>
        )}

        <div className="vx-noprint mt-12 flex items-center justify-between border-t border-sky-100 pt-6 text-sm">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-sky-700">
            <Icon name="arrowLeft" size={14} />
            All articles
          </Link>
          <a href="#top" className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-sky-700">
            Back to top
            <Icon name="up" size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}
