'use client'

// Place at: src/components/blog/ShareBar.tsx
// Next-gen Vedoxa Share Bar: glass-pill modern UI, brand-tinted platform buttons,
// Name + Details + Short Link sharing, 1-tap short-link pill, "Copy Post" button,
// and native mobile share sheet with live accessible toast feedback.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Icon,
  SHARE_BRAND_COLORS,
  SHARE_LABELS,
  SHARE_PLATFORMS,
  buildShortShareUrl,
  displayShortUrl,
  formatShareMessage,
  getShareUrl,
} from './Icon'
import type { SharePlatform } from './Icon'

const SITE_URL = 'https://vedoxa.shop'

export type ShareBarProps = {
  /** Page URL. Relative paths resolve against siteUrl. Defaults to current page. */
  url?: string
  /** Optional custom short URL (e.g. https://vedoxa.shop/b/slug). */
  shortUrl?: string
  title?: string
  /** Short description / details included when sharing on WhatsApp, Telegram, X, Native or Copy Post. */
  text?: string
  platforms?: readonly SharePlatform[]
  label?: string
  /** 'pill' = modern labeled pills (default), 'compact' = icon-only floating dock */
  variant?: 'pill' | 'compact'
  /** Show compact 1-tap short link preview chip. Default true. */
  showShortLink?: boolean
  className?: string
  siteUrl?: string
  onShare?: (target: SharePlatform | 'copy' | 'copy-post' | 'native') => void
}

const CSS = `
.vx-sh-wrap{display:flex;flex-direction:column;gap:.75rem}
.vx-sh-row{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}
.vx-sh-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem}
.vx-sh-label{display:inline-flex;align-items:center;gap:.45rem;font-size:.875rem;font-weight:700;color:#0f172a;letter-spacing:-.01em}
.vx-sh-chip{display:inline-flex;align-items:center;gap:.4rem;max-width:100%;padding:.3rem .7rem;border-radius:9999px;font-size:.75rem;font-weight:600;color:#0369a1;background:rgba(14,165,233,.09);border:1px solid rgba(14,165,233,.24);cursor:pointer;transition:background-color .2s,border-color .2s,transform .18s}
.vx-sh-chip:hover{background:rgba(14,165,233,.16);border-color:rgba(14,165,233,.45);transform:translateY(-1px)}
.vx-sh-chip:active{transform:scale(.96)}
.vx-sh-chip code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:14rem}
.vx-sh-pill{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;height:2.5rem;padding:0 .95rem;border-radius:9999px;font-size:.82rem;font-weight:700;color:#1e293b;text-decoration:none;cursor:pointer;border:1px solid rgba(148,163,184,.28);background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(248,250,252,.9));box-shadow:0 6px 16px -10px rgba(15,23,42,.24);transition:transform .22s cubic-bezier(.22,1,.36,1),background-color .2s,border-color .2s,color .2s,box-shadow .22s;-webkit-tap-highlight-color:transparent}
.vx-sh-pill[data-compact]{width:2.6rem;padding:0}
.vx-sh-pill:hover{transform:translateY(-2px);color:#0284c7;border-color:rgba(14,165,233,.45);background:#f0f9ff;box-shadow:0 10px 22px -10px rgba(2,132,199,.4)}
.vx-sh-pill[data-b]:hover{color:var(--vx-brand);border-color:color-mix(in srgb,var(--vx-brand) 48%,transparent);background:color-mix(in srgb,var(--vx-brand) 12%,#fff);box-shadow:0 10px 24px -10px color-mix(in srgb,var(--vx-brand) 65%,transparent)}
.vx-sh-pill[data-primary]{color:#fff;border-color:transparent;background:linear-gradient(135deg,#0ea5e9,#0369a1);box-shadow:0 8px 20px -8px rgba(3,105,161,.65)}
.vx-sh-pill[data-primary]:hover{color:#fff;background:linear-gradient(135deg,#38bdf8,#0284c7);box-shadow:0 12px 24px -8px rgba(3,105,161,.75)}
.vx-sh-pill[data-done]{color:#059669!important;border-color:rgba(16,185,129,.45)!important;background:rgba(16,185,129,.12)!important;box-shadow:0 8px 18px -8px rgba(16,185,129,.4)!important}
.vx-sh-pill:active{transform:scale(.94)}
.vx-sh-pill:focus-visible,.vx-sh-chip:focus-visible{outline:2px solid #38bdf8;outline-offset:2px}
.vx-sh-pill:disabled,.vx-sh-pill[aria-disabled=true]{opacity:.45;pointer-events:none}
.vx-sh-toast{display:inline-flex;align-items:center;gap:.3rem;max-width:0;padding:0;overflow:hidden;white-space:nowrap;border-radius:9999px;font-size:.75rem;font-weight:700;color:#059669;background:rgba(16,185,129,.12);box-shadow:inset 0 0 0 1px rgba(16,185,129,.32);opacity:0;transform:translateX(-4px);transition:max-width .25s ease,padding .2s ease,opacity .2s ease,transform .2s ease}
.vx-sh-toast[data-on]{max-width:14rem;padding:.25rem .75rem;opacity:1;transform:none}
.vx-sh-toast[data-k=failed]{color:#dc2626;background:rgba(220,38,38,.1);box-shadow:inset 0 0 0 1px rgba(220,38,38,.3)}
.vx-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@media (prefers-color-scheme:dark){
  .vx-sh-label{color:#f1f5f9}
  .vx-sh-pill{color:#e2e8f0;background:rgba(30,41,59,.78);border-color:rgba(148,163,184,.24)}
  .vx-sh-pill:hover{background:rgba(14,165,233,.16);color:#7dd3fc}
  .vx-sh-pill[data-b]:hover{background:color-mix(in srgb,var(--vx-brand) 20%,#0f172a)}
  .vx-sh-chip{color:#7dd3fc;background:rgba(56,189,248,.12);border-color:rgba(56,189,248,.28)}
  .vx-sh-toast{color:#34d399}
  .vx-sh-toast[data-k=failed]{color:#f87171}
}
@media (prefers-reduced-motion:reduce){.vx-sh-pill,.vx-sh-chip,.vx-sh-toast{transition:none}.vx-sh-pill:hover,.vx-sh-pill:active,.vx-sh-chip:hover{transform:none}}
`

