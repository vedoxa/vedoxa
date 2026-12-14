// @ts-nocheck
"use client";
import React, { useEffect, useRef, useState } from "react";

// Save as: src/components/HeroSection.jsx
// ▼ Offer badalne ke liye sirf yahan edit karein
const OFFER = {
  percent: 50,
  code: "XMAS50",
  endsAt: "2026-12-31T23:59:59+05:30",
};

const dict = {
  EN: {
    greet: "Merry Christmas, dear seeker",
    title: "Gift Yourself Inner Peace",
    sub: "Original, verified digital books on spirituality & psychology.",
    off: `${OFFER.percent}% off`,
    copy: "Copy code",
    copied: "Copied!",
    ends: "Offer ends in",
    u: ["d", "h", "m", "s"],
    keywords: "christmas book offer, spiritual books, psychology ebooks, mindfulness, digital books sale",
  },
  HI: {
    greet: "क्रिसमस की हार्दिक शुभकामनाएँ",
    title: "खुद को दें मन की शांति का उपहार",
    sub: "आध्यात्मिकता और मनोविज्ञान पर मूल, सत्यापित डिजिटल पुस्तकें।",
    off: `${OFFER.percent}% की छूट`,
    copy: "कोड कॉपी करें",
    copied: "कॉपी हो गया!",
    ends: "ऑफ़र समाप्त होने में",
    u: ["दिन", "घं", "मि", "से"],
    keywords: "क्रिसमस ऑफ़र, आध्यात्मिक पुस्तकें, मनोविज्ञान ई-बुक्स, मानसिक शांति",
  },
};

const BULBS = ["#fde047", "#f87171", "#4ade80", "#60a5fa"];

/* ═══ Kitabon se bana Christmas Tree (signature look) ═══ */
function bookTree() {
  const colors = ["#166534", "#15803d", "#0f766e", "#14532d", "#b91c1c"];
  let s = `<rect x="52" y="180" width="16" height="18" fill="#713f12"/>`;
  [104, 92, 96, 80, 72, 60, 52, 40, 30, 20].forEach((w, i) => {
    const y = 168 - i * 14;
    const x = 60 - w / 2 + (i % 2 ? 3 : -3);
    s +=
      `<rect x="${x}" y="${y}" width="${w}" height="13" rx="2.5" fill="${colors[i % 5]}"/>` +
      `<rect x="${x + w - 7}" y="${y + 2}" width="5" height="9" fill="#fef3c7"/>` +
      `<path d="M${x + 6} ${y}v13M${x + 11} ${y}v13" stroke="#fcd34d" stroke-width="1.5"/>` +
      `<path d="M${x + 2} ${y}h${w - 4}" stroke="#fff" stroke-width="2" opacity=".35"/>`;
  });
  s += `<polygon points="60,14 64,26 77,26 67,33 71,42 60,36 49,42 53,33 43,26 56,26" fill="#fde047" stroke="#f59e0b"/>`;
  // Gifts
  [[6, 180, 28, "#dc2626"], [84, 176, 30, "#2563eb"]].forEach(([x, y, w, c]) => {
    const m = x + w / 2;
    s +=
      `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" rx="2" fill="${c}"/>` +
      `<path d="M${m} ${y}V200M${x} ${y + 8}h${w}M${m} ${y}q-12-10-8 0M${m} ${y}q12-10 8 0" fill="none" stroke="#fde68a" stroke-width="3"/>`;
  });
  return s;
}
const TREE = bookTree();
const TREE_LIGHTS = [[20, 85], [74, 78], [33, 71], [68, 64], [34, 57], [62, 50], [43, 43], [56, 36], [47, 29]];

/* ═══ Snow: sirf 2 layers, GPU transform (koi canvas / JS loop nahi) ═══ */
const snowTile = (dots) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' fill='white'>${dots
      .map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}'/>`)
      .join("")}</svg>`
  )}")`;
const SNOW_NEAR = snowTile([[20, 30, 2.4], [90, 80, 1.8], [160, 20, 2], [50, 150, 2.2], [140, 130, 2.6], [185, 185, 1.6]]);
const SNOW_FAR = snowTile([[10, 90, 1], [60, 20, 1.2], [110, 170, 1], [130, 60, 0.9], [175, 110, 1.3], [80, 125, 0.8]]);

