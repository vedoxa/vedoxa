// @ts-nocheck
"use client";
import React, { useEffect, useRef, useState } from "react";

// Save as: src/components/HeroSection.jsx
// ▼ Sirf yahan edit karein
const YEAR = 2027;
const CTA_LINK = ""; // jaise "/books" — khali rahega to button nahi dikhega

const dict = {
  EN: {
    greet: "Welcome the new year with a calm mind",
    title: "New Year, New Chapter",
    done: `Happy New Year ${YEAR}!`,
    sub: "Original, verified digital books on spirituality & psychology.",
    u: ["Days", "Hours", "Mins", "Secs"],
    left: `Time left until ${YEAR}`,
    resolve: `In ${YEAR}, choose`,
    words: ["inner peace", "sharper focus", "self-belief"],
    arrived: "Your first chapter starts today.",
    cta: "Explore books",
    keywords: `new year ${YEAR}, spiritual books, psychology ebooks, mindfulness, self growth`,
  },
  HI: {
    greet: "शांत मन से करें नए साल का स्वागत",
    title: "नया साल, नया अध्याय",
    done: `नव वर्ष ${YEAR} की शुभकामनाएँ!`,
    sub: "आध्यात्मिकता और मनोविज्ञान पर मूल, सत्यापित डिजिटल पुस्तकें।",
    u: ["दिन", "घंटे", "मिनट", "सेकंड"],
    left: `${YEAR} आने में बचा समय`,
    resolve: `${YEAR} में चुनें`,
    words: ["मन की शांति", "गहरा ध्यान", "आत्मविश्वास"],
    arrived: "आपका पहला अध्याय आज से शुरू होता है।",
    cta: "पुस्तकें देखें",
    keywords: `नया साल ${YEAR}, आध्यात्मिक पुस्तकें, मनोविज्ञान ई-बुक्स, मानसिक शांति`,
  },
};

const COLORS = ["#fde047", "#f472b6", "#22d3ee", "#a78bfa", "#fb923c"];

const svgUrl = (w, h, body) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`
  )}")`;

/* Fireworks: har rang ki ek halki SVG image */
const BURSTS = COLORS.map((c) => {
  let body = "";
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const r = i % 2 ? 34 : 46;
    const at = (d) => `${(50 + Math.cos(a) * d).toFixed(1)} ${(50 + Math.sin(a) * d).toFixed(1)}`;
    const [x, y] = at(r).split(" ");
    body += `<path d='M${at(r * 0.45)}L${x} ${y}' stroke='${c}' stroke-width='1.6' stroke-linecap='round'/><circle cx='${x}' cy='${y}' r='2.2' fill='${c}'/>`;
  }
  return svgUrl(100, 100, body);
});
// [left %, top %, delay s]
const SHOWS = [[10, 24, 0], [88, 20, 0.9], [20, 62, 1.8], [81, 58, 2.7], [68, 14, 3.6]];

/* Signature look: kitabon se bana sheher */
const SKYLINE = (() => {
  const fill = ["#312e81", "#4c1d95", "#155e75", "#831843", "#1e3a8a"];
  const books = [[26, 44], [18, 62], [34, 36], [22, 70], [30, 50], [16, 40], [36, 58], [24, 32], [20, 66], [32, 46], [28, 54], [22, 38], [34, 64], [26, 42], [32, 52]];
  let x = 0;
  const body = books
    .map(([w, h], i) => {
      const y = 80 - h;
      let s = `<rect x='${x}' y='${y}' width='${w - 2}' height='${h}' rx='2' fill='${fill[i % 5]}'/><path d='M${x} ${y + 6}h${w - 2}M${x} ${y + 10}h${w - 2}' stroke='#fbbf24' stroke-width='1.5'/>`;
      for (let wy = y + 18; wy < 72; wy += 12) {
        if ((i + wy) % 3) s += `<rect x='${x + w / 2 - 3}' y='${wy}' width='4' height='5' fill='#fde68a'/>`;
      }
      x += w;
      return s;
    })
    .join("");
  return svgUrl(400, 80, body);
})();

const tile = (dots) =>
  svgUrl(
    200,
    200,
    dots.map(([x, y, c], i) => `<rect x='${x}' y='${y}' width='4' height='7' rx='1' fill='${COLORS[c]}' transform='rotate(${i * 47} ${x} ${y})'/>`).join("")
  );
