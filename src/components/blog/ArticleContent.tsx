/* eslint-disable @next/next/no-img-element */
// Place at: src/components/blog/ArticleContent.tsx
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import Link from "next/link";

/* ═════════════ Icons (inline SVG, no extra dependency) ═════════════ */

const ICONS = {
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </>
  ),
  book: <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />,
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  up: <path d="M12 19V5M5 12l7-7 7 7" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
    </>
  ),
  headphones: (
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
  ),
  pause: <path d="M8 5v14M16 5v14" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="2" />,
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  flag: (
    <>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <path d="M4 22v-7" />
    </>
  ),
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
  star: <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />,
  reset: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  arrowRight: <path d="M5 12h14M12 5l7 7-7 7" />,
  arrowLeft: <path d="M19 12H5M12 19l-7-7 7-7" />,
  external: <path d="M7 17 17 7M7 7h10v10" />,
  sparkles: (
    <>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />,
  heart: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  whatsapp: (
    <>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </>
  ),
};

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 16,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ flex: "none" }}
    >
      {ICONS[name]}
    </svg>
  );
}

/* ═════════════ Editorial 3-Theme Reader CSS (Light / Warm Paper / Night) ═════════════ */

const AC_CSS = `
.ac-root{
  --ac-bg:transparent;
  --ac-card:#ffffff;
  --ac-ink:#0f172a;
  --ac-tx:#334155;
  --ac-mute:#64748b;
  --ac-line:#e2e8f0;
  --ac-accent:#0284c7;
  --ac-accent-d:#0369a1;
  --ac-accent-soft:#f0f9ff;
  --ac-accent-mid:#e0f2fe;
  --ac-accent-bdr:#bae6fd;
  --ac-gold:#b45309;
  --ac-gold-soft:#fffbeb;
  --ac-gold-bdr:#fde68a;
  --ac-rose:#be123c;
  --ac-rose-soft:#fff1f2;
  --ac-rose-bdr:#fecdd3;
  --ac-emerald:#047857;
  --ac-emerald-soft:#ecfdf5;
  --ac-emerald-bdr:#a7f3d0;
  --ac-shadow:0 2px 6px rgba(15,23,42,.04),0 14px 32px -20px rgba(2,132,199,.22);
  --ac-hd:var(--font-vx-display,var(--font-vx-body,ui-sans-serif)),'Noto Sans Devanagari',ui-sans-serif,system-ui,sans-serif;
  position:relative;color:var(--ac-tx);border-radius:1.5rem;transition:background .3s ease,color .3s ease;
}

/* Warm Book Paper (Sepia) — ultra-comfortable for long reading */
.ac-root[data-theme="sepia"]{
  --ac-bg:#fbf5e9;
  --ac-card:#fffbf2;
  --ac-ink:#292017;
  --ac-tx:#443728;
  --ac-mute:#7c6a56;
  --ac-line:#e8dcc7;
  --ac-accent:#b45309;
  --ac-accent-d:#92400e;
  --ac-accent-soft:#fef6e4;
  --ac-accent-mid:#fdecc8;
  --ac-accent-bdr:#f3d299;
  --ac-gold:#92400e;
  --ac-gold-soft:#fef3c7;
  --ac-gold-bdr:#fcd34d;
  --ac-shadow:0 2px 6px rgba(68,55,40,.06),0 14px 30px -18px rgba(180,83,9,.22);
  background:var(--ac-bg);padding:1.25rem;
}

/* Calm Night Mode */
.ac-root[data-theme="dark"]{
  --ac-bg:#0b0f19;
  --ac-card:#111827;
  --ac-ink:#f8fafc;
  --ac-tx:#cbd5e1;
  --ac-mute:#94a3b8;
  --ac-line:rgba(255,255,255,.1);
  --ac-accent:#38bdf8;
  --ac-accent-d:#7dd3fc;
  --ac-accent-soft:rgba(56,189,248,.08);
  --ac-accent-mid:rgba(56,189,248,.16);
  --ac-accent-bdr:rgba(56,189,248,.28);
  --ac-gold:#fbbf24;
  --ac-gold-soft:rgba(245,158,11,.1);
  --ac-gold-bdr:rgba(245,158,11,.3);
  --ac-rose:#fb7185;
  --ac-rose-soft:rgba(244,63,94,.1);
  --ac-rose-bdr:rgba(244,63,94,.3);
  --ac-emerald:#34d399;
  --ac-emerald-soft:rgba(16,185,129,.1);
  --ac-emerald-bdr:rgba(16,185,129,.3);
  --ac-shadow:0 4px 16px rgba(0,0,0,.35);
  background:var(--ac-bg);padding:1.25rem;
}
@media (max-width:640px){
  .ac-root[data-theme="sepia"],.ac-root[data-theme="dark"]{padding:.85rem;border-radius:1.25rem}
}

.ac-root :is(a,button,input):focus-visible{outline:2px solid var(--ac-accent);outline-offset:3px}
.ac-root button{cursor:pointer}

/* cards */
.ac-tile{position:relative;border-radius:1.25rem;border:1px solid var(--ac-line);background:var(--ac-card);box-shadow:var(--ac-shadow);transition:border-color .22s ease,transform .22s ease}
.ac-sky{background:var(--ac-accent-soft);border-color:var(--ac-accent-bdr)}
.ac-gold{background:var(--ac-gold-soft);border-color:var(--ac-gold-bdr)}
.ac-rose{background:var(--ac-rose-soft);border-color:var(--ac-rose-bdr)}
.ac-emerald{background:var(--ac-emerald-soft);border-color:var(--ac-emerald-bdr)}

/* body text */
.ac-body{color:var(--ac-tx);overflow-wrap:break-word;transition:font-size .25s ease}
.ac-s0{font-size:16px;line-height:1.88}
.ac-s1{font-size:17.5px;line-height:1.92}
.ac-s2{font-size:19.5px;line-height:1.98}
@media (max-width:640px){.ac-s1{font-size:16.5px}.ac-s2{font-size:18px}}
.ac-a{border-radius:.25rem;font-weight:700;color:var(--ac-accent-d);text-decoration:underline;text-decoration-color:rgba(2,132,199,.38);text-underline-offset:4px;overflow-wrap:anywhere;transition:color .2s ease,text-decoration-color .2s ease}
.ac-a:hover{color:var(--ac-ink);text-decoration-color:var(--ac-accent)}
.ac-strong{font-weight:800;color:var(--ac-ink)}
.ac-em{font-style:italic;color:var(--ac-accent-d)}
.ac-code{padding:.12em .48em;border-radius:.5rem;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.88em;color:var(--ac-accent-d);background:var(--ac-accent-mid)}
.ac-inimg{display:block;width:auto;height:auto;max-width:100%;max-height:24rem;margin:.75rem 0;border-radius:1rem;border:1px solid var(--ac-line)}

/* Instant Value Highlights Box (boosts dwell time in first 3 seconds) */
.ac-summary{margin-bottom:1.4rem;padding:1.1rem 1.2rem;border-radius:1.35rem;background:linear-gradient(135deg,var(--ac-gold-soft),var(--ac-card) 60%,var(--ac-accent-soft));border:1px solid var(--ac-gold-bdr)}
.ac-summary-h{display:flex;align-items:center;justify-content:space-between;gap:.6rem;width:100%;text-align:left}
.ac-summary-title{display:flex;align-items:center;gap:.55rem;font-family:var(--ac-hd);font-size:1rem;font-weight:800;color:var(--ac-ink)}
.ac-summary-badge{display:inline-flex;align-items:center;gap:.35rem;padding:.22rem .65rem;border-radius:99px;font-size:.7rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--ac-gold);background:var(--ac-card);border:1px solid var(--ac-gold-bdr)}
.ac-summary-list{display:grid;gap:.5rem;margin-top:.85rem}
.ac-summary-item{display:flex;align-items:flex-start;gap:.6rem;font-size:.9rem;font-weight:600;line-height:1.45;color:var(--ac-ink)}
.ac-summary-dot{flex:none;display:grid;place-items:center;width:1.35rem;height:1.35rem;margin-top:.1rem;border-radius:99px;font-size:.7rem;font-weight:800;color:var(--ac-gold);background:var(--ac-card);border:1px solid var(--ac-gold-bdr)}

/* lead paragraph */
.ac-lead{overflow:hidden;padding:1.35rem 1.35rem 1.35rem 1.65rem;background:linear-gradient(135deg,var(--ac-card),var(--ac-accent-soft))}
.ac-lead::before{content:"";position:absolute;inset:0 auto 0 0;width:5px;background:linear-gradient(180deg,#f59e0b,var(--ac-accent))}
.ac-lead-tag{display:inline-flex;align-items:center;gap:.35rem;margin-bottom:.55rem;padding:.18rem .65rem;border-radius:99px;font-size:.72rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--ac-accent-d);background:var(--ac-accent-mid)}
.ac-lead p{font-size:1.08em;font-weight:500;color:var(--ac-ink)}

/* headings */
.ac-h2wrap{padding-top:2.1rem;scroll-margin-top:5rem}
.ac-h2row{display:flex;align-items:flex-start;gap:.9rem;padding-bottom:.95rem;border-bottom:1.5px solid var(--ac-line)}
.ac-num{flex:none;display:grid;place-items:center;width:2.65rem;height:2.65rem;border-radius:.9rem;font-family:var(--ac-hd);font-size:1.02rem;font-weight:900;color:#fff;background:linear-gradient(135deg,#0284c7,#0369a1);box-shadow:0 8px 18px -8px rgba(2,132,199,.65)}
.ac-root[data-theme="sepia"] .ac-num{background:linear-gradient(135deg,#d97706,#92400e);box-shadow:0 8px 18px -8px rgba(180,83,9,.5)}
.ac-bar{flex:none;width:5px;height:1.9rem;margin-top:.35rem;border-radius:99px;background:linear-gradient(180deg,#f59e0b,var(--ac-accent))}
.ac-h2{font-family:var(--ac-hd);font-size:1.38rem;font-weight:900;line-height:1.38;color:var(--ac-ink);letter-spacing:-.01em}
@media (min-width:640px){.ac-h2{font-size:1.68rem}}
.ac-sub{margin-top:.35rem;font-size:.95rem;font-weight:600;line-height:1.5;color:var(--ac-accent-d)}
.ac-h3{display:flex;align-items:center;gap:.65rem;padding-top:.85rem;scroll-margin-top:5rem;font-family:var(--ac-hd);font-size:1.2rem;font-weight:800;line-height:1.45;color:var(--ac-ink)}
.ac-h3::before{content:"";flex:none;width:.42rem;height:1.35rem;border-radius:99px;background:linear-gradient(180deg,#f59e0b,var(--ac-accent))}
.ac-anchor{flex:none;display:grid;place-items:center;width:2.1rem;height:2.1rem;margin-left:auto;border-radius:.7rem;color:var(--ac-mute);border:1px solid var(--ac-line);background:var(--ac-card);transition:color .2s ease,border-color .2s ease,opacity .2s ease}
.ac-anchor:hover{color:var(--ac-accent-d);border-color:var(--ac-accent-bdr)}
@media (hover:hover){.ac-anchor{opacity:0}.ac-h2row:hover .ac-anchor,.ac-anchor:focus-visible{opacity:1}}

/* label cards (rose = Avoid / Red Flag, gold = Pro Tip / Game Changer, sky = Key Point) */
.ac-card{overflow:hidden}
.ac-card-h{display:flex;align-items:center;gap:.65rem;padding:.8rem 1.15rem;border-bottom:1px solid var(--ac-line)}
.ac-sky .ac-card-h{background:var(--ac-accent-mid);border-bottom-color:var(--ac-accent-bdr)}
.ac-gold .ac-card-h{background:rgba(251,191,36,.16);border-bottom-color:var(--ac-gold-bdr)}
.ac-rose .ac-card-h{background:rgba(244,63,94,.12);border-bottom-color:var(--ac-rose-bdr)}
.ac-ico{flex:none;display:grid;place-items:center;width:2rem;height:2rem;border-radius:.65rem;background:var(--ac-card);color:var(--ac-accent-d);border:1px solid var(--ac-accent-bdr)}
.ac-gold .ac-ico{color:var(--ac-gold);border-color:var(--ac-gold-bdr)}
.ac-rose .ac-ico{color:var(--ac-rose);border-color:var(--ac-rose-bdr)}
.ac-card-t{font-family:var(--ac-hd);font-size:1.06rem;font-weight:800;line-height:1.4;color:var(--ac-ink);flex:1;min-width:0}
.ac-card-pill{flex:none;padding:.18rem .6rem;border-radius:99px;font-size:.68rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;background:var(--ac-card);color:var(--ac-accent-d);border:1px solid var(--ac-accent-bdr)}
.ac-gold .ac-card-pill{color:var(--ac-gold);border-color:var(--ac-gold-bdr)}
.ac-rose .ac-card-pill{color:var(--ac-rose);border-color:var(--ac-rose-bdr)}
.ac-card-b{padding:1.05rem 1.15rem;color:var(--ac-tx)}

/* tick-able checklist */
.ac-steps{display:grid;gap:.8rem;padding:1rem}
.ac-steps-h{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;padding:0 .25rem;font-size:.86rem;font-weight:800;color:var(--ac-accent-d)}
.ac-meter{flex:1;min-width:5rem;max-width:10rem;height:7px;overflow:hidden;border-radius:99px;background:var(--ac-accent-mid)}
.ac-meter i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#38bdf8,#0284c7);transition:width .45s cubic-bezier(.22,1,.36,1)}
.ac-steps-done{padding:.18rem .65rem;border-radius:99px;font-size:.72rem;font-weight:800;background:var(--ac-emerald-soft);color:var(--ac-emerald);border:1px solid var(--ac-emerald-bdr)}
.ac-steps-list{display:grid;gap:.55rem}
.ac-step{position:relative;display:flex;align-items:flex-start;gap:.85rem;padding:.85rem 1rem;border-radius:1rem;border:1px solid var(--ac-line);background:var(--ac-card);color:var(--ac-ink);cursor:pointer;transition:border-color .2s ease,background .2s ease}
.ac-step:hover{border-color:var(--ac-accent-bdr)}
.ac-step input{position:absolute;width:1px;height:1px;margin:0;opacity:0;pointer-events:none}
.ac-box{flex:none;display:grid;place-items:center;width:1.65rem;height:1.65rem;margin-top:.1rem;border-radius:50%;border:2px solid var(--ac-accent-bdr);background:var(--ac-card);font-size:.76rem;font-weight:800;color:var(--ac-accent-d);transition:background .25s ease,border-color .25s ease,color .25s ease}
.ac-c{display:none}
.ac-step input:checked~.ac-box{border-color:var(--ac-emerald);background:var(--ac-emerald);color:#fff}
.ac-step input:checked~.ac-box .ac-n{display:none}
.ac-step input:checked~.ac-box .ac-c{display:inline}
.ac-step input:checked~.ac-stx{opacity:.58;text-decoration:line-through;text-decoration-color:var(--ac-emerald)}
.ac-step input:focus-visible~.ac-box{outline:2px solid var(--ac-accent);outline-offset:3px}

/* chat bubble + callout */
.ac-chat{padding:1.1rem 1.2rem;border-radius:.45rem 1.35rem 1.35rem 1.35rem;border-left:4px solid var(--ac-accent)}
.ac-chat-t{font-weight:600;color:var(--ac-ink);font-size:1.02em}
.ac-chip{display:inline-flex;align-items:center;gap:.4rem;padding:.24rem .72rem;border-radius:99px;font-size:.74rem;font-weight:800;color:var(--ac-accent-d);background:var(--ac-card);border:1px solid var(--ac-accent-bdr)}
.ac-ghost{display:inline-flex;align-items:center;justify-content:center;gap:.35rem;padding:.32rem .8rem;border-radius:99px;font-size:.75rem;font-weight:700;color:var(--ac-tx);background:var(--ac-card);border:1px solid var(--ac-line);transition:color .2s ease,border-color .2s ease,background .2s ease}
.ac-ghost:hover{color:var(--ac-accent-d);border-color:var(--ac-accent-bdr)}
.ac-callout{padding:1.1rem 1.2rem 1.1rem 1.3rem;border-left:4px solid var(--ac-gold);background:var(--ac-gold-soft);border-color:var(--ac-gold-bdr)}
.ac-badge{display:inline-block;margin-right:.55rem;padding:.14rem .7rem;border-radius:.55rem;font-weight:900;color:var(--ac-gold);background:var(--ac-card);border:1px solid var(--ac-gold-bdr)}
.ac-callout-t{font-weight:600;color:var(--ac-ink)}

/* call to action */
.ac-cta{overflow:hidden;padding:1.85rem 1.35rem;text-align:center;border-radius:1.5rem;border-color:var(--ac-gold-bdr);background:linear-gradient(135deg,var(--ac-gold-soft),var(--ac-card) 52%,var(--ac-accent-soft))}
.ac-cta-t{font-family:var(--ac-hd);font-size:1.24rem;font-weight:900;line-height:1.5;color:var(--ac-ink)}
.ac-btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;padding:.8rem 1.65rem;border-radius:99px;font-size:.95rem;font-weight:800;color:#fff;background:linear-gradient(135deg,#f59e0b,#ea580c);box-shadow:0 12px 26px -10px rgba(234,88,12,.7);transition:filter .2s ease,transform .22s ease}
.ac-btn:hover{filter:brightness(1.06)}
.ac-btn-sky{background:linear-gradient(135deg,#0284c7,#0369a1);box-shadow:0 12px 24px -12px rgba(3,105,161,.75)}
.ac-btn-sm{padding:.48rem 1.05rem;font-size:.82rem;box-shadow:none}

/* lists, quote, figure, rule */
.ac-list{display:grid;gap:.9rem;padding:1.1rem 1.15rem}
.ac-list>li{display:flex;align-items:flex-start;gap:.8rem}
.ac-dot{flex:none;width:.52rem;height:.52rem;margin-top:.72em;border-radius:50%;background:var(--ac-accent)}
.ac-oln{flex:none;display:grid;place-items:center;min-width:1.75rem;height:1.75rem;margin-top:.18rem;padding:0 .3rem;border-radius:.6rem;font-size:.8rem;font-weight:800;color:var(--ac-accent-d);background:var(--ac-accent-mid)}
.ac-quote{overflow:hidden;padding:1.25rem 1.3rem 1.15rem 1.6rem;font-weight:600;color:var(--ac-ink)}
.ac-quote::before{content:"";position:absolute;inset:0 auto 0 0;width:4px;background:linear-gradient(180deg,#f59e0b,var(--ac-accent))}
.ac-quote::after{content:"“";position:absolute;right:.9rem;top:-.35rem;font-family:Georgia,serif;font-size:4.5rem;line-height:1;color:rgba(245,158,11,.24);pointer-events:none}
.ac-quote-foot{display:flex;justify-content:flex-end;margin-top:.75rem}
.ac-fig{overflow:hidden;margin:.5rem 0;padding:.55rem;border-radius:1.5rem}
.ac-fig img{display:block;width:100%;height:auto;border-radius:1.1rem}
.ac-fig figcaption{padding:.65rem .5rem .2rem;text-align:center;font-size:.875rem;color:var(--ac-mute)}
.ac-hr{height:1px;margin:.6rem 0;border:0;background:linear-gradient(90deg,transparent,var(--ac-accent-bdr),transparent)}

/* top progress bar */
.ac-topbar{position:fixed;top:0;left:0;right:0;z-index:60;height:3.5px;pointer-events:none;transform-origin:0 50%;will-change:transform;background:linear-gradient(90deg,#f59e0b,#38bdf8,#0284c7)}

/* toolbar */
.ac-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.7rem;margin-bottom:1.15rem;padding:.65rem .75rem .65rem 1rem;border-radius:1.25rem}
.ac-live{display:inline-flex;align-items:center;gap:.55rem;font-size:.84rem;font-weight:800;color:var(--ac-ink)}
.ac-live small{font-size:.74rem;font-weight:700;color:var(--ac-mute)}
.ac-pulse{width:.52rem;height:.52rem;border-radius:50%;background:var(--ac-accent);box-shadow:0 0 0 4px rgba(56,189,248,.25);animation:ac-pulse 2.6s ease-in-out infinite}
@keyframes ac-pulse{50%{box-shadow:0 0 0 8px rgba(56,189,248,0)}}
.ac-tools{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem}
.ac-listen-grp{display:inline-flex;align-items:center;gap:.35rem}
.ac-listen{display:inline-flex;align-items:center;gap:.4rem;height:2.25rem;padding:0 .95rem;border-radius:99px;font-size:.8rem;font-weight:800;color:#fff;background:var(--ac-accent-d);transition:filter .2s ease}
.ac-listen:hover{filter:brightness(1.08)}
.ac-seg{display:inline-flex;gap:.15rem;padding:.2rem;border-radius:99px;background:var(--ac-accent-mid)}
.ac-segb{min-width:2.15rem;height:1.95rem;padding:0 .55rem;border-radius:99px;font-weight:800;line-height:1;color:var(--ac-mute);display:inline-flex;align-items:center;justify-content:center;gap:.25rem;transition:background .2s ease,color .2s ease,box-shadow .2s ease}
.ac-segb:hover{color:var(--ac-ink)}
.ac-segb[aria-pressed="true"]{color:var(--ac-ink);background:var(--ac-card);box-shadow:0 1px 2px rgba(15,23,42,.12)}

/* resume banner */
.ac-resume{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:1.25rem;padding:.85rem 1.05rem}
.ac-resume p{font-size:.9rem;font-weight:700;color:var(--ac-ink)}
.ac-resume-b{display:flex;align-items:center;gap:.5rem}

/* in-article contents */
.ac-toc{margin-bottom:1.5rem;padding:1.1rem}
.ac-toc-h{display:flex;align-items:center;justify-content:space-between;gap:.75rem;width:100%;text-align:left}
.ac-toc-t{display:flex;align-items:center;gap:.65rem;font-family:var(--ac-hd);font-size:1.05rem;font-weight:800;color:var(--ac-ink)}
.ac-toc-c{display:inline-flex;align-items:center;gap:.55rem;font-size:.78rem;font-weight:700;color:var(--ac-mute)}
.ac-chev{display:inline-block;width:.5rem;height:.5rem;margin-top:-.2rem;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .4s cubic-bezier(.22,1,.36,1),margin .4s ease}
.ac-toc-h[aria-expanded="true"] .ac-chev{margin-top:.2rem;transform:rotate(-135deg)}
.ac-toc-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s cubic-bezier(.22,1,.36,1)}
.ac-toc-body[data-open="true"]{grid-template-rows:1fr}
.ac-toc-in{min-height:0;overflow:hidden;visibility:hidden;transition:visibility 0s linear .42s}
.ac-toc-body[data-open="true"] .ac-toc-in{visibility:visible;transition-delay:0s}
.ac-toc-list{display:grid;gap:.5rem;padding-top:1rem}
@media (min-width:640px){.ac-toc-list{grid-template-columns:1fr 1fr}}
.ac-toc-a{display:flex;align-items:center;gap:.7rem;height:100%;padding:.6rem .78rem;border-radius:.9rem;font-size:.9rem;font-weight:600;line-height:1.35;color:var(--ac-tx);border:1px solid var(--ac-line);background:var(--ac-card);transition:border-color .2s ease,background .2s ease}
.ac-toc-a:hover{border-color:var(--ac-accent-bdr)}
.ac-toc-a[aria-current="location"]{color:var(--ac-ink);font-weight:800;background:var(--ac-accent-mid);border-color:var(--ac-accent-bdr)}
.ac-toc-n{flex:none;display:grid;place-items:center;width:1.7rem;height:1.7rem;border-radius:.55rem;font-size:.75rem;font-weight:800;color:var(--ac-accent-d);background:var(--ac-accent-mid)}
.ac-toc-x{min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}

/* end-of-article engagement & share card */
.ac-endcard{margin-top:2rem;padding:1.5rem 1.25rem;text-align:center;border-radius:1.5rem;background:linear-gradient(135deg,var(--ac-accent-soft),var(--ac-card) 50%,var(--ac-gold-soft));border:1px solid var(--ac-accent-bdr)}
.ac-endcard-title{font-family:var(--ac-hd);font-size:1.2rem;font-weight:900;color:var(--ac-ink)}
.ac-endcard-sub{margin-top:.35rem;font-size:.88rem;color:var(--ac-mute)}
.ac-react-row{display:flex;flex-wrap:wrap;justify-content:center;gap:.55rem;margin-top:1rem}
.ac-react-btn{display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .95rem;border-radius:99px;font-size:.82rem;font-weight:800;border:1px solid var(--ac-line);background:var(--ac-card);color:var(--ac-tx);transition:all .2s ease}
.ac-react-btn:hover{border-color:var(--ac-accent-bdr);color:var(--ac-ink)}
.ac-react-btn[aria-pressed="true"]{background:var(--ac-gold-soft);border-color:var(--ac-gold-bdr);color:var(--ac-gold);transform:scale(1.03)}
.ac-share-row{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem;margin-top:1.1rem;padding-top:1rem;border-top:1px dashed var(--ac-line)}
.ac-wa-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.58rem 1.2rem;border-radius:99px;font-size:.84rem;font-weight:800;color:#fff;background:#16a34a;box-shadow:0 10px 22px -12px rgba(22,163,74,.85);transition:filter .2s ease,transform .2s ease}
.ac-wa-btn:hover{filter:brightness(1.06)}

/* progress ring (dock + side rail) */
.ac-ring{position:relative;flex:none;display:grid;place-items:center;width:2.6rem;height:2.6rem;border-radius:50%;background:conic-gradient(var(--ac-accent) calc(var(--p) * 1%),var(--ac-accent-mid) 0)}
.ac-ring::before{content:"";position:absolute;inset:4px;border-radius:50%;background:var(--ac-card)}
.ac-ring b{position:relative;font-size:.7rem;font-weight:800;color:var(--ac-ink)}

/* floating dock (phones / tablets) */
.ac-dockwrap{position:sticky;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:30;display:flex;justify-content:center;margin-top:1.5rem;pointer-events:none;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .35s ease,transform .45s cubic-bezier(.22,1,.36,1),visibility 0s linear .45s}
.ac-dockwrap[data-show="true"]{opacity:1;visibility:visible;transform:none;transition-delay:0s}
.ac-dock{position:relative;pointer-events:auto;display:flex;align-items:center;gap:.5rem;width:min(100%,26rem);padding:.4rem;border-radius:99px;border:1px solid var(--ac-line);background:var(--ac-card);box-shadow:0 18px 36px -16px rgba(2,132,199,.45),0 2px 6px rgba(15,23,42,.08)}
.ac-dock-b{display:flex;flex:1;align-items:center;justify-content:space-between;gap:.5rem;min-width:0;padding:.3rem .7rem;border-radius:99px;text-align:left;color:var(--ac-ink)}
.ac-dock-t{display:grid;min-width:0}
.ac-dock-t span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:.85rem;font-weight:700}
.ac-dock-t small{font-size:.72rem;font-weight:600;color:var(--ac-mute)}
.ac-flip{transform:rotate(180deg)}
.ac-up{flex:none;display:grid;place-items:center;width:2.4rem;height:2.4rem;border-radius:50%;color:#fff;background:var(--ac-accent-d);transition:filter .2s ease}
.ac-up:hover{filter:brightness(1.1)}
.ac-sheet{position:absolute;left:0;right:0;bottom:calc(100% + .7rem);display:grid;gap:.3rem;max-height:min(50vh,22rem);overflow:auto;padding:.5rem;border-radius:1.25rem;border:1px solid var(--ac-line);background:var(--ac-card);box-shadow:0 24px 48px -20px rgba(2,132,199,.45);transform-origin:bottom center;animation:ac-pop .3s cubic-bezier(.22,1,.36,1) both}
@keyframes ac-pop{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}
.ac-sheet-i{display:flex;align-items:center;gap:.7rem;padding:.5rem .6rem;border-radius:.9rem;font-size:.88rem;font-weight:600;line-height:1.35;text-align:left;color:var(--ac-tx)}
.ac-sheet-i:hover{background:var(--ac-accent-soft)}
.ac-sheet-i[aria-current="location"]{color:var(--ac-ink);background:var(--ac-accent-mid)}

/* desktop side rail (sticky "On this page") */
.ac-rail{display:none}
.ac-rail-top{display:flex;align-items:center;gap:.75rem}
.ac-rail-meta strong{display:block;font-size:.95rem;font-weight:800;color:var(--ac-ink)}
.ac-rail-meta span{font-size:.78rem;color:var(--ac-mute)}
.ac-rail-h{font-size:.8rem;font-weight:700;color:var(--ac-mute)}
.ac-rail-l{display:grid;gap:.1rem;margin-top:.5rem;border-left:2px solid var(--ac-line)}
.ac-rail-a{display:block;margin-left:-2px;padding:.4rem .7rem;border-left:2px solid transparent;font-size:.84rem;font-weight:500;line-height:1.4;color:var(--ac-mute);transition:color .2s ease,border-color .2s ease,background .2s ease}
.ac-rail-a:hover{color:var(--ac-ink)}
.ac-rail-a[aria-current="location"]{color:var(--ac-accent-d);font-weight:700;border-left-color:var(--ac-accent);background:var(--ac-accent-soft)}
@media (min-width:1360px){
  .ac-rail{display:block;position:absolute;top:0;bottom:0;left:100%;width:15rem;margin-left:2rem}
  .ac-rail-in{position:sticky;top:1.5rem;display:grid;gap:1rem;max-height:calc(100vh - 3rem);overflow:auto;padding:1rem}
  .ac-dockwrap,.ac-toc{display:none}
}

@media (hover:hover){.ac-btn:hover,.ac-wa-btn:hover{transform:translateY(-2px)}}
@media print{.ac-toolbar,.ac-toc,.ac-rail,.ac-dockwrap,.ac-topbar,.ac-resume,.ac-anchor,.ac-endcard{display:none!important}.ac-tile{box-shadow:none}}
@media (prefers-reduced-motion:reduce){.ac-pulse,.ac-sheet{animation:none}.ac-root *{transition:none!important}}
`;