const CSS = `
.xm-hero{background:radial-gradient(90% 70% at 50% 100%,rgba(52,211,153,.22),transparent 70%),linear-gradient(180deg,#04101f 0%,#0a2540 55%,#0d3b33 100%)}
.xm-snow{position:absolute;left:0;right:0;top:-200px;bottom:0;background-size:200px 200px;animation:xm-fall 9s linear infinite;will-change:transform}
@keyframes xm-fall{to{transform:translate3d(0,200px,0)}}
.xm-bulb{position:absolute;width:7px;height:9px;margin-left:-3.5px;border-radius:50%;background:currentColor;box-shadow:0 0 8px 2px currentColor;animation:xm-tw 1.6s ease-in-out infinite alternate}
@keyframes xm-tw{from{opacity:.35}to{opacity:1}}
.xm-santa{position:absolute;left:0;top:17%;width:100%;animation:xm-fly 18s linear infinite;will-change:transform}
.xm-santa span{position:absolute;right:100%;white-space:nowrap;transform:scaleX(-1)}
@keyframes xm-fly{to{transform:translate3d(calc(100% + 150px),-16px,0)}}
.xm-title{background:linear-gradient(90deg,#fff 0%,#fde68a 35%,#fbbf24 50%,#fde68a 65%,#fff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.3;padding:.08em 0}
.xm-in{animation:xm-in .6s ease-out both}
@keyframes xm-in{from{opacity:0;transform:translate3d(0,12px,0)}}
.xm-off *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.xm-hero *{animation:none!important}.xm-santa{display:none}}
`;

function Tree({ className }) {
  return (
    <div aria-hidden="true" className={`absolute z-[3] bottom-2 md:bottom-4 pointer-events-none ${className}`}>
      <svg viewBox="0 0 120 200" className="block w-full h-auto" dangerouslySetInnerHTML={{ __html: TREE }} />
      {TREE_LIGHTS.map(([x, y], i) => (
        <i key={i} className="xm-bulb" style={{ left: `${x}%`, top: `${y}%`, color: BULBS[i % 4], animationDelay: `-${(i % 5) * 0.4}s` }} />
      ))}
    </div>
  );
}

// Alag component, taaki har second sirf timer re-render ho
function Countdown({ t, setLive }) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const tick = () => {
      const s = Math.floor((Date.parse(OFFER.endsAt) - Date.now()) / 1000);
      if (s <= 0) setLive(false);
      else setLeft(s);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [setLive]);

  const parts = left && [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  return (
    <p className="mt-1.5 text-[11px] sm:text-sm font-semibold text-amber-100 tabular-nums">
      ⏳ {t.ends} {parts ? parts.map((n, i) => `${String(n).padStart(2, "0")}${t.u[i]}`).join(" ") : "…"}
    </p>
  );
}