const CONFETTI = tile([[20, 30, 0], [90, 80, 1], [160, 20, 2], [50, 150, 3], [140, 130, 4], [185, 185, 0]]);
const STARS = svgUrl(
  200,
  200,
  [[14, 22, 1], [70, 64, 0.7], [128, 18, 1.2], [180, 92, 0.8], [40, 120, 0.9], [110, 160, 1]]
    .map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}' fill='white'/>`)
    .join("")
);

/* Sirf transform/opacity animation = smooth aur fast */
const CSS = `
.ny-hero{background:radial-gradient(80% 70% at 50% 105%,rgba(251,146,60,.38),transparent 70%),linear-gradient(180deg,#030314 0%,#15104a 55%,#3b1052 100%)}
.ny-stars{animation:ny-tw 2.5s ease-in-out infinite alternate}
@keyframes ny-tw{from{opacity:.25}to{opacity:.9}}
.ny-confetti{position:absolute;left:0;right:0;top:-200px;bottom:0;animation:ny-fall 11s linear infinite;will-change:transform}
@keyframes ny-fall{to{transform:translate3d(0,200px,0)}}
.ny-fw{position:absolute;width:76px;height:76px;margin:-38px 0 0 -38px}
@media (min-width:768px){.ny-fw{width:150px;height:150px;margin:-75px 0 0 -75px}}
.ny-burst,.ny-rocket{position:absolute;opacity:0;animation:ny-burst 4.5s ease-out infinite}
.ny-burst{inset:0;background-size:contain;background-repeat:no-repeat}
.ny-rocket{left:50%;top:50%;width:2px;height:24px;background:linear-gradient(#fff,transparent);animation-name:ny-rise;animation-timing-function:ease-in}
@keyframes ny-rise{0%{opacity:0;transform:translate3d(0,90px,0)}8%{opacity:1}24%{opacity:.8;transform:translate3d(0,0,0)}26%,100%{opacity:0;transform:translate3d(0,0,0)}}
@keyframes ny-burst{0%,24%{opacity:0;transform:scale(.1)}28%{opacity:1}55%{opacity:.9;transform:scale(1)}75%,100%{opacity:0;transform:translate3d(0,8px,0) scale(1.12)}}
.ny-title{background:linear-gradient(90deg,#fff,#fde68a 30%,#fbbf24 50%,#f9a8d4 72%,#fff);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.3;padding:.08em 0}
.ny-word{grid-area:1/1;opacity:0;animation:ny-word 9s ease-out infinite}
@keyframes ny-word{0%{opacity:0;transform:translate3d(0,8px,0)}6%,30%{opacity:1;transform:translate3d(0,0,0)}36%,100%{opacity:0;transform:translate3d(0,-8px,0)}}
.ny-in{animation:ny-in .6s ease-out both}
@keyframes ny-in{from{opacity:0;transform:translate3d(0,12px,0)}}
.ny-off *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.ny-hero *{animation:none!important}.ny-burst{opacity:.45}.ny-word:first-child{opacity:1}}
`;