const FALLBACK_PILL =
  "inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-400 hover:text-sky-700";

const SIZE_KEY = "vx-reader-size";
const THEME_KEY = "vx-reader-theme";
const RESUME_KEY = "vx-resume:";
const REACT_KEY = "vx-react:";
const CHECKLIST_KEY = "vx-steps:";

/* ═══════════════════════════ Patterns / helpers ═══════════════════════════ */

const IMG_URL = String.raw`(https?:\/\/[^)\s]+|\/(?!\/)[^)\s]*)`;
const LINK_URL = String.raw`(https?:\/\/[^)\s]+|\/(?!\/)[^)\s]*|#[^)\s]*|mailto:[^)\s]+|tel:[^)\s]+)`;

const INLINE_SRC = [
  String.raw`!\[([^\]]*)\]\(${IMG_URL}\)`,
  String.raw`\[([^\]]+)\]\(${LINK_URL}\)`,
  String.raw`\*\*(.+?)\*\*`,
  String.raw`\*([^*\n]+)\*`,
  "`([^`]+)`",
].join("|");

const CTA_LINK_SRC = String.raw`\[([^\]]+)\]\(${LINK_URL}\)`;

const IMG_BLOCK_RE = /^!\[([^\]]*)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)$/;
const HR_RE = /^---+$/;
const HEADING_MD_RE = /^(#{1,6})(?:\s+(.*))?$/;
const QUOTE_RE = /^>\s?/;
const BULLET_RE = /^[-•*]\s+/;
const ORDERED_RE = /^\d{1,2}[.)]\s+/;
const SENTENCE_END_RE = /[।.]$/;
const COLON_END_RE = /[:：]$/;
const HEADING_END_RE = new RegExp("[!🏆🚀🔥✨💓🎯⚡]\\uFE0F?$", "u");
const CALLOUT_RE =
  /^(?:\*\*)?(नतीजा\?|सच्चाई\?|क्यों\?|याद रखें:|ध्यान दें:|ध्यान रखें:|नोट:|टिप:)(?:\*\*)?\s+(.+)$/;

