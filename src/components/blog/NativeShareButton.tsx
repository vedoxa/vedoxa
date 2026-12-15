'use client'

// Place at: src/components/blog/NativeShareButton.tsx
// Modern native share button: opens phone's share sheet with Title + Details + Short Link,
// with smooth feedback state and automatic clean fallback.
import { useEffect, useRef, useState } from 'react'
import { Icon, formatShareMessage } from './Icon'

type Props = {
  url: string
  title: string
  /** Optional short description/details sent along with the title and short link. */
  text?: string
  /** Optional custom short link (e.g. https://vedoxa.shop/b/xyz). */
  shortUrl?: string
  label?: string
  className?: string
  onShare?: () => void
}

const DEFAULT_BTN =
  'inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-sky-700 px-4 py-2 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(2,132,199,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-sky-600 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2'

export default function NativeShareButton({
  url,
  title,
  text,
  shortUrl,
  label = 'Share',
  className,
  onShare,
}: Props) {
  const [supported, setSupported] = useState(false)
  const [shared, setShared] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setSupported(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  if (!supported) return null

  async function handleShare() {
    const payload = formatShareMessage({
      url,
      title,
      text,
      shortUrl,
      includeUrl: false,
    })

    const shareData: ShareData = {
      title: payload.title || title,
      text: payload.details ? `${payload.title}\n${payload.details}` : payload.title || title,
      url: payload.shortLink,
    }

    try {
      await navigator.share(shareData)
      setShared(true)
      onShare?.()
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setShared(false), 2200)
    } catch {
      // User dismissed share sheet — no error needed
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={shared ? 'Shared successfully' : `Share ${title}`}
      className={className || DEFAULT_BTN}
    >
      <Icon
        key={shared ? 'shared' : 'idle'}
        name={shared ? 'check' : 'share'}
        size={16}
        draw={shared}
      />
      <span>{shared ? 'Shared!' : label}</span>
    </button>
  )
}