export default function HeroSection({ isDark = true, lang = "EN" }) {
  const t = dict[lang] || dict.EN;
  const ref = useRef(null);
  const fxRef = useRef(null);
  const [live, setLive] = useState(true);
  const [copied, setCopied] = useState(false);
  const pageBg = isDark ? "#07070d" : "#f8fafc";

  // Screen se bahar jaate hi saari animation pause
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) return;
    const io = new IntersectionObserver(([e]) => e.target.classList.toggle("xm-off", !e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const copy = () => {
    navigator.clipboard
      ?.writeText(OFFER.code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  };

  // Tap karne par snowflake burst
  const burst = (e) => {
    const box = fxRef.current;
    if (!box?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = box.getBoundingClientRect();
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("span");
      s.textContent = "❄";
      s.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;color:#fff`;
      box.appendChild(s);
      const a = (i * Math.PI) / 4;
      s.animate(
        [
          { transform: "translate(-50%,-50%)", opacity: 1 },
          { transform: `translate(${Math.cos(a) * 46}px,${Math.sin(a) * 46}px) scale(.3)`, opacity: 0 },
        ],
        { duration: 650, easing: "ease-out" }
      ).onfinish = () => s.remove();
    }
  };

  return (
    <section
      ref={ref}
      onClick={burst}
      aria-labelledby="hero-title"
      itemScope
      itemType="https://schema.org/WPHeader"
      className="xm-hero relative overflow-hidden flex flex-col items-center justify-center text-center px-3 pt-9 pb-9 sm:pt-12 sm:pb-14 md:pt-16 md:pb-20 md:min-h-[400px] select-none"
    >
      <meta itemProp="keywords" content={t.keywords} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Chaand, Santa aur barf */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-[1]">
        <div
          className="absolute right-[8%] top-9 md:top-14 w-12 h-12 md:w-24 md:h-24 rounded-full"
          style={{ background: "radial-gradient(circle at 35% 35%,#fffef2,#fde68a)", boxShadow: "0 0 40px 12px rgba(253,230,138,.3)" }}
        />
        <div className="xm-santa text-lg md:text-3xl">
          <span>🦌🦌🛷🎅</span>
        </div>
        <div className="xm-snow" style={{ backgroundImage: SNOW_FAR, animationDuration: "17s", opacity: 0.6 }} />
        <div className="xm-snow" style={{ backgroundImage: SNOW_NEAR, opacity: 0.75 }} />
      </div>

      {/* String lights */}
      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-10 pointer-events-none z-[4]">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="block w-full h-10">
          <path d="M0 4Q12.5 40 25 4Q37.5 40 50 4Q62.5 40 75 4Q87.5 40 100 4" fill="none" stroke="#166534" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        {Array.from({ length: 20 }, (_, i) => {
          const x = (i + 0.5) * 5;
          const p = (x % 25) / 25;
          return (
            <i key={i} className="xm-bulb" style={{ left: `${x}%`, top: 4 + 72 * p * (1 - p), color: BULBS[i % 4], animationDelay: `-${(i % 4) * 0.4}s` }} />
          );
        })}
      </div>

      {/* Barf ki pahadiyan, page background me blend */}
      <svg aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute bottom-0 inset-x-0 w-full h-9 md:h-16 pointer-events-none z-[2]">
        <path d="M0 30Q150 4 330 28T700 24T1200 18V60H0Z" fill="#dbeafe" />
        <path d="M0 48Q220 26 460 44T900 42T1200 40V60H0Z" fill={pageBg} />
      </svg>

      <Tree className="left-0 md:left-6 w-14 sm:w-28 md:w-40" />
      <Tree className="right-0 md:right-6 w-14 sm:w-28 md:w-40" />

      {/* Content */}
      <p className="xm-in relative z-10 inline-block rounded-full bg-red-700 border border-amber-200/60 px-4 py-1 text-[11px] sm:text-sm font-bold text-white">
        🎄 {t.greet} 🎄
      </p>

      <h1 id="hero-title" itemProp="headline" className="xm-in relative z-10 font-cinzel font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl max-w-3xl mt-1.5" style={{ animationDelay: ".08s" }}>
        <span className="xm-title">{t.title}</span>
      </h1>

      <p itemProp="description" className="xm-in relative z-10 max-w-xs sm:max-w-xl text-[11px] sm:text-base font-medium text-slate-100" style={{ animationDelay: ".16s", textShadow: "0 1px 6px #000" }}>
        {t.sub}
      </p>

      {live && (
        <div className="xm-in relative z-10 mt-2.5 sm:mt-4 flex flex-col items-center" style={{ animationDelay: ".24s" }}>
          <button
            type="button"
            onClick={copy}
            aria-label={`${t.copy}: ${OFFER.code}`}
            className="flex items-center gap-2 rounded-xl border-2 border-dashed border-amber-300 bg-red-900/90 px-3 py-1.5 sm:px-5 sm:py-2 text-white transition-transform active:scale-95 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="text-sm sm:text-xl font-black text-amber-300">🎁 {t.off}</span>
            <span className="rounded bg-white px-2 text-xs sm:text-base font-black tracking-wider text-red-800">{OFFER.code}</span>
            <span aria-live="polite" className="text-[10px] sm:text-xs font-semibold">{copied ? t.copied : t.copy}</span>
          </button>
          <Countdown t={t} setLive={setLive} />
        </div>
      )}

      <div ref={fxRef} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-20" />
    </section>
  );
}