const MAX_STEPS = 12;

function stripMd(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|[*`]/g, "")
    .trim();
}

function makeSectionId(prefix: string, count: number, titleText: string): string {
  const clean = stripMd(titleText)
    .toLowerCase()
    .replace(/['"“”‘’`~!@#$%^&*()+=[\]{};:\\|,.<>/?!🏆🚀🔥✨💓🎯⚡]+/gu, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)
    .replace(/-$/g, "");
  return clean ? `${prefix}-${count}-${clean}` : `${prefix}-${count}`;
}

function countWords(text: string): number {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

function timeLeft(pct: number, mins: number): string {
  if (pct >= 98) return "Finished";
  const left = Math.max(1, Math.ceil(mins * (1 - pct / 100)));
  return `${left} min left`;
}

function motion(): ScrollBehavior {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function renderLink(
  label: ReactNode,
  href: string,
  key: string,
  cls: string,
  arrow = false
): ReactNode {
  const isInternal = href.startsWith("/") && !href.startsWith("//");
  const isExternal = /^https?:\/\//i.test(href);

  if (isInternal) {
    return (
      <Link key={key} href={href} className={cls}>
        {label}
        {arrow && <Icon name="arrowRight" size={16} />}
      </Link>
    );
  }
  if (isExternal) {
    return (
      <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
        {arrow && <Icon name="external" size={16} />}
      </a>
    );
  }
  return (
    <a key={key} href={href} className={cls}>
      {label}
    </a>
  );
}

function renderInline(text: string, keyPrefix = "inl"): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = new RegExp(INLINE_SRC, "g");

  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const key = `${keyPrefix}-${i}`;

    if (m[2] !== undefined) {
      parts.push(
        <img
          key={key}
          src={m[2]}
          alt={m[1] || "Vedoxa blog illustration"}
          loading="lazy"
          decoding="async"
          className="ac-inimg"
        />
      );
    } else if (m[4] !== undefined) {
      parts.push(renderLink(renderInline(m[3], `${key}-l`), m[4], key, "ac-a"));
    } else if (m[5] !== undefined) {
      parts.push(
        <strong key={key} className="ac-strong">
          {renderInline(m[5], `${key}-b`)}
        </strong>
      );
    } else if (m[6] !== undefined) {
      parts.push(
        <em key={key} className="ac-em">
          {m[6]}
        </em>
      );
    } else if (m[7] !== undefined) {
      parts.push(
        <code key={key} className="ac-code">
          {m[7]}
        </code>
      );
    }

    last = m.index + m[0].length;
    i++;
  }

  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function splitCta(text: string): {
  plain: string;
  links: { label: string; href: string }[];
} {
  const links: { label: string; href: string }[] = [];
  const re = new RegExp(CTA_LINK_SRC, "g");
  const plain = text
    .replace(re, (_match: string, label: string, href: string) => {
      links.push({ label: stripMd(label), href });
      return "";
    })
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s:–—-]+|[\s–—-]+$/g, "")
    .trim();
  return { plain, links };
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function useFlash(ms = 2000) {
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const flash = useCallback(() => {
    setOn(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), ms);
  }, [ms]);

  return [on, flash] as const;
}