// Alag component, taaki har second sirf timer re-render ho
function Countdown({ t, onDone }) {
  const [parts, setParts] = useState(null);

  useEffect(() => {
    const target = new Date(YEAR, 0, 1).getTime(); // visitor ki local midnight
    let id;
    const tick = () => {
      const s = Math.ceil((target - Date.now()) / 1000);
      if (s <= 0) {
        clearInterval(id);
        onDone(true);
        return;
      }
      setParts([Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]);
    };
    id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div role="timer" aria-label={t.left} className="flex gap-1.5 sm:gap-2.5">
      {t.u.map((label, i) => (
        <div key={label} className="w-14 sm:w-[72px] rounded-xl border border-white/20 bg-black/45 py-1 sm:py-1.5">
          <div className="text-lg sm:text-2xl font-black tabular-nums text-amber-300">
            {parts ? String(parts[i]).padStart(2, "0") : "--"}
          </div>
          <div className="text-[10px] sm:text-xs font-semibold text-slate-200">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function HeroSection({ isDark = true, lang = "EN" }) {
  const t = dict[lang] || dict.EN;
  const ref = useRef(null);
  const fxRef = useRef(null);
  const [arrived, setArrived] = useState(false);
  const pageBg = isDark ? "#07070d" : "#f8fafc";

  // Screen se bahar jaate hi saari animation pause
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) return;
    const io = new IntersectionObserver(([e]) => e.target.classList.toggle("ny-off", !e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Tap karne par confetti blast
  const burst = (e) => {
    const box = fxRef.current;
    if (!box?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = box.getBoundingClientRect();
    for (let i = 0; i < 12; i++) {
      const s = document.createElement("span");
      s.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:6px;height:9px;border-radius:2px;background:${COLORS[i % 5]}`;
      box.appendChild(s);
      const a = (i * Math.PI) / 6;
      const d = i % 2 ? 40 : 62;
      s.animate(
        [
          { transform: "translate(-50%,-50%)", opacity: 1 },
          { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 18}px) rotate(${i * 60}deg)`, opacity: 0 },
        ],
        { duration: 750, easing: "ease-out" }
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
      className="ny-hero relative overflow-hidden flex flex-col items-center justify-center text-center px-3 pt-6 pb-14 sm:pt-9 sm:pb-20 md:pt-10 md:pb-28 md:min-h-[400px] select-none"
    >
      <meta itemProp="keywords" content={t.keywords} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Taare, fireworks aur confetti */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="ny-stars absolute inset-0" style={{ backgroundImage: STARS }} />
        {SHOWS.map(([x, y, delay], i) => (
          <div key={i} className="ny-fw" style={{ left: `${x}%`, top: `${y}%` }}>
            <i className="ny-rocket" style={{ animationDelay: `${delay}s` }} />
            <i className="ny-burst" style={{ backgroundImage: BURSTS[i], animationDelay: `${delay}s` }} />
          </div>
        ))}
        <div className="ny-confetti" style={{ backgroundImage: CONFETTI, opacity: 0.65 }} />
      </div>

      {/* Kitabon ka sheher, page background me blend */}
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-11 md:h-24 pointer-events-none z-[2]" style={{ background: `${SKYLINE} repeat-x center bottom / auto 100%` }} />
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-3 md:h-5 pointer-events-none z-[3]" style={{ background: `linear-gradient(transparent, ${pageBg})` }} />

      {/* Content */}
      <p className="ny-in relative z-10 rounded-full border border-amber-200/50 bg-white/10 px-4 py-1 text-[11px] sm:text-sm font-bold text-amber-100">
        ✨ {t.greet}
      </p>

      <h1 id="hero-title" itemProp="headline" className="ny-in relative z-10 font-cinzel font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl max-w-3xl mt-1.5" style={{ animationDelay: ".08s" }}>
        <span className="ny-title">{arrived ? t.done : t.title}</span>
      </h1>

      <p itemProp="description" className="ny-in relative z-10 max-w-xs sm:max-w-xl text-[11px] sm:text-base font-medium text-slate-100" style={{ animationDelay: ".16s", textShadow: "0 1px 6px #000" }}>
        {t.sub}
      </p>

      <div className="ny-in relative z-10 mt-3 sm:mt-4 flex flex-col items-center gap-2" style={{ animationDelay: ".24s" }}>
        {arrived ? (
          <p className="text-sm sm:text-xl font-bold text-amber-300">🎉 {t.arrived}</p>
        ) : (
          <Countdown t={t} onDone={setArrived} />
        )}

        <p className="flex items-center gap-1.5 text-xs sm:text-base text-slate-100" style={{ textShadow: "0 1px 6px #000" }}>
          {t.resolve}
          <span className="grid text-left font-black text-pink-300">
            {t.words.map((w, i) => (
              <span key={w} className="ny-word" style={{ animationDelay: `${i * 3}s` }}>{w}</span>
            ))}
          </span>
        </p>

        {CTA_LINK && (
          <a href={CTA_LINK} className="rounded-full bg-amber-300 px-5 py-1.5 text-xs sm:text-base font-black text-slate-900 transition-transform hover:scale-105 active:scale-95">
            {t.cta}
          </a>
        )}
      </div>

      <div ref={fxRef} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-20" />
    </section>
  );
}