function legacyCopy(value: string): boolean {
  const previous = document.activeElement as HTMLElement | null
  const ta = document.createElement('textarea')
  try {
    ta.value = value
    ta.setAttribute('readonly', '')
    ta.setAttribute('aria-hidden', 'true')
    ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;font-size:16px'
    document.body.appendChild(ta)
    ta.select()
    ta.setSelectionRange(0, value.length)
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    ta.remove()
    previous?.focus?.()
  }
}

type ToastState = { kind: 'link' | 'post' | 'failed'; on: boolean }

export default function ShareBar({
  url,
  shortUrl,
  title = '',
  text,
  platforms = SHARE_PLATFORMS,
  label = 'Share',
  variant = 'pill',
  showShortLink = true,
  className,
  siteUrl = SITE_URL,
  onShare,
}: ShareBarProps) {
  const [currentUrl, setCurrentUrl] = useState('')
  const [docTitle, setDocTitle] = useState('')
  const [docDesc, setDocDesc] = useState('')
  const [canNativeShare, setCanNativeShare] = useState(false)
  const [toast, setToast] = useState<ToastState>({ kind: 'link', on: false })
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Hydrate page URL, title, and meta description safely on client
  useEffect(() => {
    if (!url) setCurrentUrl(buildShortShareUrl(window.location.href, siteUrl, shortUrl))
    if (!title) setDocTitle(document.title)
    if (!text) {
      const meta = document.querySelector('meta[name="description"]')?.getAttribute('content')
      if (meta) setDocDesc(meta)
    }
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [url, shortUrl, siteUrl, title, text])

  const resolvedTitle = title || docTitle
  const resolvedText = text || docDesc

  const payload = useMemo(() => {
    const raw = url || currentUrl
    if (!raw) return null
    return formatShareMessage({
      url: raw,
      shortUrl,
      siteUrl,
      title: resolvedTitle,
      text: resolvedText,
    })
  }, [url, currentUrl, shortUrl, siteUrl, resolvedTitle, resolvedText])

  const ready = Boolean(payload?.shortLink)
  const isCompact = variant === 'compact'

  const flash = useCallback((kind: ToastState['kind']) => {
    setToast({ kind, on: true })
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(
      () => setToast((t) => ({ ...t, on: false })),
      kind === 'failed' ? 3000 : 2200,
    )
  }, [])

  const copyValue = useCallback(
    async (value: string, kind: 'link' | 'post') => {
      if (!value) return
      let ok = false
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value)
          ok = true
        }
      } catch {
        // Fallback below
      }
      if (!ok) ok = legacyCopy(value)
      if (ok) onShare?.(kind === 'post' ? 'copy-post' : 'copy')
      flash(ok ? kind : 'failed')
    },
    [onShare, flash],
  )

  const copyShortLink = useCallback(() => {
    if (!payload) return
    void copyValue(payload.shortLink, 'link')
  }, [payload, copyValue])

  const copyFullPost = useCallback(() => {
    if (!payload) return
    void copyValue(payload.fullMessage, 'post')
  }, [payload, copyValue])

  const nativeShare = useCallback(async () => {
    if (!payload) return
    const data: ShareData = {
      title: payload.title || resolvedTitle,
      text: payload.details ? `${payload.title}\n${payload.details}` : payload.title,
      url: payload.shortLink,
    }
    try {
      await navigator.share(data)
      onShare?.('native')
    } catch (err) {
      if ((err as { name?: string } | null)?.name !== 'AbortError') {
        void copyValue(payload.fullMessage, 'post')
      }
    }
  }, [payload, resolvedTitle, onShare, copyValue])

  const copiedLink = toast.on && toast.kind === 'link'
  const copiedPost = toast.on && toast.kind === 'post'
  const toastMessage =
    toast.kind === 'failed'
      ? 'Copy nahi ho paya'
      : toast.kind === 'post'
        ? 'Details + Short link copied!'
        : 'Short link copied!'

  return (
    <div className={['vx-sh-wrap', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Header row with label + 1-tap short link pill */}
      <div className="vx-sh-head">
        <span className="vx-sh-label">
          <Icon name="share" size={16} variant="gradient" />
          {label}
        </span>

        {showShortLink && payload?.shortLink && (
          <button
            type="button"
            onClick={copyShortLink}
            title="Short link copy karein"
            aria-label="Copy short link"
            className="vx-sh-chip"
          >
            <Icon name={copiedLink ? 'check' : 'link'} size={13} draw={copiedLink} />
            <code>{displayShortUrl(payload.shortLink)}</code>
          </button>
        )}
      </div>

      {/* Share buttons row */}
      <div className="vx-sh-row">
        {canNativeShare && (
          <button
            type="button"
            disabled={!ready}
            onClick={nativeShare}
            data-primary=""
            data-compact={isCompact ? '' : undefined}
            aria-label="Share with apps"
            title="Share with apps"
            className="vx-sh-pill"
          >
            <Icon name="share" size={16} />
            {!isCompact && <span>Share</span>}
          </button>
        )}

        {platforms.map((p) => {
          const brandColor = SHARE_BRAND_COLORS[p]
          const href = ready
            ? getShareUrl(p, {
                url: payload!.shortLink,
                shortUrl,
                siteUrl,
                title: resolvedTitle,
                text: resolvedText,
              })
            : undefined

          return (
            <a
              key={p}
              href={href}
              aria-label={`Share on ${SHARE_LABELS[p]}`}
              title={`Share on ${SHARE_LABELS[p]}`}
              aria-disabled={ready ? undefined : true}
              target="_blank"
              rel="noopener noreferrer"
              data-b={brandColor ? '' : undefined}
              data-compact={isCompact ? '' : undefined}
              style={brandColor ? ({ '--vx-brand': brandColor } as React.CSSProperties) : undefined}
              className="vx-sh-pill"
              onClick={() => onShare?.(p)}
            >
              <Icon name={p} size={17} brand />
              {!isCompact && <span>{SHARE_LABELS[p]}</span>}
            </a>
          )
        })}

        {/* Copy Short Link */}
        <button
          type="button"
          disabled={!ready}
          onClick={copyShortLink}
          data-done={copiedLink ? '' : undefined}
          data-compact={isCompact ? '' : undefined}
          aria-label={copiedLink ? 'Short link copied' : 'Copy short link'}
          title="Copy short link"
          className="vx-sh-pill"
        >
          <Icon key={copiedLink ? 'cl-ok' : 'cl'} name={copiedLink ? 'check' : 'link'} size={16} draw={copiedLink} />
          {!isCompact && <span>{copiedLink ? 'Copied' : 'Short Link'}</span>}
        </button>

        {/* Copy Name + Details + Short Link */}
        <button
          type="button"
          disabled={!ready}
          onClick={copyFullPost}
          data-done={copiedPost ? '' : undefined}
          data-compact={isCompact ? '' : undefined}
          aria-label={copiedPost ? 'Details and link copied' : 'Copy title, details and short link'}
          title="Title + Details + Short Link copy karein"
          className="vx-sh-pill"
        >
          <Icon key={copiedPost ? 'cp-ok' : 'cp'} name={copiedPost ? 'check' : 'copy'} size={16} draw={copiedPost} />
          {!isCompact && <span>{copiedPost ? 'Copied!' : 'Copy Post'}</span>}
        </button>

        <span className="vx-sh-toast" data-on={toast.on ? '' : undefined} data-k={toast.kind} aria-hidden="true">
          {toastMessage}
        </span>
      </div>

      <span className="vx-sr" role="status" aria-live="polite">
        {toast.on ? toastMessage : ''}
      </span>
    </div>
  )
}