/* ═══════════════════════════════ Parser ═══════════════════════════════ */

export type ParsedBlock =
  | { t: "h2"; num?: string; title: string; subtitle?: string; id: string }
  | { t: "h3"; text: string; id: string }
  | { t: "lead"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[]; start: number }
  | { t: "steps"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "chat"; text: string }
  | { t: "cta"; text: string }
  | { t: "labelCard"; label: string; body: string; icon: IconName }
  | { t: "callout"; badge: string; body: string }
  | { t: "img"; alt: string; src: string }
  | { t: "hr" };

export type TocItem = { id: string; num?: string; text: string };

function matchNumberedHeading(rawLine: string): {
  num: string;
  title: string;
  subtitle?: string;
} | null {
  const cleaned = rawLine
    .trim()
    .replace(/^\*\*+/, "")
    .replace(/\*\*+$/, "")
    .trim();

  const m = cleaned.match(/^(\d{1,2})\.\s+(.+)$/);
  if (!m) return null;

  const num = m[1];
  const rest = m[2].trim();

  if (rest.length > 115 || SENTENCE_END_RE.test(rest)) return null;

  if (!rest.includes("](")) {
    const colonIdx = rest.indexOf(":");
    if (colonIdx > 2 && colonIdx < rest.length - 2) {
      const title = rest.slice(0, colonIdx).replace(/\*\*/g, "").trim();
      const subtitle = rest.slice(colonIdx + 1).replace(/\*\*/g, "").trim();
      if (title && subtitle) return { num, title, subtitle };
    }
  }

  return { num, title: rest.replace(/\*\*/g, "").trim() };
}

function isSmartSubheading(line: string): boolean {
  const clean = line.replace(/\*\*/g, "").trim();
  return (
    clean.length > 0 &&
    clean.length < 62 &&
    !SENTENCE_END_RE.test(clean) &&
    HEADING_END_RE.test(clean) &&
    !clean.includes("http") &&
    !line.includes("](")
  );
}

function matchLabelCard(line: string): { label: string; body: string } | null {
  const cleaned = line.replace(/^\*\*+/, "");
  const m = cleaned.match(/^([^:\n]{2,42}?)(?:\*\*)?:(?:\*\*)?\s+(.+)$/);
  if (!m) return null;

  const label = m[1].replace(/\*\*/g, "").trim();
  const body = m[2].replace(/\*\*$/, "").trim();

  if (
    !label ||
    label.startsWith("[") ||
    label.includes("http") ||
    /^\d+[.)]/.test(label) ||
    /[।.?!]/.test(label) ||
    label.split(/\s+/).length > 8 ||
    body.length < 10
  ) {
    return null;
  }
  return { label, body };
}

function pickCardIcon(label: string): IconName {
  const l = label.toLowerCase();
  if (
    l.includes("सिंड्रोम") ||
    l.includes("बॉयफ्रेंड") ||
    l.includes("ढिंढोरा") ||
    l.includes("रोतलू") ||
    l.includes("आम लड़का") ||
    l.includes("गलती") ||
    l.includes("red flag")
  ) {
    return "flag";
  }
  if (
    l.includes("गेम चेंजर") ||
    l.includes("ब्रह्मास्त्र") ||
    l.includes("सीक्रेट") ||
    l.includes("हाई-पॉइंट") ||
    l.includes("निकनेम")
  ) {
    return "zap";
  }
  return "star";
}

function isBlockStart(line: string): boolean {
  return (
    IMG_BLOCK_RE.test(line) ||
    HR_RE.test(line) ||
    HEADING_MD_RE.test(line) ||
    line.startsWith("💬") ||
    line.startsWith("👉") ||
    QUOTE_RE.test(line) ||
    BULLET_RE.test(line) ||
    matchNumberedHeading(line) !== null ||
    isSmartSubheading(line) ||
    CALLOUT_RE.test(line) ||
    matchLabelCard(line) !== null
  );
}

function collectRun(
  lines: string[],
  start: number,
  re: RegExp,
  accept?: (line: string) => boolean
): { items: string[]; next: number } {
  const items: string[] = [];
  let j = start;

  while (j < lines.length) {
    let k = j;
    while (k < lines.length && !lines[k].trim()) k++;
    if (k >= lines.length) break;

    const l = lines[k].trim();
    if (!re.test(l) || (accept && !accept(l))) break;

    items.push(l.replace(re, "").trim());
    j = k + 1;
  }

  return { items, next: j };
}

export function parseArticleContent(content: string): {
  blocks: ParsedBlock[];
  toc: TocItem[];
} {
  const blocks: ParsedBlock[] = [];
  const toc: TocItem[] = [];
  let hCount = 0;
  let expectChecklistSteps = false;
  let hasLead = false;

  const pushH2 = (h: { num?: string; title: string; subtitle?: string }) => {
    hCount += 1;
    const fullText = stripMd(h.subtitle ? `${h.title}: ${h.subtitle}` : h.title);
    const id = makeSectionId("section", hCount, h.title);
    toc.push({
      id,
      num: h.num,
      text: fullText,
    });
    blocks.push({ t: "h2", num: h.num, title: h.title, subtitle: h.subtitle, id });
  };

  const rawLines = String(content || "")
    .replace(/\r\n?/g, "\n")
    .split("\n");

  let i = 0;
  while (i < rawLines.length) {
    const line = rawLines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    const img = line.match(IMG_BLOCK_RE);
    if (img) {
      expectChecklistSteps = false;
      blocks.push({ t: "img", alt: img[1], src: img[2] });
      i++;
      continue;
    }

    if (HR_RE.test(line)) {
      expectChecklistSteps = false;
      blocks.push({ t: "hr" });
      i++;
      continue;
    }

    const hm = line.match(HEADING_MD_RE);
    if (hm) {
      expectChecklistSteps = false;
      const rawTitle = (hm[2] || "").trim();
      if (rawTitle) {
        if (hm[1].length >= 3) {
          hCount += 1;
          blocks.push({ t: "h3", text: rawTitle, id: makeSectionId("sub", hCount, rawTitle) });
        } else {
          pushH2(matchNumberedHeading(rawTitle) ?? { title: rawTitle });
        }
      }
      i++;
      continue;
    }

    const numbered = matchNumberedHeading(line);
    if (numbered) {
      expectChecklistSteps = false;
      pushH2(numbered);
      i++;
      continue;
    }

    if (line.startsWith("💬")) {
      expectChecklistSteps = false;
      blocks.push({ t: "chat", text: line.replace(/^💬\s*/, "").trim() });
      i++;
      continue;
    }

    if (line.startsWith("👉")) {
      expectChecklistSteps = false;
      blocks.push({ t: "cta", text: line.replace(/^👉\s*/, "").trim() });
      i++;
      continue;
    }

    if (QUOTE_RE.test(line)) {
      expectChecklistSteps = false;
      const qLines: string[] = [];
      while (i < rawLines.length && QUOTE_RE.test(rawLines[i].trim())) {
        const q = rawLines[i].trim().replace(QUOTE_RE, "").trim();
        if (q) qLines.push(q);
        i++;
      }
      if (qLines.length) blocks.push({ t: "quote", text: qLines.join(" ") });
      continue;
    }

    if (BULLET_RE.test(line)) {
      expectChecklistSteps = false;
      const run = collectRun(rawLines, i, BULLET_RE);
      blocks.push({ t: "ul", items: run.items });
      i = run.next;
      continue;
    }

    if (ORDERED_RE.test(line)) {
      const run = collectRun(rawLines, i, ORDERED_RE, (l) => matchNumberedHeading(l) === null);
      if (run.items.length >= 2) {
        expectChecklistSteps = false;
        blocks.push({ t: "ol", items: run.items, start: parseInt(line, 10) || 1 });
        i = run.next;
        continue;
      }
    }

    if (isSmartSubheading(line)) {
      expectChecklistSteps = false;
      hCount += 1;
      const cleanSub = line.replace(/\*\*/g, "").trim();
      blocks.push({ t: "h3", text: cleanSub, id: makeSectionId("sub", hCount, cleanSub) });
      i++;
      continue;
    }

    const callout = line.match(CALLOUT_RE);
    if (callout) {
      expectChecklistSteps = false;
      blocks.push({ t: "callout", badge: callout[1], body: callout[2].trim() });
      i++;
      continue;
    }

    const card = matchLabelCard(line);
    if (card) {
      expectChecklistSteps = false;
      blocks.push({
        t: "labelCard",
        label: card.label,
        body: card.body,
        icon: pickCardIcon(card.label),
      });
      i++;
      continue;
    }

    if (
      expectChecklistSteps &&
      line.length < 135 &&
      !COLON_END_RE.test(line) &&
      !line.includes("](/")
    ) {
      const stepItems: string[] = [];
      let j = i;
      while (j < rawLines.length && stepItems.length < MAX_STEPS) {
        const sLine = rawLines[j].trim();
        if (!sLine) {
          j++;
          continue;
        }
        if (
          sLine.length >= 135 ||
          COLON_END_RE.test(sLine) ||
          sLine.includes("](/") ||
          isBlockStart(sLine)
        ) {
          break;
        }
        stepItems.push(sLine.replace(ORDERED_RE, ""));
        j++;
      }
      expectChecklistSteps = false;
      if (stepItems.length >= 2) {
        blocks.push({ t: "steps", items: stepItems });
        i = j;
        continue;
      }
    }

    expectChecklistSteps = COLON_END_RE.test(line);

    const asLead = !hasLead && blocks.every((x) => x.t === "img" || x.t === "hr");
    if (asLead) hasLead = true;
    blocks.push(asLead ? { t: "lead", text: line } : { t: "p", text: line });
    i++;
  }

  return { blocks, toc };
}

/* ═════════════════════ Listen (text-to-speech with speed control) ═════════════════════ */

function toSpeech(blocks: ParsedBlock[]): string[] {
  const out: string[] = [];

  const add = (raw: string) => {
    const clean = stripMd(raw)
      .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!clean) return;

    const parts = clean.match(/[^।.!?]+[।.!?]*/g) ?? [clean];
    let buf = "";
    for (const p of parts) {
      if (buf && (buf + p).length > 180) {
        out.push(buf.trim());
        buf = p;
      } else {
        buf += p;
      }
    }
    if (buf.trim()) out.push(buf.trim());
  };

  for (const b of blocks) {
    switch (b.t) {
      case "h2":
        add(b.subtitle ? `${b.title}. ${b.subtitle}` : b.title);
        break;
      case "h3":
      case "lead":
      case "p":
      case "quote":
      case "chat":
        add(b.text);
        break;
      case "ul":
      case "ol":
      case "steps":
        b.items.forEach(add);
        break;
      case "labelCard":
        add(`${b.label}. ${b.body}`);
        break;
      case "callout":
        add(`${b.badge} ${b.body}`);
        break;
      default:
        break;
    }
  }
  return out;
}

type SpeechStatus = "idle" | "playing" | "paused";
const SPEEDS = [0.9, 1.0, 1.2] as const;

function useSpeech(chunks: string[]) {
  const [status, setStatus] = useState<SpeechStatus>("idle");
  const [supported, setSupported] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const session = useRef(0);
  const pos = useRef(0);
  const rateRef = useRef<number>(SPEEDS[1]);

  useEffect(() => {
    rateRef.current = SPEEDS[speedIdx];
  }, [speedIdx]);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      session.current += 1;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const start = useCallback(
    (from: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window) || !chunks.length) return;
      const synth = window.speechSynthesis;
      const mine = ++session.current;
      synth.cancel();

      const run = (i: number) => {
        if (mine !== session.current) return;
        if (i >= chunks.length) {
          pos.current = 0;
          setStatus("idle");
          return;
        }
        pos.current = i;
        const u = new SpeechSynthesisUtterance(chunks[i]);
        u.lang = /[\u0900-\u097F]/.test(chunks[i]) ? "hi-IN" : "en-IN";
        u.rate = rateRef.current;
        u.onend = () => run(i + 1);
        u.onerror = () => {
          if (mine === session.current) setStatus("idle");
        };
        synth.speak(u);
      };

      run(from);
      setStatus("playing");
    },
    [chunks]
  );

  const pause = useCallback(() => {
    session.current += 1;
    window.speechSynthesis.cancel();
    setStatus("paused");
  }, []);

  const stop = useCallback(() => {
    session.current += 1;
    window.speechSynthesis.cancel();
    pos.current = 0;
    setStatus("idle");
  }, []);

  const toggle = useCallback(() => {
    if (status === "playing") pause();
    else if (status === "paused") start(pos.current);
    else start(0);
  }, [status, pause, start]);

  const cycleSpeed = useCallback(() => {
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(nextIdx);
    rateRef.current = SPEEDS[nextIdx];
    if (status === "playing") {
      start(pos.current);
    }
  }, [speedIdx, status, start]);

  return { supported, status, speed: SPEEDS[speedIdx], toggle, stop, cycleSpeed };
}

/* ═════════════════════════ Small client widgets ═════════════════════════ */

export function CopyLinkButton({ url, className }: { url: string; className?: string }) {
  const [copied, flash] = useFlash();

  const onClick = async () => {
    if (await copyToClipboard(url)) flash();
  };

  return (
    <>
      <button type="button" onClick={onClick} className={className ?? FALLBACK_PILL}>
        <Icon name={copied ? "check" : "link"} />
        {copied ? "Link copied" : "Copy link"}
      </button>
      <span className="sr-only" role="status">
        {copied ? "Link copied" : ""}
      </span>
    </>
  );
}

export function NativeShareButton({
  url,
  title,
  className,
}: {
  url: string;
  title: string;
  className?: string;
}) {
  const [can, setCan] = useState(false);

  useEffect(() => {
    setCan(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  if (!can) return null;

  const onClick = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      // user closed the share sheet
    }
  };

  return (
    <button type="button" onClick={onClick} className={className ?? FALLBACK_PILL}>
      <Icon name="share" />
      Share
    </button>
  );
}

function SectionLink({ id }: { id: string }) {
  const [copied, flash] = useFlash();

  const onClick = async () => {
    const { origin, pathname, search } = window.location;
    if (await copyToClipboard(`${origin}${pathname}${search}#${id}`)) flash();
  };

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className="ac-anchor"
        aria-label="Copy link to this section"
        title="Copy link to this section"
      >
        <Icon name={copied ? "check" : "link"} size={14} />
      </button>
      <span className="sr-only" role="status">
        {copied ? "Section link copied" : ""}
      </span>
    </>
  );
}

function ChatBlock({ text, k }: { text: string; k: string }) {
  const [copied, flash] = useFlash();

  const onCopy = async () => {
    const clean = stripMd(text).replace(/^["“”]+|["“”]+$/g, "");
    if (await copyToClipboard(clean)) flash();
  };

  return (
    <div className="ac-tile ac-sky ac-chat">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="ac-chip">
          <Icon name="chat" size={13} />
          Chat Example
        </span>
        <button type="button" onClick={onCopy} className="ac-ghost">
          <Icon name={copied ? "check" : "copy"} size={13} />
          {copied ? "Copied!" : "Copy line"}
        </button>
      </div>
      <p className="ac-chat-t">{renderInline(text, k)}</p>
      <span className="sr-only" role="status">
        {copied ? "Line copied" : ""}
      </span>
    </div>
  );
}

function QuoteBlock({ text, k }: { text: string; k: string }) {
  const [copied, flash] = useFlash();

  const onCopy = async () => {
    const clean = stripMd(text);
    if (await copyToClipboard(`"${clean}"`)) flash();
  };

  return (
    <blockquote className="ac-tile ac-sky ac-quote">
      <div>{renderInline(text, k)}</div>
      <div className="ac-quote-foot">
        <button type="button" onClick={onCopy} className="ac-ghost">
          <Icon name={copied ? "check" : "copy"} size={12} />
          {copied ? "Quote copied!" : "Copy quote"}
        </button>
      </div>
    </blockquote>
  );
}

function StepsBlock({ items, k, storageKey }: { items: string[]; k: string; storageKey?: string }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    if (!storageKey) return;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === items.length) {
          setDone(parsed.map(Boolean));
        }
      }
    } catch {
      // ignore
    }
  }, [storageKey, items.length]);

  const updateDone = (next: boolean[]) => {
    setDone(next);
    if (storageKey) {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  };

  const count = done.filter(Boolean).length;
  const pct = Math.round((count / Math.max(items.length, 1)) * 100);
  const toggle = (j: number) => updateDone(done.map((v, i) => (i === j ? !v : v)));

  return (
    <div className="ac-tile ac-sky ac-steps">
      <div className="ac-steps-h">
        <span>
          Action Checklist: {count}/{items.length}
        </span>
        <span className="ac-meter" aria-hidden="true">
          <i style={{ width: `${pct}%` }} />
        </span>
        {count === items.length && items.length > 0 && (
          <span className="ac-steps-done">All Done!</span>
        )}
        {count > 0 && (
          <button
            type="button"
            className="ac-ghost"
            onClick={() => updateDone(items.map(() => false))}
          >
            <Icon name="reset" size={13} />
            Reset
          </button>
        )}
      </div>
      <ol role="list" className="ac-steps-list">
        {items.map((item, j) => (
          <li key={j}>
            <label className="ac-step">
              <input type="checkbox" checked={!!done[j]} onChange={() => toggle(j)} />
              <span className="ac-box" aria-hidden="true">
                <span className="ac-n">{j + 1}</span>
                <span className="ac-c">✓</span>
              </span>
              <span className="ac-stx min-w-0 flex-1">{renderInline(item, `${k}-stp-${j}`)}</span>
            </label>
          </li>
        ))}
      </ol>
      <span className="sr-only" role="status">
        {count} of {items.length} complete
      </span>
    </div>
  );
}

function KeyTakeawaysCard({ points, isHindi }: { points: string[]; isHindi: boolean }) {
  if (points.length < 2) return null;

  return (
    <div className="ac-tile ac-summary">
      <div className="ac-summary-h">
        <span className="ac-summary-title">
          <Icon name="sparkles" size={17} />
          {isHindi ? "इस आर्टिकल में आप क्या सीखेंगे" : "Key Takeaways"}
        </span>
        <span className="ac-summary-badge">{points.length} Insights</span>
      </div>
      <ul role="list" className="ac-summary-list">
        {points.map((pt, i) => (
          <li key={i} className="ac-summary-item">
            <span className="ac-summary-dot" aria-hidden="true">
              {i + 1}
            </span>
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TocCard({ toc, activeId }: { toc: TocItem[]; activeId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Table of contents" className="ac-tile ac-sky ac-toc">
      <button
        type="button"
        className="ac-toc-h"
        aria-expanded={open}
        aria-controls="ac-toc-list"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="ac-toc-t">
          <span className="ac-ico" aria-hidden="true">
            <Icon name="list" size={16} />
          </span>
          Jump to Section
        </span>
        <span className="ac-toc-c">
          <span>{toc.length} sections</span>
          <span className="ac-chev" aria-hidden="true" />
        </span>
      </button>
      <div className="ac-toc-body" data-open={open}>
        <div className="ac-toc-in">
          <ol id="ac-toc-list" role="list" className="ac-toc-list">
            {toc.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="ac-toc-a"
                  aria-current={item.id === activeId ? "location" : undefined}
                >
                  <span className="ac-toc-n">{item.num ? item.num.padStart(2, "0") : idx + 1}</span>
                  <span className="ac-toc-x">{item.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </nav>
  );
}

function EndOfArticleCard({
  articleId,
  pct,
  isHindi,
}: {
  articleId?: string;
  pct: number;
  isHindi: boolean;
}) {
  const [reaction, setReaction] = useState<string | null>(null);
  const [copied, flash] = useFlash();

  useEffect(() => {
    if (!articleId) return;
    try {
      const saved = window.localStorage.getItem(REACT_KEY + articleId);
      if (saved) setReaction(saved);
    } catch {
      // ignore
    }
  }, [articleId]);

  const chooseReaction = (id: string) => {
    const next = reaction === id ? null : id;
    setReaction(next);
    if (articleId) {
      try {
        if (next) window.localStorage.setItem(REACT_KEY + articleId, next);
        else window.localStorage.removeItem(REACT_KEY + articleId);
      } catch {
        // ignore
      }
    }
  };

  const shareOnWhatsApp = () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const text = isHindi
      ? `यह आर्टिकल बहुत काम का है, एक बार ज़रूर पढ़ें: ${url}`
      : `Found this super useful article, worth reading: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const copyCurrentUrl = async () => {
    if (typeof window === "undefined") return;
    if (await copyToClipboard(window.location.href)) flash();
  };

  const reactions = isHindi
    ? [
        { id: "helpful", label: "बहुत काम का था", icon: "sparkles" as IconName },
        { id: "loved", label: "पसंद आया", icon: "heart" as IconName },
        { id: "saved", label: "सेव किया", icon: "bookmark" as IconName },
      ]
    : [
        { id: "helpful", label: "Super Helpful", icon: "sparkles" as IconName },
        { id: "loved", label: "Loved It", icon: "heart" as IconName },
        { id: "saved", label: "Bookmarked", icon: "bookmark" as IconName },
      ];

  return (
    <div className="ac-tile ac-endcard">
      <h3 className="ac-endcard-title">
        {pct >= 85
          ? isHindi
            ? "🎉 बढ़िया! आपने यह पूरा गाइड पढ़ लिया"
            : "🎉 Awesome! You Finished This Guide"
          : isHindi
            ? "क्या यह जानकारी आपके काम आई?"
            : "Did You Find This Guide Valuable?"}
      </h3>
      <p className="ac-endcard-sub">
        {isHindi
          ? "अगर यह आर्टिकल पसंद आया, तो अपने किसी दोस्त के साथ ज़रूर शेयर करें।"
          : "Share this with a friend who needs to read this today."}
      </p>

      <div className="ac-react-row">
        {reactions.map((r) => (
          <button
            key={r.id}
            type="button"
            className="ac-react-btn"
            aria-pressed={reaction === r.id}
            onClick={() => chooseReaction(r.id)}
          >
            <Icon name={r.icon} size={15} />
            {r.label}
          </button>
        ))}
      </div>

      <div className="ac-share-row">
        <button type="button" className="ac-wa-btn" onClick={shareOnWhatsApp}>
          <Icon name="whatsapp" size={16} />
          {isHindi ? "WhatsApp पर शेयर करें" : "Share on WhatsApp"}
        </button>
        <button type="button" className="ac-ghost" onClick={copyCurrentUrl}>
          <Icon name={copied ? "check" : "link"} size={14} />
          {copied ? (isHindi ? "लिंक कॉपी हो गया!" : "Link copied!") : isHindi ? "लिंक कॉपी करें" : "Copy link"}
        </button>
      </div>
    </div>
  );
}

type Reading = { pct: number; active: string; visible: boolean };

function useReadingProgress(bodyRef: RefObject<HTMLDivElement | null>, toc: TocItem[]): Reading {
  const [state, setState] = useState<Reading>({ pct: 0, active: "", visible: false });

  useEffect(() => {
    let raf = 0;

    const calc = () => {
      raf = 0;
      const el = bodyRef.current;
      if (!el) return;

      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const raw = (vh * 0.4 - r.top) / Math.max(r.height, 1);
      const pct = Math.round(Math.min(1, Math.max(0, raw)) * 100);

      let active = "";
      for (const t of toc) {
        const h = document.getElementById(t.id);
        if (!h) continue;
        if (h.getBoundingClientRect().top <= vh * 0.3) active = t.id;
        else break;
      }

      const visible = r.top < -160 && r.bottom > vh * 0.4;
      setState((s) =>
        s.pct === pct && s.active === active && s.visible === visible ? s : { pct, active, visible }
      );
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };

    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [bodyRef, toc]);

  return state;
}

function ReadingDock({
  pct,
  visible,
  toc,
  activeId,
  label,
}: {
  pct: number;
  visible: boolean;
  toc: TocItem[];
  activeId: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasSheet = toc.length >= 2;
  const active = toc.find((t) => t.id === activeId);

  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const goTop = () => window.scrollTo({ top: 0, behavior: motion() });
  const goTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: motion(), block: "start" });
  };

  return (
    <div className="ac-dockwrap" data-show={visible}>
      <div ref={ref} className="ac-dock">
        {open && hasSheet && (
          <div className="ac-sheet" role="dialog" aria-label="Article sections">
            {toc.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className="ac-sheet-i"
                aria-current={t.id === activeId ? "location" : undefined}
                onClick={() => goTo(t.id)}
              >
                <span className="ac-toc-n">{t.num ? t.num.padStart(2, "0") : idx + 1}</span>
                <span className="min-w-0 flex-1">{t.text}</span>
              </button>
            ))}
          </div>
        )}

        <div
          className="ac-ring"
          style={{ "--p": pct } as CSSProperties}
          role="img"
          aria-label={`${pct}% read`}
        >
          <b>{pct}</b>
        </div>

        <button
          type="button"
          className="ac-dock-b"
          onClick={() => (hasSheet ? setOpen((o) => !o) : goTop())}
          aria-expanded={hasSheet ? open : undefined}
          aria-haspopup={hasSheet ? "dialog" : undefined}
        >
          <span className="ac-dock-t">
            <span>{hasSheet ? (active ? active.text : "Start of article") : `${pct}% read`}</span>
            <small>{label}</small>
          </span>
          {hasSheet && <Icon name="chevron" size={16} className={open ? undefined : "ac-flip"} />}
        </button>

        <button type="button" className="ac-up" onClick={goTop} aria-label="Back to top">
          <Icon name="up" size={16} />
        </button>
      </div>
    </div>
  );
}

function SideRail({
  pct,
  label,
  toc,
  activeId,
}: {
  pct: number;
  label: string;
  toc: TocItem[];
  activeId: string;
}) {
  const goTop = () => window.scrollTo({ top: 0, behavior: motion() });

  return (
    <aside className="ac-rail" aria-label="Reading progress and contents">
      <div className="ac-tile ac-rail-in">
        <div className="ac-rail-top">
          <div
            className="ac-ring"
            style={{ "--p": pct } as CSSProperties}
            role="img"
            aria-label={`${pct}% read`}
          >
            <b>{pct}</b>
          </div>
          <div className="ac-rail-meta">
            <strong>{pct}% read</strong>
            <span>{label}</span>
          </div>
        </div>

        {toc.length >= 2 && (
          <nav aria-label="On this page">
            <p className="ac-rail-h">On this page</p>
            <ol role="list" className="ac-rail-l">
              {toc.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="ac-rail-a"
                    aria-current={t.id === activeId ? "location" : undefined}
                  >
                    <span className="ac-toc-x">{t.text}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <button type="button" className="ac-ghost" onClick={goTop}>
          <Icon name="up" size={13} />
          Back to top
        </button>
      </div>
    </aside>
  );
}

/* ═══════════════════════════════ Block renderer ═══════════════════════════════ */

function renderBlock(b: ParsedBlock, idx: number, articleId?: string): ReactNode {
  const k = `blk-${idx}`;

  switch (b.t) {
    case "lead":
      return (
        <div key={k} className="ac-tile ac-lead">
          <span className="ac-lead-tag">
            <Icon name="sparkles" size={12} />
            Introduction
          </span>
          <p>{renderInline(b.text, k)}</p>
        </div>
      );

    case "h2":
      return (
        <div key={k} id={b.id} className="ac-h2wrap">
          <div className="ac-h2row">
            {b.num ? (
              <span className="ac-num">{b.num.padStart(2, "0")}</span>
            ) : (
              <span className="ac-bar" aria-hidden="true" />
            )}
            <div className="min-w-0 flex-1">
              <h2 className="ac-h2">{renderInline(b.title, `${k}-t`)}</h2>
              {b.subtitle && <p className="ac-sub">{renderInline(b.subtitle, `${k}-s`)}</p>}
            </div>
            <SectionLink id={b.id} />
          </div>
        </div>
      );

    case "h3":
      return (
        <h3 key={k} id={b.id} className="ac-h3">
          <span className="min-w-0">{renderInline(b.text, k)}</span>
        </h3>
      );

    case "labelCard": {
      const tone = b.icon === "flag" ? "rose" : b.icon === "zap" ? "gold" : "sky";
      const pillLabel = b.icon === "flag" ? "Avoid" : b.icon === "zap" ? "Pro Tip" : "Insight";
      return (
        <div key={k} className={`ac-tile ac-${tone} ac-card`}>
          <div className="ac-card-h">
            <span className="ac-ico" aria-hidden="true">
              <Icon name={b.icon} size={16} />
            </span>
            <h4 className="ac-card-t">{renderInline(b.label, `${k}-lbl`)}</h4>
            <span className="ac-card-pill">{pillLabel}</span>
          </div>
          <div className="ac-card-b">{renderInline(b.body, `${k}-body`)}</div>
        </div>
      );
    }

    case "steps":
      return (
        <StepsBlock
          key={k}
          items={b.items}
          k={k}
          storageKey={articleId ? `${CHECKLIST_KEY}${articleId}:${idx}` : undefined}
        />
      );

    case "chat":
      return <ChatBlock key={k} text={b.text} k={k} />;

    case "callout":
      return (
        <div key={k} className="ac-tile ac-callout">
          <span className="ac-badge">{b.badge}</span>
          <span className="ac-callout-t">{renderInline(b.body, k)}</span>
        </div>
      );

    case "cta": {
      const { plain, links } = splitCta(b.text);
      return (
        <div key={k} className="ac-tile ac-cta">
          {plain && <p className="ac-cta-t">{renderInline(plain, `${k}-t`)}</p>}
          {links.length > 0 && (
            <div
              className={`flex flex-wrap items-center justify-center gap-3 ${plain ? "mt-5" : ""}`}
            >
              {links.map((l, j) => renderLink(l.label, l.href, `${k}-btn-${j}`, "ac-btn", true))}
            </div>
          )}
        </div>
      );
    }

    case "ul":
      return (
        <ul key={k} role="list" className="ac-tile ac-list">
          {b.items.map((item, j) => (
            <li key={j}>
              <span className="ac-dot" aria-hidden="true" />
              <span className="min-w-0 flex-1">{renderInline(item, `${k}-${j}`)}</span>
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol key={k} start={b.start} role="list" className="ac-tile ac-list">
          {b.items.map((item, j) => (
            <li key={j}>
              <span className="ac-oln" aria-hidden="true">
                {b.start + j}
              </span>
              <span className="min-w-0 flex-1">{renderInline(item, `${k}-${j}`)}</span>
            </li>
          ))}
        </ol>
      );

    case "quote":
      return <QuoteBlock key={k} text={b.text} k={k} />;

    case "img":
      return (
        <figure key={k} className="ac-tile ac-fig">
          <img src={b.src} alt={b.alt || "Vedoxa article image"} loading="lazy" decoding="async" />
          {b.alt && <figcaption>{b.alt}</figcaption>}
        </figure>
      );

    case "hr":
      return <hr key={k} className="ac-hr" />;

    case "p":
    default:
      return (
        <p key={k} className="whitespace-pre-line">
          {renderInline(b.text, k)}
        </p>
      );
  }
}

/* ═══════════════════════════════ Component ═══════════════════════════════ */

type ReaderTheme = "light" | "sepia" | "dark";

export default function ArticleContent({
  content,
  articleId,
}: {
  content: string;
  articleId?: string;
}) {
  const [size, setSize] = useState<0 | 1 | 2>(1);
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>("light");
  const [resume, setResume] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const isHindi = useMemo(() => /[\u0900-\u097F]/.test(String(content || "")), [content]);
  const { blocks, toc } = useMemo(() => parseArticleContent(content), [content]);
  const nodes = useMemo(() => blocks.map((b, i) => renderBlock(b, i, articleId)), [blocks, articleId]);
  const chunks = useMemo(() => toSpeech(blocks), [blocks]);
  const totalMins = useMemo(() => Math.max(1, Math.ceil(countWords(stripMd(content)) / 200)), [content]);

  // Auto-extract top 4 value points for the Instant Highlights Card
  const keyTakeaways = useMemo(() => {
    const pts: string[] = [];
    for (const t of toc) {
      if (pts.length >= 4) break;
      if (t.text && t.text.length >= 6) pts.push(t.text);
    }
    if (pts.length < 2) {
      for (const b of blocks) {
        if (pts.length >= 4) break;
        if (b.t === "labelCard") pts.push(stripMd(b.label));
        else if (b.t === "callout") pts.push(`${b.badge} ${stripMd(b.body).slice(0, 75)}`);
      }
    }
    return pts;
  }, [toc, blocks]);

  const reading = useReadingProgress(bodyRef, toc);
  const speech = useSpeech(chunks);
  const label = timeLeft(reading.pct, totalMins);

  // Saved text size + reading comfort theme
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIZE_KEY);
      if (saved === "0" || saved === "1" || saved === "2") setSize(Number(saved) as 0 | 1 | 2);
      const savedTheme = window.localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "sepia" || savedTheme === "dark") {
        setReaderTheme(savedTheme);
      }
    } catch {
      // ignore
    }
  }, []);

  // Saved reading position
  useEffect(() => {
    if (!articleId) return;
    try {
      const v = Number(window.localStorage.getItem(RESUME_KEY + articleId));
      if (v >= 8 && v <= 92) setResume(Math.round(v));
    } catch {
      // ignore
    }
  }, [articleId]);

  useEffect(() => {
    if (!articleId || reading.pct < 3) return;
    const t = setTimeout(() => {
      try {
        window.localStorage.setItem(RESUME_KEY + articleId, String(reading.pct >= 95 ? 0 : reading.pct));
      } catch {
        // ignore
      }
    }, 600);
    return () => clearTimeout(t);
  }, [articleId, reading.pct]);

  const pickSize = (v: 0 | 1 | 2) => {
    setSize(v);
    try {
      window.localStorage.setItem(SIZE_KEY, String(v));
    } catch {
      // ignore
    }
  };

  const pickTheme = (t: ReaderTheme) => {
    setReaderTheme(t);
    try {
      window.localStorage.setItem(THEME_KEY, t);
    } catch {
      // ignore
    }
  };

  const continueReading = () => {
    const el = bodyRef.current;
    if (!el || resume === null) return;
    const r = el.getBoundingClientRect();
    const y = r.top + window.scrollY + (resume / 100) * r.height - window.innerHeight * 0.4;
    window.scrollTo({ top: Math.max(0, y), behavior: motion() });
    setResume(null);
  };

  const sizes = [
    { v: 0, label: "A−", aria: "Small text", fs: "0.78rem" },
    { v: 1, label: "A", aria: "Normal text", fs: "0.95rem" },
    { v: 2, label: "A+", aria: "Large text", fs: "1.1rem" },
  ] as const;

  const themes: { id: ReaderTheme; label: string; aria: string; icon: IconName }[] = [
    { id: "light", label: "Day", aria: "Light reading mode", icon: "sun" },
    { id: "sepia", label: "Paper", aria: "Warm paper reading mode", icon: "book" },
    { id: "dark", label: "Night", aria: "Night reading mode", icon: "moon" },
  ];

  return (
    <div className="ac-root" data-theme={readerTheme}>
      <style dangerouslySetInnerHTML={{ __html: AC_CSS }} />

      {/* Top reading progress */}
      <div
        className="ac-topbar"
        aria-hidden="true"
        style={{ transform: `scaleX(${reading.pct / 100})` }}
      />

      {/* Reader toolbar: Reading time + Audio + 3-Theme Comfort + Text Size */}
      <div className="ac-tile ac-toolbar">
        <div className="ac-live">
          <span className="ac-pulse" aria-hidden="true" />
          <span>Reader Mode</span>
          <small>• {totalMins} min read</small>
        </div>

        <div className="ac-tools">
          {speech.supported && chunks.length > 0 && (
            <div className="ac-listen-grp">
              <button
                type="button"
                className="ac-listen"
                onClick={speech.toggle}
                aria-label={
                  speech.status === "playing"
                    ? "Pause listening"
                    : speech.status === "paused"
                      ? "Resume listening"
                      : "Listen to this article"
                }
              >
                <Icon name={speech.status === "playing" ? "pause" : "headphones"} size={15} />
                {speech.status === "playing" ? "Pause" : speech.status === "paused" ? "Resume" : "Listen"}
              </button>
              {speech.status !== "idle" && (
                <>
                  <button
                    type="button"
                    className="ac-ghost"
                    onClick={speech.cycleSpeed}
                    aria-label="Change listening speed"
                    title="Change speed"
                  >
                    {speech.speed}x
                  </button>
                  <button
                    type="button"
                    className="ac-ghost"
                    onClick={speech.stop}
                    aria-label="Stop listening"
                  >
                    <Icon name="stop" size={13} />
                  </button>
                </>
              )}
            </div>
          )}

          {/* Reading Comfort Theme Switcher */}
          <div className="ac-seg" role="group" aria-label="Reading theme">
            {themes.map((th) => (
              <button
                key={th.id}
                type="button"
                className="ac-segb"
                style={{ fontSize: "0.74rem" }}
                onClick={() => pickTheme(th.id)}
                aria-pressed={readerTheme === th.id}
                aria-label={th.aria}
                title={th.aria}
              >
                <Icon name={th.icon} size={13} />
                <span className="hidden sm:inline">{th.label}</span>
              </button>
            ))}
          </div>

          {/* Font Size Switcher */}
          <div className="ac-seg" role="group" aria-label="Text size">
            {sizes.map((s) => (
              <button
                key={s.v}
                type="button"
                className="ac-segb"
                style={{ fontSize: s.fs }}
                onClick={() => pickSize(s.v)}
                aria-pressed={size === s.v}
                aria-label={s.aria}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Instant Value Summary (hooks reader in first 3 seconds) */}
      <KeyTakeawaysCard points={keyTakeaways} isHindi={isHindi} />

      {/* Table of contents (hidden on wide screens — the side rail takes over) */}
      {toc.length >= 2 && <TocCard toc={toc} activeId={reading.active} />}

      {/* Continue where you left off (BUG FIXED: className="ac-ghost" + onClick) */}
      {resume !== null && reading.pct < 3 && (
        <div className="ac-tile ac-sky ac-resume" role="status">
          <p>{isHindi ? `वापसी पर स्वागत है! आपने ${resume}% तक पढ़ा था।` : `Welcome back! You stopped at ${resume}%.`}</p>
          <div className="ac-resume-b">
            <button type="button" className="ac-btn ac-btn-sky ac-btn-sm" onClick={continueReading}>
              {isHindi ? "यहीं से आगे पढ़ें" : "Continue reading"}
            </button>
            <button type="button" className="ac-ghost" onClick={() => setResume(null)}>
              {isHindi ? "शुरू से पढ़ें" : "Start over"}
            </button>
          </div>
        </div>
      )}

      {/* Article body with itemProp="articleBody" for Google SEO & AI */}
      <div
        ref={bodyRef}
        itemProp="articleBody"
        className={`ac-body ac-s${size} flex flex-col gap-6`}
      >
        {nodes}
      </div>

      {/* End-of-Article Engagement & Viral Share Card */}
      <EndOfArticleCard articleId={articleId} pct={reading.pct} isHindi={isHindi} />

      {/* Floating progress + section jumper (phones / tablets) */}
      <ReadingDock
        pct={reading.pct}
        visible={reading.visible}
        toc={toc}
        activeId={reading.active}
        label={label}
      />

      {/* Sticky side rail (wide screens) */}
      <SideRail pct={reading.pct} label={label} toc={toc} activeId={reading.active} />
    </div>
  );
}
